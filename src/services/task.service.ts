import { prisma } from "../app/lib/db";
import { TaskStatus } from "@prisma/client";

export class TaskService {
  // ดึงงานทั้งหมดพร้อมข้อมูล User (Relational Query)
  static async getAllTasks() {
    return await prisma.task.findMany({
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });
  }

  // สร้างงานใหม่พร้อม Error Handling
  static async createTask(data: { title: string; userId: string; status?: TaskStatus }) {
    try {
      return await prisma.task.create({ data });
    } catch (error) {
      throw new Error("Failed to create task");
    }
  }

  // อัปเดตสถานะ (โชว์การใช้ Enum)
  static async updateStatus(id: string, status: TaskStatus) {
    return await prisma.task.update({
      where: { id },
      data: { status },
    });
  }

  static async deleteTask(id: string) {
    return await prisma.task.delete({
      where: { id },
    });
  }
}