import TaskManager from "../app/components/TaskManager";

export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <h1>Next.js Task Manager</h1>
      <TaskManager />
    </main>
  );
}