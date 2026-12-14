"""Create the admin account, or reset its password.

Run from the backend folder with DATABASE_URL pointing at the database:
    python -m scripts.create_admin you@example.com
The password is typed in hidden and only an Argon2 hash is stored.
"""

import sys
from getpass import getpass

from sqlalchemy import select

from app.core.security import hash_password
from app.db import SessionLocal
from app.models import AdminUser

MIN_LENGTH = 12


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Usage: python -m scripts.create_admin <email>")
    email = sys.argv[1].strip().lower()

    password = getpass(f"New password for {email} (min {MIN_LENGTH} characters): ")
    if len(password) < MIN_LENGTH:
        sys.exit("Password too short.")
    if getpass("Type it again: ") != password:
        sys.exit("Passwords do not match.")

    with SessionLocal() as db:
        user = db.scalar(select(AdminUser).where(AdminUser.email == email))
        if user is None:
            db.add(AdminUser(email=email, password_hash=hash_password(password)))
            action = "Created"
        else:
            user.password_hash = hash_password(password)
            action = "Updated password for"
        db.commit()
    print(f"{action} admin {email}.")


if __name__ == "__main__":
    main()
