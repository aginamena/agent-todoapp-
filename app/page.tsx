'use client';

import { useState, useEffect } from 'react';
import TodoForm from '@/components/TodoForm';
import TodoList from '@/components/TodoList';
import TodoStats from '@/components/TodoStats';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  deleted: boolean;
  createdAt: number;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'deleted'>('all');

  // Load todos from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      deleted: false,
      createdAt: Date.now(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, deleted: true } : todo
      )
    );
  };

  const permanentlyDeleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const restoreTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, deleted: false } : todo
      )
    );
  };

  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.deleted && !t.completed);
      case 'completed':
        return todos.filter((t) => !t.deleted && t.completed);
      case 'deleted':
        return todos.filter((t) => t.deleted);
      default:
        return todos.filter((t) => !t.deleted);
    }
  };

  const filteredTodos = getFilteredTodos();
  const stats = {
    total: todos.filter((t) => !t.deleted).length,
    completed: todos.filter((t) => !t.deleted && t.completed).length,
    deleted: todos.filter((t) => t.deleted).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          ✓ My Todo List
        </h1>

        <TodoStats stats={stats} />

        <TodoForm onAddTodo={addTodo} />

        <div className="flex gap-2 mb-6 justify-center flex-wrap">
          {(['all', 'active', 'completed', 'deleted'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === f
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onPermanentlyDelete={permanentlyDeleteTodo}
          onRestore={restoreTodo}
          showDeleted={filter === 'deleted'}
        />
      </div>
    </div>
  );
}
