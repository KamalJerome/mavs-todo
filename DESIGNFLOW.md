TODO Application - Design Flow

Stack: Node.js (Express) + SQLite (TypeORM) + Zod + React (Vite) + TailwindCSS

1. Overview

This project implements a complete TODO management system with:
	- A Node.js + Express backend exposing a REST API.
	- A SQLite database accessed via TypeORM.
	- A React + Tailwind frontend for interacting with the TODO domain.
	- Full CRUD operations, filtering, sorting, pagination, validation, error handling, and UI states.
	- The design follows separation of concerns, clear layering, consistent validation, and predictable API behavior.

2. Backend Design (Express + TypeORM + SQLite)

a. Architecture

src/
---- server.js				// Express Initialise
---- routes/
		todos.js			// Route definitions
---- controllers/
		todosController.js
---- services/
		todosService.js		// Business logic
---- validators/
		todosValidator.js
---- db/
		dataSource.js		// TypeORM data source
		client.js			// Re-export data source
---- entities/
		Todo.js				// TypeORM entity schema
---- middlewares/
		validate.js			// Request validation wrapper
		errorHandler.js		// Global error handler
---- tests/					// Tests
		todos.test.js
---- dev.db					// SQLite File DB (created at runtime)
---- test.db				// SQLite File DB (only for testing)

b. Layer Responsibilities

- Controller - parse request, call service, return response
- Service - business logic, DB interaction through TypeORM
- Validator - Zod schemas for validation
- Routes - map HTTP routes to controller functions
- Middleware - validation and error normalization

c. Data Model (TypeORM Entity)

Todo Entity
  id          integer, primary, auto-increment
  title       string
  description string, nullable
  isDone      boolean, default false
  priority    string, default "medium"
  dueDate     datetime, nullable
  createdAt   datetime, auto-set on create
  updatedAt   datetime, auto-set on update

d. Validation Schemas Structure (Zod)

Create Todo Schema:
	title - string type, min 1 to max 120 characters
	description - string type, optional
	priority - one of [low, medium, high], default medium
	due date - datetime type, required

Update Todo Schema:
	title - string type, min 1 to max 120 characters
	description - string type, optional
	priority - one of [low, medium, high], nullable, default medium
	due date - datetime type, optional

Filters Schema (for list query):
	status - one of [all, done, pending], default all
	priority - one of [low, medium, high], optional
	search - string type, optional
	page: number type, min 1, default 1
	pageSize: number type, min 1 to max 100, default 10
	sortBy: one of [createdAt, updatedAt, priority, title, dueDate], default createdAt
	sortDir: one of [asc, desc], default desc

e. Endpoints

POST /todos
	Creates a TODO, applying defaults.

GET /todos
	Supports:
		- status filter (all/done/pending)
		- priority filter
		- search (title contains match)
		- sorting
		- pagination
			Response includes:
			{
			  "total": 120,
			  "page": 1,
			  "pageSize": 10,
			  "items": [ ... ]
			}

GET /todos/:id
	Fetch a single TODO.

PATCH /todos/:id
	Partial update of fields.

PATCH /todos/:id/toggle
	Flips isDone.

DELETE /todos/:id
	Delete TODO by ID.

f. Service Logic Summary

Create Todo
	- Validate input for Todo
	- TypeORM creates SQLite record
	- Return created record and show toast

List Todo
	- Build where query based on filter parameters
	- Build orderBy query
	- Use skip & take for pagination
	- Return metadata + items
	
Get Todo by ID
	- Build where query based on ID
	- Return Todo item

Update Todo
	- Validate input
	- TypeORM updates record
	- Return updated record

Toggle Todo status
	- Read record
	- Update isDone to NOT(current isDone)

Delete Todo
	- TypeORM delete record
	- Return success: true and show toast

g. Error Handling

400 - validation error
404 - not found
422 - malformed data (implementation dependent)

Consistent JSON format:

{
  "error": "ValidationError",
  "message": "title is required"
}

h. Backend Testing

Tests cover:
	- Create TODO
	- List filters
	- Search
	- Sorting
	- Pagination
	- Get by ID
	- Update TODO
	- Toggle status
	- Delete TODO

3. Frontend Design (React + Tailwind)

a. Architecture

src/
---- App.jsx
---- pages/
		tests/
			TodoList.test.jsx
		TodoList.jsx
		TodoDetail.jsx
---- components/
		tests/
			FilterBars.test.jsx
		TodoCard.jsx
		TodoForm.jsx
		FiltersBar.jsx
		Pagination.jsx
		Toast.jsx
---- hooks/
		useTodos.js
		useFilters.js
---- api/
		todos.js

b. Routing

/ -> List view + filters + create form
/todos/:id -> Detail + edit view

c. Data Fetching Strategy

Standard fetch()

d. UI Features

List View
	- Filters (status, priority, createdAt, updatedAt, dueDate, search)
	- Search box
	- Sort (asc, desc) button
	- Page size dropdown
	- Pagination
		- List of TODOs
	- Buttons: toggle, edit, delete
	- Create form

Detail/Edit Page
	Load todo by ID
		- Edit form
		- Save button
		- Delete button
	Back link

Styling
	Tailwind utility classes
	Buttons, cards, dropdowns

e. State Flows

Create Todo
Submit -> POST -> invalidate & refetch -> show toast

Update Todo
Submit -> PATCH -> navigate back -> toast

Toggle
PATCH /toggle -> update UI instantly (optimistic) -> refetch

Delete
DELETE -> update UI -> toast

f. Error & Empty States

Empty todos:
	No todos found. Try adjusting your filters.
Toasts:
	Todo created
	Todo deleted
	Todo updated

4. Frontend Testing

Using React Testing Library
Tests include:
	- List page renders todos
	- Filters update list
	- Create form works
	- Toggle action updates card
	- Detail page loads data
	- Delete action removes item

5. Run and Test

- Backend: 
  cd backend
  npm install
  npm run dev

- Frontend: 
  cd frontend
  npm install
  npm run dev

- Backend Testing:
  cd backend
  npm test

- Frontend Testing:
  cd frontend
  npm run test

6. Acceptance Criteria Mapping

CRUD + toggle -> All endpoints built, tested, and connected to UI
Filters	-> listQuerySchema + TypeORM query building
Sorting	-> orderBy on list
Pagination -> skip/take + metadata
Validation -> Zod on every endpoint
Frontend CRUD usage	-> List, detail, edit, toggle, delete
UI states -> Updates, errors, toasts
Tests -> Supertest + RTL
