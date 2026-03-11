"use server"
import { revalidatePath } from "next/cache";
import { TaskService } from "@/services/task.service";
import { TaskStatus } from "@prisma/client";

export async function createTaskAction(formData: FormData) {
  const title = formData.get("title") as string;
  const userId = "69b07a591486dd25450dcdaf"; // ในงานจริงจะดึงจาก Session

  await TaskService.createTask({ title, userId });
  
  // 🔥 หัวใจของ Next.js: สั่งให้ Refresh ข้อมูลในหน้าจอทันทีโดยไม่ต้อง F5
  revalidatePath("/tasks"); 
}

export async function updateTaskStatusAction(id: string, status: TaskStatus) {
  await TaskService.updateStatus(id, status);
  revalidatePath("/tasks");
}

export async function deleteTaskAction(id: string) {
  await TaskService.deleteTask(id);
  revalidatePath("/tasks"); 
}