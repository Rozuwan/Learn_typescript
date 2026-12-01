import type { Task } from "../types";

interface TaskCardProps {
  task: Task;
}
const taskCard = ({ task }: TaskCardProps) => {
  return (
    <div>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p>{task.priority}</p>
      <p>{task.completed ? "completed" : "pending"}</p>
    </div>
  );
};

export default taskCard;
