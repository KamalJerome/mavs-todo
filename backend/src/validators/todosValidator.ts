import { z } from "zod";

export const createTodoSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  dueDate: z.string().datetime(),
});

export const updateTodoSchema = z.object({
  title: z.string().min(1).max(120).optional(),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  dueDate: z.string().datetime().nullable().optional(),
});

export const listQuerySchema = z.object({
  status: z.enum(["all", "done", "pending"]).optional().default("all"),
  priority: z
    .enum(["low", "medium", "high"])
    .optional()
    .or(z.literal(""))
    .transform((v) => (v === "" ? undefined : v)),
  search: z.string().optional(),
  page: z.coerce.number().min(1).optional().default(1),
  pageSize: z.coerce.number().min(1).max(100).optional().default(10),
  sortBy: z
    .enum(["createdAt", "updatedAt", "priority", "title", "dueDate"])
    .optional()
    .default("createdAt"),

  sortDir: z.enum(["asc", "desc"]).optional().default("desc"),
});

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
export type ListQueryInput = z.infer<typeof listQuerySchema>;

export interface ValidatorInterface {
  validateCreateTodo: (payload: unknown) => CreateTodoInput;
  validateUpdateTodo: (payload: unknown) => UpdateTodoInput;
  validateListQuery: (payload: unknown) => ListQueryInput;
}

export const validatorInterface: ValidatorInterface = {
  validateCreateTodo: (payload) => createTodoSchema.parse(payload),
  validateUpdateTodo: (payload) => updateTodoSchema.parse(payload),
  validateListQuery: (payload) => listQuerySchema.parse(payload),
};
