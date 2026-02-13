import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import DeleteTask from '../components/common/DeleteTask.jsx';

global.fetch = vi.fn();

test('Delete a task', async () => {
  const user = userEvent.setup();

  fetch.mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(),
  });

  render(<DeleteTask id={1}/>);

  const button = screen.getByRole('button', { name: /Delete/i });
  await user.click(button);

  
  expect(fetch).toHaveBeenCalledWith('http://localhost:4000/deleteTask?id=1', expect.objectContaining({
    method: 'DELETE'
  }))

  
  const successMessage = await screen.findByText(/Task Deleted/i);

  expect(successMessage).toBeInTheDocument();
});