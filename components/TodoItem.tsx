import type { Todo } from '@/app/page';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onPermanentlyDelete: (id: string) => void;
  onRestore: (id: string) => void;
  showDeleted: boolean;
}

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onPermanentlyDelete,
  onRestore,
  showDeleted,
}: TodoItemProps) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
      {!showDeleted && (
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500 cursor-pointer"
        />
      )}
      
      <span
        className={`flex-1 text-lg ${
          todo.completed
            ? 'line-through text-gray-400'
            : 'text-gray-800'
        }`}
      >
        {todo.text}
      </span>

      <div className="flex gap-2">
        {showDeleted ? (
          <>
            <button
              onClick={() => onRestore(todo.id)}
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
              title="Restore todo"
            >
              Restore
            </button>
            <button
              onClick={() => onPermanentlyDelete(todo.id)}
              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm"
              title="Permanently delete"
            >
              Delete
            </button>
          </>
        ) : (
          <button
            onClick={() => onDelete(todo.id)}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
            title="Delete todo"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
