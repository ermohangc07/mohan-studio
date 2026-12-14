import { AdminApp } from "@/components/admin/admin-app";
import { Container } from "@/components/ui/container";

export default function AdminPage() {
  return (
    <Container className="py-16 sm:py-20">
      <AdminApp />
    </Container>
  );
}
