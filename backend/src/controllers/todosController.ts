import { serviceInterface } from "../services/todosService";
import { validatorInterface } from "../validators/todosValidator";
import type { Request, Response, NextFunction } from "express";
import type { ListQuery } from "../db/queryBuilders";
import type { TodoInput } from "../entities/Todo";

export async function handleCreateTodo(req: Request, res: Response, next: NextFunction) {
  try {
    const validated = validatorInterface.validateCreateTodo(req.body);

    const todoPayload: Partial<TodoInput> = {
      title: validated.title,
      description: validated.description,
      priority: validated.priority,
      dueDate: validated.dueDate,
      isDone: req.body?.isDone ?? false,
    };

    const todo = await serviceInterface.createTodo(todoPayload);
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
}

export async function handleListTodos(req: Request, res: Response, next: NextFunction) {
  try {
    const validatedQuery = validatorInterface.validateListQuery(req.query);

    const query: ListQuery = {
      status: validatedQuery.status,
      priority: validatedQuery.priority,
      search: validatedQuery.search,
      page: validatedQuery.page,
      pageSize: validatedQuery.pageSize,
      sortBy: validatedQuery.sortBy,
      sortDir: validatedQuery.sortDir,
    };
    const result = await serviceInterface.listTodos(query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function handleGetTodo(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const todo = await serviceInterface.getTodoById(id);
    if (!todo) {
      return res.status(404).json({
        error: "NotFoundError",
        message: "Todo not found",
      });
    }
    res.json(todo);
  } catch (err) {
    next(err);
  }
}

export async function handleUpdateTodo(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const existing = await serviceInterface.getTodoById(id);
    if (!existing) {
      return res.status(404).json({
        error: "NotFoundError",
        message: "Todo not found",
      });
    }
    const validated = validatorInterface.validateUpdateTodo(req.body);
    const updatePayload: TodoInput = {
      title: validated.title,
      description: validated.description,
      priority: validated.priority,
      dueDate: validated.dueDate,
      isDone: req.body?.isDone,
    };
    const updated = await serviceInterface.updateTodo(id, updatePayload);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function handleToggleTodo(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const updated = await serviceInterface.toggleTodo(id);
    if (!updated) {
      return res.status(404).json({
        error: "NotFoundError",
        message: "Todo not found",
      });
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function handleDeleteTodo(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const existing = await serviceInterface.getTodoById(id);
    if (!existing) {
      return res.status(404).json({
        error: "NotFoundError",
        message: "Todo not found",
      });
    }
    const result = await serviceInterface.deleteTodo(id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
