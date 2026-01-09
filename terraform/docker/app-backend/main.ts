import express from "express";
import type { Request, Response } from "express";

const app = express();

app.get("/api/health", (request: Request, response: Response) => {
  response.status(200).send({ success: true });
});

app
  .listen(8000, () => {
    console.log("Server running at PORT: 8000");
  })
  .on("error", (error) => {
    throw new Error(error.message);
  });
