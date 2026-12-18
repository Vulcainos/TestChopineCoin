import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "./app";

describe("API todo", () => {
  it("GET /health renvoie ok", async () => {
    const res = await request(createApp()).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  it("GET /todos renvoie une liste vide au départ", async () => {
    const res = await request(createApp()).get("/todos");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("POST /todos crée un todo", async () => {
    const app = createApp();
    const res = await request(app).post("/todos").send({ title: "Acheter du pain" });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 1, title: "Acheter du pain", done: false });

    const list = await request(app).get("/todos");
    expect(list.body).toHaveLength(1);
  });

  it("POST /todos refuse un titre vide", async () => {
    const res = await request(createApp()).post("/todos").send({ title: "  " });
    expect(res.status).toBe(400);
  });
});
