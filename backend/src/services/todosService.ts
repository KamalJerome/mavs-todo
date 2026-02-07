import type { TodoEntity, TodoInput } from "../entities/Todo"; //Todo related interfaces
import { ListQuery, queryBuilders } from "../db/queryBuilders"; //DB related interface
import { todoRepository } from "../typeormRepo/todoRepo";

// Repo Object from TypeORM Repo Interface
const repo = todoRepository;

// Service functions
export async function createTodo(data: TodoInput) {
  const { dueDate, ...rest } = data;
  const todo = repo.create({
    ...rest,
    dueDate: dueDate ? new Date(dueDate) : null,
  });
  return repo.save(todo);
}

export async function listTodos(query: ListQuery) {
  const where = queryBuilders.buildWhereFilter(query);
  const orderBy = queryBuilders.buildOrderBy(query);

  const page = Number(query.page || 1);
  const pageSize = Number(query.pageSize || 10);

  const skip = (page - 1) * pageSize;
  const take = pageSize;

  const [items, total] = await repo.findAndCount({
    where,
    order: orderBy,
    skip,
    take,
  });

  return {
    total,
    page,
    pageSize,
    items,
  };
}

export async function getTodoById(id: number) {
  return repo.findOneById(id);
}

export async function updateTodo(id: number, data: TodoInput) {
  const { dueDate, ...rest } = data;
  const existing = await repo.findOneById(id);
  if (!existing) return null;

  const updated: Partial<TodoEntity> = {
    ...rest,
  };
  if (dueDate === null) {
    updated.dueDate = null;
  } else if (dueDate) {
    updated.dueDate = new Date(dueDate);
  }

  Object.assign(existing, updated);
  return repo.save(existing);
}

export async function toggleTodo(id: number) {
  const existing = await repo.findOneById(id);
  if (!existing) return null;

  existing.isDone = !existing.isDone;
  return repo.save(existing);
}

export async function deleteTodo(id: number) {
  await repo.deleteById(id);
  return { success: true };
}

//---

// INTERFACE ServiceInterface
interface ServiceInterface {
  createTodo: (data: TodoInput) => Promise<TodoEntity>;
  listTodos: (query: ListQuery) => Promise<{
    total: number;
    page: number;
    pageSize: number;
    items: TodoEntity[];
  }>;
  getTodoById: (id: number) => Promise<TodoEntity | null>;
  updateTodo: (id: number, data: TodoInput) => Promise<TodoEntity | null>;
  toggleTodo: (id: number) => Promise<TodoEntity | null>;
  deleteTodo: (id: number) => Promise<{ success: boolean }>;
}

export const serviceInterface: ServiceInterface = {
  createTodo,
  listTodos,
  getTodoById,
  updateTodo,
  toggleTodo,
  deleteTodo,
};
