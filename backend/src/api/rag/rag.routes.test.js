import assert from "node:assert/strict";
import { once } from "node:events";
import express from "express";
import { test } from "node:test";

process.env.JWT_SECRET ||= "rag-route-validation-test-secret";

const { default: ragRoutes } = await import("./routes/rag.routes.js");

test("RAG file route validates route params after Express matches the route", async () => {
  const app = express();
  app.use("/api/rag", ragRoutes);
  app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({ msg: error.message });
  });

  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");

  try {
    const response = await fetch(
      `http://127.0.0.1:${server.address().port}/api/rag/documents/1/file`,
    );

    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), { msg: "Authentication invalid" });
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
