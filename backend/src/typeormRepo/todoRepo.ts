import type { FindManyOptions, Repository } from "typeorm";
import type { TodoEntity } from "../entities/Todo";
import { getTodoRepo } from "../db/client";

export interface TodoRepository {
  create: (data: Partial<TodoEntity>) => TodoEntity;
  save: (todo: TodoEntity) => Promise<TodoEntity>;
  findAndCount: (
    options: FindManyOptions<TodoEntity>,
  ) => Promise<[TodoEntity[], number]>;
  findOneById: (id: number) => Promise<TodoEntity | null>;
  deleteById: (id: number) => Promise<void>;
}

const repo = (): Repository<TodoEntity> => getTodoRepo();

export const todoRepository: TodoRepository = {
  create: (data) => repo().create(data),
  save: (todo) => repo().save(todo),
  findAndCount: (options) => repo().findAndCount(options),
  findOneById: (id) => repo().findOneBy({ id }),
  deleteById: async (id) => {
    await repo().delete({ id });
  },
};
