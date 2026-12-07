# Changelog

## Unreleased

- Removed automatic public-writer permissions from standard and resumable uploads.
- Added explicit read-only public sharing, confirmed writer access, and public-permission revocation.
- Added administrator authorization for global OAuth configuration, system updates, and MySQL backup/restore.
- Added refresh-token rotation, reuse detection, and session-family revocation.
- Added OAuth state atomic consumption and Google token revocation on account disconnect.
- Added security headers, rate limiting, sanitized error responses, and streaming upload cleanup.
- Added the security remediation migration and initial Vitest coverage.
- Encrypted application share tokens at rest and restricted public lookup to hashed tokens.
- Made Google auth handoff consumption atomic and rejected disabled accounts on login and refresh.
- Hardened multipart upload metadata parsing and resumable chunk range validation.
- Sanitized download file names and added admin request validation, restore size limits, and HSTS/Permissions-Policy headers.
- Added coverage for content-disposition sanitization.
- Applied non-breaking dependency updates for the backend `cross-spawn` advisory and frontend production audit findings.