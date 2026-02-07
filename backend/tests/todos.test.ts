process.env.DATABASE_URL = "file:./test.db";

import request from "supertest";
import app from "../src/server";
import { AppDataSource, getTodoRepo } from "../src/db/client";
import type { TodoEntity } from "../src/entities/Todo";

const getRepo = () => getTodoRepo();

beforeAll(async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
});

beforeEach(async () => {
  await getRepo().clear();
});

afterAll(async () => {
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
});

describe("Todos API", () => {
  const createTodo = (data: Partial<TodoEntity>) =>
    getRepo().save(
      getRepo().create({
        title: "Test Todo",
        priority: "medium",
        ...data,
      }),
    );

  test("creates a todo", async () => {
    const res = await request(app).post("/todos").send({
      title: "Test Todo",
      description: "desc",
      priority: "medium",
      dueDate: new Date("2030-01-01").toISOString(),
    });

    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.title).toBe("Test Todo");
  });

  test("lists todos with metadata", async () => {
    await createTodo({ title: "A" });

    const res = await request(app).get("/");

    expect(res.status).toBe(200);
    expect(res.body.total).toBeGreaterThanOrEqual(1);
    expect(Array.isArray(res.body.items)).toBe(true);
  });

  test("sorts todos ascending and descending", async () => {
    await createTodo({ title: "A", priority: "medium" });
    await createTodo({ title: "B", priority: "medium" });

    const asc = await request(app).get("/todos?sortBy=title&sortDir=asc");
    expect(asc.status).toBe(200);
    expect(asc.body.items[0].title).toBe("A");

    const desc = await request(app).get("/todos?sortBy=title&sortDir=desc");
    expect(desc.status).toBe(200);
    expect(desc.body.items[0].title).toBe("B");
  });

  test("filters todos by status and priority", async () => {
    await createTodo({ title: "Done High", isDone: true, priority: "high" });
    await createTodo({ title: "Pending Low", isDone: false, priority: "low" });
    await createTodo({ title: "Pending High", isDone: false, priority: "high" });

    const done = await request(app).get("/todos?status=done");
    expect(done.status).toBe(200);
    expect(done.body.items).toHaveLength(1);
    expect(done.body.items[0].title).toBe("Done High");

    const pendingHigh = await request(app).get(
      "/todos?status=pending&priority=high",
    );
    expect(pendingHigh.status).toBe(200);
    expect(pendingHigh.body.items).toHaveLength(1);
    expect(pendingHigh.body.items[0].title).toBe("Pending High");
  });

  test("searches todos by title", async () => {
    const todo1 = await createTodo({ title: "Buy milk" });
    const todo2 = await createTodo({ title: "Walk dog" });

    const res = await request(app).get("/todos?search=milk");
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(1);
    expect(res.body.items[0].title).toBe("Buy milk");
  });

  test("paginates todos", async () => {
    await createTodo({ title: "A" });
    await createTodo({ title: "B" });
    await createTodo({ title: "C" });

    const page1 = await request(app).get(
      "/todos?page=1&pageSize=2&sortBy=title&sortDir=asc");
    expect(page1.status).toBe(200);
    expect(page1.body.total).toBe(3);
    expect(page1.body.page).toBe(1);
    expect(page1.body.pageSize).toBe(2);
    expect(page1.body.items).toHaveLength(2);
    expect(page1.body.items[0].title).toBe("A");
    expect(page1.body.items[1].title).toBe("B");

    const page2 = await request(app).get(
      "/todos?page=2&pageSize=2&sortBy=title&sortDir=asc",
    );
    expect(page2.status).toBe(200);
    expect(page2.body.items).toHaveLength(1);
    expect(page2.body.items[0].title).toBe("C");
  });

  test("gets todo by id", async () => {
    const todo = await createTodo({ title: "Get Me" });

    const res = await request(app).get(`/todos/${todo.id}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(todo.id);
    expect(res.body.title).toBe("Get Me");
  });

  test("updates a todo", async () => {
    const todo = await createTodo({ title: "Old Title", priority: "low" });

    const res = await request(app).patch(`/todos/${todo.id}`).send({
      title: "New Title",
      priority: "high",
    });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe("New Title");
    expect(res.body.priority).toBe("high");
  });

  test("toggles todo status", async () => {
    const todo = await createTodo({ title: "Toggle Me", isDone: false });

    const res = await request(app).patch(`/todos/${todo.id}/toggle`);
    expect(res.status).toBe(200);
    expect(res.body.isDone).toBe(true);

    const res2 = await request(app).patch(`/todos/${todo.id}/toggle`);
    expect(res2.status).toBe(200);
    expect(res2.body.isDone).toBe(false);
  });

  test("deletes a todo", async () => {
    const todo = await createTodo({ title: "Delete Me" });

    const res = await request(app).delete(`/todos/${todo.id}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);

    const fetch = await request(app).get(`/todos/${todo.id}`);
    expect(fetch.status).toBe(404);
  });
});
