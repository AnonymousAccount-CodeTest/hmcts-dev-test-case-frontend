import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import CreateTask from '../components/common/CreateTask.jsx';

global.fetch = vi.fn();

test('submits create task form and displays the returned task', async () => {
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

  render(<CreateTask />);

  const titleInput = screen.getByLabelText(/title/i);
  const descriptionInput = screen.getByLabelText(/description/i);
  const statusInput = screen.getByLabelText(/status/i);
  const dueDateDayInput = screen.getByLabelText(/Day/i);
  const dueDateMonthInput = screen.getByLabelText(/Month/i);
  const dueDateYearInput = screen.getByLabelText(/Year/i);

  const button = screen.getByRole('button', { name: /Create/i });

  await user.type(titleInput, 'Test Title');
  await user.type(descriptionInput, 'Test Description');
  await user.type(statusInput, 'Pending');
  await user.type(dueDateDayInput, '10');
  await user.type(dueDateMonthInput, '02');
  await user.type(dueDateYearInput, '2026');
  await user.click(button);

  
  expect(fetch).toHaveBeenCalledWith('http://localhost:4000/createTask', expect.objectContaining({
    method: 'POST',
    body: JSON.stringify({      
     title: 'Test Title',
     description: 'Test Description',
     status: 'Pending',
     dueDatetime: '2026-02-10T00:00:00'}),
  }));

  
  const successMessage = await screen.findByText(/Task Successfully Created/i);
  const displayedName = screen.getByText(/Test Title/i);

  expect(successMessage).toBeInTheDocument();
  expect(displayedName).toBeInTheDocument();
});

test('submits create task form without optional description and displays the returned task', async () => {
  const user = userEvent.setup();

  const mockTask = {
     id: 1,
     title: 'Test Title',
     description: '',
     status: 'Pending',
     dueDatetime: '2026-02-10T00:00:00'
  };

  fetch.mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(mockTask),
  });

  render(<CreateTask />);

  const titleInput = screen.getByLabelText(/title/i);
  const statusInput = screen.getByLabelText(/status/i);
  const dueDateDayInput = screen.getByLabelText(/Day/i);
  const dueDateMonthInput = screen.getByLabelText(/Month/i);
  const dueDateYearInput = screen.getByLabelText(/Year/i);

  const button = screen.getByRole('button', { name: /Create/i });

  await user.type(titleInput, 'Test Title');
  await user.type(statusInput, 'Pending');
  await user.type(dueDateDayInput, '10');
  await user.type(dueDateMonthInput, '02');
  await user.type(dueDateYearInput, '2026');
  await user.click(button);

  
  expect(fetch).toHaveBeenCalledWith('http://localhost:4000/createTask', expect.objectContaining({
    method: 'POST',
    body: JSON.stringify({      
     title: 'Test Title',
     description: '',
     status: 'Pending',
     dueDatetime: '2026-02-10T00:00:00'}),
  }));

  
  const successMessage = await screen.findByText(/Task Successfully Created/i);
  const displayedName = screen.getByText(/Test Title/i);

  expect(successMessage).toBeInTheDocument();
  expect(displayedName).toBeInTheDocument();
});