# Security Specification — Raj Net Center (ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್)

## 1. Data Invariants
1. **Default Deny**: All unmatched Firestore paths are strictly denied for both reads and writes.
2. **Public Catalog Scoping (`notes`, `results`)**: Only documents with `visibility == "public"` can be read or listed publicly. Creating, updating, or deleting `notes` and `results` is strictly restricted to verified admins (`isAdmin()`).
3. **Verified Admin Gate**: Admin status is determined strictly via `admins/{uid}` existence OR `request.auth.token.email == "brajdeshi@gmail.com" && request.auth.token.email_verified == true`. Unverified email claims are rejected.
4. **User Ownership & PII Isolation (`users/{userId}`)**: A user can only read/write their own profile (`isOwner(userId)`), cannot list all users, and cannot self-assign `role: "admin"`.
5. **Subcollection Ownership (`bookmarks`, `testAttempts`)**: Bookmarks and test attempts under `/users/{userId}/...` are accessible only to `isOwner(userId)` (and `isAdmin()` for test attempts). Document `userId` must match both `userId` path wildcard and `request.auth.uid`.
6. **Service Request Integrity (`serviceRequests`)**: Only verified authenticated users may create service requests with `userId == request.auth.uid`, initial `status == "pending"`, and server timestamp `createdAt == request.time`. Once `status == "completed"`, non-admin updates are permanently locked.
7. **Strict Keys, Types, Bounds, & Path IDs**: Every document write validates `isValidId()` on single-doc operations, enforces exact `hasAll` / `hasOnly` key allowlists, bounds all strings and integers, and locks immutable fields (`authorId`, `userId`, `createdAt`) on updates.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unverified Admin Email Spoof**: User with `email: "brajdeshi@gmail.com"`, `email_verified: false` tries to create `/notes/note-1`.
2. **Non-Admin Note Publish**: Regular student tries to create `/notes/note-2` with valid schema.
3. **Shadow Field Injection on Note**: Admin tries to create `/notes/note-3` with extra ghost field `isFeatured: true`.
4. **Denial-of-Wallet Oversized String**: Admin tries to create `/notes/note-4` with 5000-character `title`.
5. **Path ID Poisoning**: User tries to create `/serviceRequests/bad$id with spaces` or 200-char ID.
6. **Identity Spoofing on Service Request**: User `uid-A` tries to create `/serviceRequests/req-1` with `userId: "uid-B"`.
7. **State Shortcutting on Service Request**: User `uid-A` tries to create `/serviceRequests/req-2` with `status: "completed"`.
8. **Client Timestamp Forgery**: User `uid-A` tries to create `/serviceRequests/req-3` with a past client timestamp instead of `request.time`.
9. **Privilege Escalation on User Profile**: User `uid-A` tries to create `/users/uid-A` with `role: "admin"`.
10. **Cross-User PII Read**: User `uid-B` tries to `get` `/users/uid-A` or `list` `/serviceRequests` belonging to `uid-A`.
11. **Terminal State Tampering**: User `uid-A` tries to update a `completed` service request back to `pending`.
12. **Cross-User Bookmark Tampering**: User `uid-B` tries to create or delete `/users/uid-A/bookmarks/note-1`.
