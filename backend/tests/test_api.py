from app.core.config import get_settings

VALID = {"name": "Asha", "email": "asha@example.com", "message": "Hello, I have a question."}


def test_health(client):
    assert client.get("/v1/health").json() == {"status": "ok", "database": "ok"}


def test_contact_saves_message(client, admin_client):
    assert client.post("/v1/contact", json=VALID).status_code == 201
    messages = admin_client.get("/v1/admin/messages").json()
    assert len(messages) == 1
    assert messages[0]["email"] == "asha@example.com"
    assert messages[0]["email_sent"] is False  # no Resend key in tests


def test_contact_validation(client):
    r = client.post("/v1/contact", json={**VALID, "email": "not-an-email", "message": "hi"})
    assert r.status_code == 422


def test_honeypot_is_silently_dropped(client, admin_client):
    r = client.post("/v1/contact", json={**VALID, "website": "http://spam"})
    assert r.status_code == 201
    assert admin_client.get("/v1/admin/messages").json() == []


def test_contact_rate_limit(client):
    limit = get_settings().contact_rate_limit
    headers = {"x-client-ip": "203.0.113.9"}
    for _ in range(limit):
        assert client.post("/v1/contact", json=VALID, headers=headers).status_code == 201
    assert client.post("/v1/contact", json=VALID, headers=headers).status_code == 429
    # A different visitor is unaffected.
    other = {"x-client-ip": "203.0.113.10"}
    assert client.post("/v1/contact", json=VALID, headers=other).status_code == 201


def test_admin_requires_login(client):
    assert client.get("/v1/admin/messages").status_code == 401
    assert client.get("/v1/auth/me").status_code == 401


def test_wrong_password(client):
    r = client.post("/v1/auth/login", json={"email": "admin@example.com", "password": "nope"})
    assert r.status_code == 401
    r = client.post("/v1/auth/login", json={"email": "who@example.com", "password": "nope"})
    assert r.status_code == 401


def test_login_cookie_is_httponly(client):
    r = client.post(
        "/v1/auth/login",
        json={"email": "admin@example.com", "password": "correct horse battery"},
    )
    cookie = r.headers["set-cookie"].lower()
    assert "httponly" in cookie and "samesite=lax" in cookie


def test_logout_ends_session(admin_client):
    assert admin_client.get("/v1/auth/me").status_code == 200
    assert admin_client.post("/v1/auth/logout").status_code == 204
    assert admin_client.get("/v1/auth/me").status_code == 401


def test_project_crud_and_public_listing(admin_client, client):
    project = {
        "slug": "demo-project",
        "title": "Demo project",
        "kind": "Minor Project",
        "summary": "A short summary of the demo.",
        "stack": ["Python"],
        "highlights": ["Built it."],
        "preview": "shop",
    }
    created = admin_client.post("/v1/admin/projects", json=project)
    assert created.status_code == 201
    pid = created.json()["id"]
    assert admin_client.post("/v1/admin/projects", json=project).status_code == 409

    assert [p["slug"] for p in client.get("/v1/projects").json()] == ["demo-project"]
    assert client.get("/v1/projects/demo-project").status_code == 200

    hidden = {**project, "published": False}
    assert admin_client.put(f"/v1/admin/projects/{pid}", json=hidden).status_code == 200
    assert client.get("/v1/projects").json() == []
    assert client.get("/v1/projects/demo-project").status_code == 404

    assert admin_client.delete(f"/v1/admin/projects/{pid}").status_code == 204


def test_project_slug_validation(admin_client):
    bad = {"slug": "Bad Slug!", "title": "T t", "kind": "K k", "summary": "Long enough summary"}
    assert admin_client.post("/v1/admin/projects", json=bad).status_code == 422


def test_photo_crud(admin_client, client):
    photo = {
        "src": "https://example.com/a.jpg",
        "alt": "A street at dusk",
        "width": 1200,
        "height": 800,
        "category": "Street",
    }
    pid = admin_client.post("/v1/admin/photos", json=photo).json()["id"]
    assert len(client.get("/v1/photos").json()) == 1
    assert admin_client.delete(f"/v1/admin/photos/{pid}").status_code == 204
    assert client.get("/v1/photos").json() == []
