import { EntitySchema } from "typeorm";

// INTERFACE TodoEntity
export interface TodoEntity {
  id: number;
  title: string;
  description?: string | null;
  isDone: boolean;
  priority: string;
  dueDate?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

// INTERFACE TodoInput
export interface TodoInput {
  title?: string;
  description?: string;
  priority?: string;
  dueDate?: string | null;
  isDone?: boolean;
}

const Todo = new EntitySchema<TodoEntity>({
  name: "Todo",
  tableName: "Todo",
  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },
    title: {
      type: String,
    },
    description: {
      type: String,
      nullable: true,
    },
    isDone: {
      type: Boolean,
      default: false,
    },
    priority: {
      type: String,
      default: "medium",
    },
    dueDate: {
      type: "datetime",
      nullable: true,
    },
    createdAt: {
      type: "datetime",
      createDate: true,
    },
    updatedAt: {
      type: "datetime",
      updateDate: true,
    },
  },
});

export default Todo;
