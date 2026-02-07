INTERFACE FLOW

This document shows the interface-object flow between the different layers of the ToDo App.
Each layer has an interface that prevents other layers from directly accessing its internal
functions, and instead exports them to the requesting layers as a standardised Interface object.

Here for example, the createTodo function is displayed from user input, traversing layer by layer
through all the interfaces and error validation points.

1. HTTP Request -> Express Route

File: todos.ts
Call: router.post("/", validate(createTodoSchema), handleCreateTodo)

- Input: Raw HTTP body (untrusted).
- Flow:
    Express route receives request.
    validate(createTodoSchema) runs first.

2. Route Middleware Validation (validate)

File: validate.ts
Call: validate(createTodoSchema) -> schema.parse(...)

- Input: req.body or req.query
- Processing:
    Normalizes query arrays (for query validation).
    Runs Zod .parse(...).
- Output on success:
    req.body (or req.query) is replaced with validated + normalized data.
    next() called -> controller runs.
- Output on failure:
    Returns 400 with { error: "ValidationError", message, details }.
    Controller never runs.

3. Controller Layer

File: todosController.ts
Call: handleCreateTodo(req, res)

- Input: req.body now already validated once by middleware.
- Flow:
    Controller calls validator interface again:
        todosValidator.validateCreateTodo(req.body)
    Builds a typed payload:
        todoPayload: Partial<TodoInput>
    Calls the service interface object:
        todosService.createTodo(todoPayload)

4. Controller Validation (Validator Interface)

File: todosValidator.ts
Interface: TodosValidator
Call: todosValidator.validateCreateTodo(payload)

- Input: req.body (already validated but re-parsed here).
- Processing: Zod .parse(...) again.
- Output on success: typed CreateTodoInput.
- Output on failure: throws -> caught by controller -> forwarded to error handler -> 500

5. Service Interface Object

File: todosService.ts
Interface: ServiceInterface
Object: serviceInterface (or todosService in controller)

- Input: TodoInput payload.
- Flow:
    Calls TypeORM repo interface object:
        todoRepository.create/save/find...

6. TypeORM Repository Interface Object

File: typeormRepo/todoRepo.ts
Interface: TodoRepository
Object: todoRepository

- Input: No user input.
- Output: Persistence operations using the underlying TypeORM Repository.
- Call chain:
    todoRepository -> getTodoRepo() -> AppDataSource.getRepository<TodoEntity>("Todo")

7. TypeORM Repository

File: typeormRepo/todoRepo.ts
Call: repo.create(...) -> repo.save(...)

- Input: TodoInput payload.
- Output: Persisted TodoEntity.
- Errors: DB errors bubble up to controller.

8. Controller -> Response

File: todosController.ts
Call: res.status(201).json(todo)

- Output: HTTP 201 + saved todo.

9. Error Handler

File: errorHandler.ts
Output: 500 with { error, message }.

10. Summary of Interfaces Used

- Validator interface: TodosValidator
    Used in controller for runtime validation.
- Service interface: ServiceInterface
    Controller calls methods on the object.
- TypeORM repository interface: TodoRepository
    Service calls repo through this interface.
- Repository provider interface: TodoRepositoryProvider
    Repo layer calls provider to get the concrete TypeORM repository.