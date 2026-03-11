// src/app/tasks/page.tsx
import { TaskService } from "@/services/task.service";
import TaskCard from "@/components/tasks/TaskCard";
import TaskForm from "@/components/tasks/TaskForm";

// ต้องมี export default และชื่อ TasksPage ต้องตัวใหญ่ครับ
export default async function TasksPage() {
  // ดึงข้อมูลทั้งหมดจาก MongoDB มาโชว์
  const tasks = await TaskService.getAllTasks();

  return (
    <main className="max-w-4xl mx-auto p-10">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800">
        Task Management Dashboard
      </h1>

      {/* ส่วนฟอร์มสำหรับเพิ่มงาน (ที่เราจะใส่ ID 69b07a59... ลงไปใน Action) */}
      <section className="mb-12">
        <TaskForm />
      </section>

      {/* ส่วนแสดงรายการงาน */}
      <section className="grid gap-6">
        <h2 className="text-xl font-semibold text-gray-600">Your Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-gray-400 italic">No tasks found. Let's create one!</p>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))
        )}
      </section>
    </main>
  );
}