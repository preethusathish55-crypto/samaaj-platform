import app from "./src/app.js";
import { env } from "./src/config/env.js";
import { connectDatabase } from "./src/config/db.js";

async function startServer() {
  try {
    await connectDatabase();
    app.listen(env.port, () => {
      console.log(`API running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
