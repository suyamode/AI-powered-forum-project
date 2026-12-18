import assert from "node:assert/strict";
import test, { after, afterEach, mock } from "node:test";

const { db } = await import("../../../db/config.js");
const {
  listAdminQuestionsService,
  listAdminUsersService,
} = await import("./service/admin.service.js");
const { listFlagsService } = await import("../moderation/service/moderation.service.js");

afterEach(() => {
  mock.restoreAll();
});

after(async () => {
  await db.end().catch(() => {});
});

test("admin user pagination uses validated inline LIMIT and OFFSET", async () => {
  const calls = [];
  mock.method(db, "execute", async (sql, params) => {
    calls.push({ sql, params });
    return sql.startsWith("SELECT COUNT")
      ? [[{ total: 0 }], []]
      : [[], []];
  });

  await listAdminUsersService({ page: "2", limit: "10" });

  assert.match(calls[1].sql, /LIMIT 10 OFFSET 10$/);
  assert.deepEqual(calls[1].params, []);
});

test("admin question pagination keeps search values bound and inlines pagination", async () => {
  const calls = [];
  mock.method(db, "execute", async (sql, params) => {
    calls.push({ sql, params });
    return sql.startsWith("SELECT COUNT")
      ? [[{ total: 0 }], []]
      : [[], []];
  });

  await listAdminQuestionsService({ page: "3", limit: "5", search: "network" });

  assert.match(calls[1].sql, /LIMIT 5 OFFSET 10$/);
  assert.deepEqual(calls[1].params, ["%network%", "%network%", "%network%"]);
});

test("moderation pagination uses validated inline LIMIT and OFFSET", async () => {
  const calls = [];
  mock.method(db, "execute", async (sql, params) => {
    calls.push({ sql, params });
    return sql.startsWith("SELECT COUNT")
      ? [[{ total: 0 }], []]
      : [[], []];
  });

  await listFlagsService({ page: "2", limit: "10" });

  assert.match(calls[1].sql, /LIMIT 10 OFFSET 10$/);
  assert.deepEqual(calls[1].params, ["pending"]);
});
