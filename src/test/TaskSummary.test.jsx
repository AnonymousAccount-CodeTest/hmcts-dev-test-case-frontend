import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import TaskSummary from '../components/common/TaskSummary.jsx';

global.fetch = vi.fn();

test('Update task status from task summary component', async () => {
  const user = userEvent.setup();

    const mockTask = {
     id: 1,
     title: 'Test Title',
     description: 'Test Description',
     status: 'Updated Value',
     dueDatetime: '2026-02-10T00:00:00'
  };

 fetch.mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(mockTask),
  });

  render(<TaskSummary data={{
     id: 1,
     title: 'Test Title',
     description: 'Test Description',
     status: 'Old Value',
     dueDatetime: '2026-02-10T00:00:00'
  }}/>);

  const changeButton = screen.getByRole('button', { name: /Change/i });
  expect(await screen.findByText(/Test Title/i)).toBeInTheDocument();

  await user.click(changeButton);

  const statusInput = screen.getByTitle(/status/i);
  await user.type(statusInput, 'Updated Value');

  const saveButton = screen.getByRole('button', { name: /Save Changes/i });
  await user.click(saveButton);

  
  expect(fetch).toHaveBeenCalledWith('http://localhost:4000/updateTaskStatus?id=1', expect.objectContaining({
    method: 'PUT',
      "headers": {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({      
     status: 'Updated Value'}),
  }));
  
  const successMessage = await screen.findByText(/Updated Value/i);

  expect(successMessage).toBeInTheDocument();
});