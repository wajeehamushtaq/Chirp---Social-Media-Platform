# Credential Security Audit

## Password storage vulnerability

Before:
Passwords were stored using SHA256 with a static salt.

Impact:
Database compromise allowed fast offline password cracking.

Severity:
High.

Fix:
Migrated password storage to bcrypt.

Migration strategy:
Existing SHA256 users are upgraded automatically after successful login.

## JWT trust vulnerability

Before:
JWT signing used a hardcoded fallback secret.

Impact:
Anyone with repository access could forge authentication tokens.

Severity:
Critical.

Fix:
JWT secret is now required through GRPC_JWT_SECRET.