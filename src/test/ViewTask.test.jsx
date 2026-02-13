import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import ViewTask from '../components/common/ViewTask.jsx';

global.fetch = vi.fn();

test('Search for a task task', async () => {
  const user = userEvent.setup();

    const mockTask = {
     id: 1,
     title: 'Test Title',
     description: 'Test Description',
     status: 'Pending',
     dueDatetime: '2026-02-10T00:00:00'
  };

  fetch.mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(mockTask),
  });

  render(<ViewTask />);

  const descriptionInput = screen.getByAltText(/Searchbox to find a task/i);
  const button = screen.getByRole('button', { name: /Search/i });
  await user.type(descriptionInput, '1');
  await user.click(button);

  
  expect(fetch).toHaveBeenCalledWith('http://localhost:4000/getTask?id=1')

  
  const successMessage = await screen.findByText(/Test Title/i);

  expect(successMessage).toBeInTheDocument();
});

test('Search for a task task, task does not exist', async () => {
  const user = userEvent.setup();

fetch.mockResolvedValue({
    ok: false,
    status: 404,
    json: () => Promise.resolve({})
  });

  render(<ViewTask />);

  const descriptionInput = screen.getByAltText(/Searchbox to find a task/i);
  const button = screen.getByTitle(/taskSearchBoxButton/i);
  await user.type(descriptionInput, '1');
  await user.click(button);

  
  expect(fetch).toHaveBeenCalledWith('http://localhost:4000/getTask?id=1')

  
  const successMessage = await screen.findByText(/There were no tasks found with the ID: 1/i);

//   expect(successMessage).toBeInTheDocument();
});