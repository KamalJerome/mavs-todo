import type { OrderByCondition } from "typeorm";
import { Like } from "typeorm";

// INTERFACE ListQuery
export interface ListQuery {
  status?: string;
  priority?: string;
  search?: string;
  page?: number | string;
  pageSize?: number | string;
  sortBy?: string;
  sortDir?: string;
}

// Query builder functions
const buildWhereFilter = (query: ListQuery) => {
  const where: Record<string, any> = {};

  if (query.status === "done") {
    where.isDone = true;
  } else if (query.status === "pending") {
    where.isDone = false;
  }

  if (query.priority) {
    where.priority = query.priority;
  }

  if (query.search) {
    where.title = Like(`%${query.search}%`);
  }

  return where;
};

const buildOrderBy = (query: ListQuery): OrderByCondition => {
  const sortBy = query.sortBy || "createdAt";
  const sortDir = (query.sortDir || "desc").toUpperCase();
  return { [sortBy]: sortDir } as OrderByCondition;
};

//NTERFACE QueryBuildInterface
interface QueryBuildInterface {
  buildWhereFilter: (query: ListQuery) => Record<string, any>;
  buildOrderBy: (query: ListQuery) => OrderByCondition;
}

export const queryBuilders: QueryBuildInterface = {
    buildWhereFilter,
    buildOrderBy,
};