import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import todosRouter from "./routes/todos";
import errorHandler from "./middlewares/errorHandler";
import { AppDataSource } from "./db/dataSource";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/todos", todosRouter);
// Also expose legacy/shortcut routes used by tests and some clients
app.use("/todos", todosRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 4000;

if (require.main === module) {
  AppDataSource.initialize()
    .then(() => {
      app.listen(PORT, () => {
        // eslint-disable-next-line no-console
        console.log(`Server running on port ${PORT}`);
      });
    })
    .catch((err) => {
      // eslint-disable-next-line no-console
      console.error("Failed to initialize database", err);
      process.exit(1);
    });
}

export default app;
