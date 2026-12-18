import assert from "node:assert/strict";
import { once } from "node:events";
import express from "express";
import test, { after, afterEach, mock } from "node:test";

process.env.JWT_SECRET ||= "user-avatar-route-validation-test-secret";

const { db } = await import("../../../db/config.js");
const { default: userRoutes } = await import("./routes/user.routes.js");

afterEach(() => {
  mock.restoreAll();
});

after(async () => {
  await db.end().catch(() => {});
});

test("avatar route validates userId after Express matches the route", async () => {
  mock.method(db, "execute", async () => [[], []]);

  const app = express();
  app.use("/api/users", userRoutes);
  app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({ msg: error.message });
  });

  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");

  try {
    const baseUrl = `http://127.0.0.1:${server.address().port}/api/users`;
    const validIdResponse = await fetch(`${baseUrl}/1/avatar`);
    const invalidIdResponse = await fetch(`${baseUrl}/not-an-id/avatar`);

    assert.equal(validIdResponse.status, 404);
    assert.deepEqual(await validIdResponse.json(), { msg: "Avatar not found." });
    assert.equal(invalidIdResponse.status, 400);
    assert.deepEqual(await invalidIdResponse.json(), {
      msg: "User ID must be a positive integer",
    });
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
