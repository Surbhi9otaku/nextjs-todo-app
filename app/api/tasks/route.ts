import { NextResponse } from "next/server";
// import { getTasks, addTask, deleteTask, toggleTask } from "../data/tasks";
import { getTasks, addTask, deleteTask, toggleTask } from "../../../app/data/tasks";

export async function GET() {
  return NextResponse.json(getTasks());
}

export async function POST(req: Request) {
  const { title } = await req.json();
  return NextResponse.json(addTask(title));
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  deleteTask(id);
  return NextResponse.json({ message: "Deleted" });
}

export async function PATCH(req: Request) {
  const { id } = await req.json();
  toggleTask(id);
  return NextResponse.json({ message: "Updated" });
}