# Moitalel Flowers — Security Specification

## 1. Data Invariants
1. A `users/{userId}` document contains PII (`email`, `location`) and may only be read, created, or updated by the verified user whose `request.auth.uid == userId`.
2. A `flowers/{flowerId}` document is readable publicly only when `status` is `active` or `sold_out` (or when `sellerId == request.auth.uid`). Creation and mutation are restricted strictly to the verified `sellerId`.
3. An `orders/{orderId}` document links a `buyerId` and a `sellerId`. Only those two identities may read or list the order. Orders must start at `status == 'confirmed'` with `totalPrice == unitPrice * quantity`. Once an order reaches a terminal state (`delivered` or `cancelled`), no further updates are permitted.
4. A `favorites/{favId}` document belongs strictly to `userId == request.auth.uid`.
5. A `subscriptions/{subId}` document belongs strictly to `userId == request.auth.uid`, and cannot be modified once `status == 'cancelled'`.
6. Every document ID and foreign ID field matches `^[a-zA-Z0-9_\-]+$` and is `<= 128` characters.
7. Every write enforces server timestamps (`request.time`) and strict allowlisted keys (`hasAll` + `hasOnly` on create; `affectedKeys().hasOnly(...)` on update).

## 2. Adversarial Test Matrix ("Dirty Dozen")
1. **Unverified email write**: Create a flower listing with `email_verified: false` -> DENIED.
2. **PII blanket read**: Authenticated non-owner reads `/users/other_uid` -> DENIED.
3. **User list scraping**: Authenticated user lists `/users` -> DENIED.
4. **Shadow field injection**: Create a flower with extra field `isFeatured: true` -> DENIED.
5. **Seller spoofing**: User A creates a flower listing with `sellerId: "user_B"` -> DENIED.
6. **Price tampering on order**: Buyer creates order where `totalPrice: 1` for `unitPrice: 50, quantity: 2` -> DENIED.
7. **Order state shortcutting**: Buyer creates order directly with `status: "delivered"` -> DENIED.
8. **Buyer self-fulfillment**: Buyer attempts to update order status from `confirmed` to `delivered` -> DENIED.
9. **Terminal state mutation**: Seller updates an order whose existing status is `delivered` back to `preparing` -> DENIED.
10. **ID poisoning**: Create listing with 200-char ID or invalid characters -> DENIED.
11. **Order cross-user read**: Third party queries `/orders` with no matching `buyerId`/`sellerId` -> DENIED.
12. **Client timestamp forgery**: Create subscription with backdated `createdAt` not equal to `request.time` -> DENIED.
