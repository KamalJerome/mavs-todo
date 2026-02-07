import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import TodoList from '../TodoList';
import TodoDetail from '../../pages/TodoDetail';

// Simple fetch mock helper
function mockFetch(handler) {
  global.fetch = vi.fn((input, init) => {
    const url = typeof input === 'string' ? input : input.url;
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(handler(url, init)),
    });
  });
}

// Test suite for TodoList page
describe('TodoList page', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renders list of todos', async () => {
    mockFetch(() => ({ total: 1, page: 1, pageSize: 10, items: [{ id: 1, title: 'A', priority: 'medium', isDone: false }] }));

    render(
      <MemoryRouter>
        <TodoList />
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText('A')).toBeInTheDocument());
  });

  test('filters update list', async () => {
    // initial: returns both
    let called = 0;
    mockFetch((url) => {
      called++;
      if (url.includes('search=item')) {
        return { total: 1, page: 1, pageSize: 10, items: [{ id: 2, title: 'Item found', priority: 'medium', isDone: false }] };
      }
      return { total: 2, page: 1, pageSize: 10, items: [{ id: 1, title: 'A', priority: 'medium', isDone: false }, { id: 2, title: 'Item found', priority: 'medium', isDone: false }] };
    });

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <TodoList />
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText('A')).toBeInTheDocument());

    const search = screen.getByPlaceholderText('Search by title...');
    await user.type(search, 'item');

    await waitFor(() => expect(screen.getByText('Item found')).toBeInTheDocument());
  });

  test('create form works', async () => {
    // POST should return created item; subsequent GET includes it
    const created = { id: 99, title: 'NewTodo', priority: 'medium', isDone: false };

    let mode = 'initial';
    mockFetch((url, init) => {
      if (init && init.method === 'POST') {
        mode = 'created';
        return created;
      }
      if (mode === 'created') {
        return { total: 1, page: 1, pageSize: 10, items: [created] };
      }
      return { total: 0, page: 1, pageSize: 10, items: [] };
    });

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <TodoList />
      </MemoryRouter>
    );

    const title = screen.getByPlaceholderText('e.g. Finish project plan');
    const dueDate = screen.getByLabelText(/due date/i);
    const submit = screen.getByRole('button', { name: /add todo|create/i });

    await user.type(title, 'NewTodo');
    await user.type(dueDate, '2030-01-01');
    await user.click(submit);

    await waitFor(() => expect(screen.getByText('NewTodo')).toBeInTheDocument());
  });

  test('toggle action updates card', async () => {
    let toggled = false;
    mockFetch((url, init) => {
      if (init && init.method === 'PATCH' && url.includes('/toggle')) {
        toggled = !toggled;
        return { id: 1, title: 'A', priority: 'medium', isDone: toggled };
      }
      return { total: 1, page: 1, pageSize: 10, items: [{ id: 1, title: 'A', priority: 'medium', isDone: false }] };
    });

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <TodoList />
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText('A')).toBeInTheDocument());

    const button = screen.getByRole('button', { name: /mark done/i });
    await user.click(button);

    // Scope the assertion to the card for 'A' to avoid matching other 'done' occurrences on the page
    const card = screen.getByText('A').closest('article');
    const { within } = require('@testing-library/react');

    await waitFor(() => expect(within(card).getByText(/done/i)).toBeInTheDocument());
  });

  test('detail page loads data', async () => {
    mockFetch((url) => ({ id: 2, title: 'DetailTodo', priority: 'medium', isDone: false }));

    render(
      <MemoryRouter initialEntries={["/todos/2"]}>
        <Routes>
          <Route path="/todos/:id" element={<TodoDetail />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByDisplayValue('DetailTodo')).toBeInTheDocument());
  });

  test('delete action removes item', async () => {
    // Setup: initial list has item, DELETE removes it and subsequent GET returns empty
    let deleted = false;
    mockFetch((url, init) => {
      if (init && init.method === 'DELETE') {
        deleted = true;
        return { success: true };
      }
      if (deleted) return { total: 0, page: 1, pageSize: 10, items: [] };
      return { total: 1, page: 1, pageSize: 10, items: [{ id: 5, title: 'ToDelete', priority: 'medium', isDone: false }] };
    });

    // mock confirm
    const confirmSpy = vi.spyOn(window, 'confirm').mockImplementation(() => true);

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <TodoList />
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText('ToDelete')).toBeInTheDocument());

    const deleteBtn = screen.getByRole('button', { name: /delete/i });
    await user.click(deleteBtn);

    await waitFor(() => expect(screen.queryByText('ToDelete')).not.toBeInTheDocument());

    confirmSpy.mockRestore();
  });
});
