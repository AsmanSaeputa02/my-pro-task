"use client"
import { updateTaskStatusAction, deleteTaskAction } from "@/actions/task.actions"; // 🔥 นำเข้า deleteTaskAction มาด้วย
import { TaskStatus } from "@prisma/client";

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    status: TaskStatus;
    user: { name: string };
  };
}

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
      <div className="flex flex-col gap-1">
        <span className="font-semibold text-slate-800">{task.title}</span>
        <span className="text-xs text-slate-500 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Assignee: {task.user.name}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <select
          defaultValue={task.status}
          onChange={(e) => updateTaskStatusAction(task.id, e.target.value as TaskStatus)}
          className="text-xs font-medium border border-slate-300 rounded-md p-1.5 bg-slate-50 cursor-pointer"
        >
          {Object.values(TaskStatus).map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>

        {/* 🔥 เพิ่มปุ่มลบตรงนี้ */}
        <button 
          onClick={() => deleteTaskAction(task.id)}
          className="text-sm text-red-500 hover:text-red-700 font-medium px-2 py-1 rounded hover:bg-red-50 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}