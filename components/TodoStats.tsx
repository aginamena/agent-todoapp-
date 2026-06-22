interface TodoStatsProps {
  stats: {
    total: number;
    completed: number;
    deleted: number;
  };
}

export default function TodoStats({ stats }: TodoStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 mb-8">
      <div className="bg-white rounded-lg shadow p-4 text-center">
        <div className="text-3xl font-bold text-indigo-600">{stats.total}</div>
        <div className="text-gray-600 text-sm mt-1">Total Todos</div>
      </div>
      <div className="bg-white rounded-lg shadow p-4 text-center">
        <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
        <div className="text-gray-600 text-sm mt-1">Completed</div>
      </div>
      <div className="bg-white rounded-lg shadow p-4 text-center">
        <div className="text-3xl font-bold text-red-600">{stats.deleted}</div>
        <div className="text-gray-600 text-sm mt-1">Deleted</div>
      </div>
    </div>
  );
}
