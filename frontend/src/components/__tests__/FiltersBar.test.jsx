import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FiltersBar from '../FiltersBar';

//Test suite for FiltersBar component
describe('FiltersBar', () => {
  test('updates search, status, priority and toggles direction', async () => {
    const user = userEvent.setup();
    const filters = {
      search: '',
      status: 'all',
      priority: '',
      sortBy: 'createdAt',
      sortDir: 'desc',
      pageSize: '10',
    };

    const onChange = vi.fn();

    render(<FiltersBar filters={filters} onChange={onChange} />);

    const search = screen.getByPlaceholderText('Search by title...');
    await user.type(search, 'item');
    expect(onChange).toHaveBeenCalled();

    const selects = screen.getAllByRole('combobox');
    const status = selects[0];
    await user.selectOptions(status, 'pending');
    expect(onChange).toHaveBeenCalledWith({ status: 'pending' });

    const priority = selects[1];
    await user.selectOptions(priority, 'high');
    expect(onChange).toHaveBeenCalledWith({ priority: 'high' });

    const directionButton = screen.getByRole('button', { name: /direction/i });
    // click toggles
    await user.click(directionButton);
    expect(onChange).toHaveBeenCalledWith({ sortDir: 'asc' });
  });
});
