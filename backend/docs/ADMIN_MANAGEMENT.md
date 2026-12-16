# Admin management

Admin-only pages are protected in the frontend, and every admin API request is
also checked against the current database role on the server. The backend check
is the security boundary; hiding a link in the UI is not authorization.

## Grant the first administrator

New accounts receive the `user` role by default. Before the first administrator
can use the management screen, promote a trusted account directly in the database:

```sql
UPDATE users
SET role = 'admin'
WHERE email = LOWER('trusted-admin@example.com');
```

Verify the change:

```sql
SELECT user_id, email, role
FROM users
WHERE email = LOWER('trusted-admin@example.com');
```

Replace the example address with the exact email of the account you intend to
trust. Do not expose an unauthenticated endpoint for granting administrator
privileges.

## Admin management screen

After signing in with the promoted account, open `/admin/management`. The screen
supports paginated user search, promotion/demotion between `user` and `admin`,
and paginated question search with moderator deletion. An administrator cannot
change their own role through the management API.
