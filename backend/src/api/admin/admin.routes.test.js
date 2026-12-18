import assert from "node:assert/strict";
import { once } from "node:events";
import express from "express";
import jwt from "jsonwebtoken";
import test, { after, afterEach, mock } from "node:test";

process.env.JWT_SECRET ||= "admin-route-validation-test-secret";

const { db } = await import("../../../db/config.js");
const { default: adminRoutes } = await import("./routes/admin.routes.js");

afterEach(() => {
  mock.restoreAll();
});

after(async () => {
  await db.end().catch(() => {});
});

test("admin role route validates userId after Express matches the route", async () => {
  mock.method(db, "execute", async (sql) => {
    if (sql.includes("SELECT user_id, first_name, last_name, role, is_active")) {
      return [[{ user_id: 1, role: "admin", is_active: 1 }], []];
    }
    if (sql.startsWith("SELECT role FROM users")) {
      return [[{ role: "admin" }], []];
    }
    if (sql.startsWith("SELECT user_id, role FROM users")) {
      return [[{ user_id: 2, role: "user" }], []];
    }
    if (sql.startsWith("UPDATE users SET role")) {
      return [{ affectedRows: 1 }, []];
    }
    throw new Error(`Unexpected SQL in route test: ${sql}`);
  });

  const app = express();
  app.use(express.json(), adminRoutes);
  app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({ msg: error.message });
  });

  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");

  try {
    const token = jwt.sign({ id: 1 }, process.env.JWT_SECRET);
    const response = await fetch(
      `http://127.0.0.1:${server.address().port}/users/2/role`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: "admin" }),
      },
    );

    const body = await response.json();
    assert.equal(response.status, 200, JSON.stringify(body));
    assert.deepEqual(body.data, { userId: 2, role: "admin" });
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
