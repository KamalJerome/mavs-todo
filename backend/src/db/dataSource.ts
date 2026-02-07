import path from "path";
import { DataSource } from "typeorm";
import Todo from "../entities/Todo";

const resolveDatabasePath = () => {
  const url = process.env.DATABASE_URL;
  if (!url) {
    return path.resolve(process.cwd(), "dev.db");
  }
  if (url.startsWith("file:")) {
    return path.resolve(process.cwd(), url.replace(/^file:/, ""));
  }
  return path.resolve(process.cwd(), url);
};

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: resolveDatabasePath(),
  entities: [Todo],
  synchronize: true,
  logging: false,
});
