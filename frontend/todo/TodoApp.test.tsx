import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoApp from './TodoApp';

describe('TodoApp', () => {
  test('renders todo app with empty state', () => {
    render(<TodoApp />);
    expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();
  });

  test('can add a new task', () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText(/Add a new task/i) as HTMLInputElement;
    const addButton = screen.getByText(/Add Task/i);

    fireEvent.change(input, { target: { value: 'Test task' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test task')).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  test('can add task with Enter key', () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText(/Add a new task/i) as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'Another task' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter', charCode: 13 });

    expect(screen.getByText('Another task')).toBeInTheDocument();
  });

  test('can toggle task completion', () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText(/Add a new task/i);
    const addButton = screen.getByText(/Add Task/i);

    fireEvent.change(input, { target: { value: 'Completable task' } });
    fireEvent.click(addButton);

    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
    expect(checkbox.checked).toBe(false);

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
  });

  test('can delete a task', () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText(/Add a new task/i);
    const addButton = screen.getByText(/Add Task/i);

    fireEvent.change(input, { target: { value: 'Task to delete' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Task to delete')).toBeInTheDocument();

    const deleteButton = screen.getByText('✕');
    fireEvent.click(deleteButton);

    expect(screen.queryByText('Task to delete')).not.toBeInTheDocument();
  });

  test('displays correct progress counter', () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText(/Add a new task/i);
    const addButton = screen.getByText(/Add Task/i);

    fireEvent.change(input, { target: { value: 'Task 1' } });
    fireEvent.click(addButton);
    fireEvent.change(input, { target: { value: 'Task 2' } });
    fireEvent.click(addButton);

    expect(screen.getByText('0/2 completed')).toBeInTheDocument();

    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    expect(screen.getByText('1/2 completed')).toBeInTheDocument();
  });

  test('does not add empty tasks', () => {
    render(<TodoApp />);
    const addButton = screen.getByText(/Add Task/i);

    fireEvent.click(addButton);

    expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();
  });
});
