-- Adds account status support for administrator account management.
-- Run once against the existing forum database before deploying this branch.
ALTER TABLE users
  ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1
  AFTER role;

CREATE INDEX idx_users_role_active ON users (role, is_active);
