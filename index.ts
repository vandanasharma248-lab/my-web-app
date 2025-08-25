import express from "express";
import cors from "cors";
import { MemStorage } from "./storage";
import { createRoutes } from "./routes";
// Vite setup is handled automatically by the environment

async function createServer() {
  const app = express();
  const storage = new MemStorage();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // API routes
  app.use(createRoutes(storage));

  // Frontend is served automatically by the environment

  return app;
}

async function startServer() {
  const app = await createServer();
  const port = parseInt(process.env.PORT || "5000");

  app.listen(port, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });
}

// Start the server
startServer().catch(console.error);