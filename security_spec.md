# Firestore Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Strict Ownership**: Every document in `/users/{userId}`, `/users/{userId}/savedDesigns/{designId}`, `/users/{userId}/wishlist/{sku}`, `/appointments/{appointmentId}`, `/orders/{orderId}`, `/orders/{orderId}/items/{itemId}`, and `/sourcingRequests/{requestId}` belongs strictly to one authenticated, email-verified owner (`ownerId == request.auth.uid`).
2. **Master Gate Relational Integrity**: Subcollections (`/savedDesigns`, `/wishlist`, `/orders/{orderId}/items`) verify parent existence via `exists()` / `existsAfter()` / `getAfter()` on the parent document.
3. **Immutable Audit Fields**: `ownerId`, `uid`, `orderId`, `designId`, `appointmentId`, `requestId`, and `createdAt` cannot be modified after creation.
4. **Server Timestamps**: Every `createdAt` (on create) and `updatedAt` (on create/update) must equal `request.time`.
5. **Terminal State Locking**: Once `SavedDesign.status` reaches `commissioned`/`archived`, `AppointmentBooking.status` reaches `completed`/`cancelled`, or `AtelierOrder.status` leaves `reserved`, non-admin edits are rejected.
6. **Admin Isolation**: Only a verified bootstrapped admin (`hafeezrahman452@gmail.com` with `email_verified == true`) or an admin document in `/admins/{uid}` passes `isAdmin()`.

## 2. Adversarial Red-Team Payloads ("Dirty Dozen")
1. Unauthenticated Read on PII (`/users/{uid}`) -> `PERMISSION_DENIED`.
2. Cross-User Profile Read (`/users/victimUid`) -> `PERMISSION_DENIED`.
3. Blanket User List Enumeration (`/users` list as non-admin) -> `PERMISSION_DENIED`.
4. Shadow Field Injection (`SavedDesign` + `{ isAdmin: true }`) -> rejected via `hasOnly()`.
5. Spoofed Owner UID (`SavedDesign` create with `ownerId: 'victim'`) -> rejected.
6. ID Poisoning (`designId` > 128 chars or slashes) -> rejected via `isValidId()`.
7. Orphaned Subcollection Write (`/users/ghostUid/savedDesigns/d1`) -> rejected via Master Gate.
8. Backdated Timestamp (`createdAt: 2020-01-01`) -> rejected.
9. Value Poisoning (`engraving` > 24 chars or `totalPriceUsd: -500`) -> rejected.
10. Terminal State Bypass (mutating cancelled appointment) -> rejected.
11. Unverified Admin Email Spoof (`email_verified == false`) -> rejected.
12. Unfiltered Client Collection Query (`appointments` list without owner filter) -> rejected.
