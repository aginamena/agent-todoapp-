import TodoItem from './TodoItem';
import type { Todo } from '@/app/page';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onPermanentlyDelete: (id: string) => void;
  onRestore: (id: string) => void;
  showDeleted: boolean;
}

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  onPermanentlyDelete,
  onRestore,
  showDeleted,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <p className="text-gray-500 text-lg">
          {showDeleted ? 'No deleted items' : 'No todos yet. Add one to get started!'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onPermanentlyDelete={onPermanentlyDelete}
          onRestore={onRestore}
          showDeleted={showDeleted}
        />
      ))}
    </div>
  );
}
