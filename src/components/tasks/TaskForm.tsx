"use client"
import { createTaskAction } from "@/actions/task.actions";
import { useRef } from "react";

export default function TaskForm() {
  const formRef = useRef<HTMLFormElement>(null);

  async function clientAction(formData: FormData) {
    // 1. เรียก Server Action
    await createTaskAction(formData);
    // 2. ล้างค่าในฟอร์มหลังส่งเสร็จ (UX ที่ดี)
    formRef.current?.reset();
  }

  return (
    <form 
      ref={formRef} 
      action={clientAction} 
      className="flex flex-col gap-4 p-6 bg-slate-50 rounded-xl border border-slate-200"
    >
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-700">Task Title</label>
        <input
          name="title"
          required
          placeholder="What needs to be done?"
          className="p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
      </div>
      
      <button 
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors shadow-sm"
      >
        Add New Task
      </button>
    </form>
  );
}