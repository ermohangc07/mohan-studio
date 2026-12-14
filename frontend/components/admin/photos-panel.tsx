"use client";

import { upload } from "@vercel/blob/client";
import Image from "next/image";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { type AdminPhoto, api } from "./api";
import { useApiData } from "./use-api";
import { ErrorText, inputClass, Label, Panel } from "./ui";

/** Read a picked image's pixel size in the browser, for next/image. */
function imageSize(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => reject(new Error("Could not read the image"));
    img.src = url;
  });
}

export function PhotosPanel() {
  const { data: photos, error: loadError, reload: load } = useApiData<AdminPhoto[]>("admin/photos");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const f = new FormData(form);
    const file = f.get("file");
    if (!(file instanceof File) || file.size === 0) {
      setError("Choose an image first.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const size = await imageSize(file);
      const blob = await upload(`photos/${file.name}`, file, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
      });
      await api("admin/photos", {
        method: "POST",
        body: {
          src: blob.url,
          alt: String(f.get("alt") ?? "").trim(),
          category: String(f.get("category") ?? "").trim(),
          width: size.width,
          height: size.height,
          sort_order: (photos?.length ?? 0) + 1,
          published: true,
        },
      });
      form.reset();
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function togglePublished(photo: AdminPhoto) {
    await api(`admin/photos/${photo.id}`, {
      method: "PUT",
      body: { ...photo, published: !photo.published },
    });
    load();
  }

  async function remove(photo: AdminPhoto) {
    if (!window.confirm("Remove this photo from the gallery?")) return;
    await api(`admin/photos/${photo.id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="grid gap-6">
      <Panel>
        <h2 className="text-h3">Upload a photo</h2>
        <p className="mt-1 text-sm text-fg-muted">
          JPEG, PNG, WebP or AVIF up to 8 MB. Export at about 2400 px on the long edge.
        </p>
        <form onSubmit={handleUpload} className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="file">Image</Label>
            <input
              id="file"
              name="file"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              required
              className={`${inputClass} file:mr-3 file:rounded-full file:border-0 file:bg-surface-2 file:px-3 file:py-1 file:text-fg`}
            />
          </div>
          <div>
            <Label htmlFor="alt">Description for screen readers</Label>
            <input id="alt" name="alt" required minLength={3} maxLength={300} placeholder="What is in the photo" className={inputClass} />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <input id="category" name="category" required maxLength={60} placeholder="e.g. Street, Portrait" className={inputClass} />
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <Button type="submit" disabled={busy}>
              {busy ? "Uploading…" : "Upload photo"}
            </Button>
            <ErrorText text={error} />
          </div>
        </form>
      </Panel>

      <ErrorText text={loadError} />
      {photos && photos.length === 0 ? (
        <p className="text-fg-muted">No photos yet. The gallery shows film strips until you add some.</p>
      ) : null}
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {photos?.map((photo) => (
          <li key={photo.id} className="overflow-hidden rounded-card border border-line bg-surface">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 768px) 33vw, 50vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-3">
              <p className="truncate text-sm text-fg">{photo.alt}</p>
              <p className="text-xs text-fg-muted">
                {photo.category} · {photo.published ? "Shown" : "Hidden"}
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                <Button variant="ghost" className="px-2" onClick={() => togglePublished(photo)}>
                  {photo.published ? "Hide" : "Show"}
                </Button>
                <Button variant="ghost" className="px-2" onClick={() => remove(photo)}>
                  Remove
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
