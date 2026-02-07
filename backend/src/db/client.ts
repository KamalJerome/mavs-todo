import type { Repository } from "typeorm";
import { AppDataSource } from "./dataSource";
import type { TodoEntity } from "../entities/Todo";

// - INTERFACE Repository provider
export interface TodoRepositoryProvider {
  getTodoRepo: () => Repository<TodoEntity>;
}

export const todoRepositoryProvider: TodoRepositoryProvider = {
  getTodoRepo: () => AppDataSource.getRepository<TodoEntity>("Todo"),
};

export const getTodoRepo = () => todoRepositoryProvider.getTodoRepo();

export { AppDataSource };
