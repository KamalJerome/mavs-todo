import express from "express";
import {
  createTodoSchema,
  updateTodoSchema,
  listQuerySchema,
} from "../validators/todosValidator";
import validate from "../middlewares/validate";
import {
  handleCreateTodo,
  handleListTodos,
  handleGetTodo,
  handleUpdateTodo,
  handleToggleTodo,
  handleDeleteTodo,
} from "../controllers/todosController";

const router = express.Router();

router.post("/", validate(createTodoSchema), handleCreateTodo);
router.get("/", validate(listQuerySchema, "query"), handleListTodos);
router.get("/:id", handleGetTodo);
router.patch("/:id", validate(updateTodoSchema), handleUpdateTodo);
router.patch("/:id/toggle", handleToggleTodo);
router.delete("/:id", handleDeleteTodo);

export default router;
