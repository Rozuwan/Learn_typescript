import type { Task } from "./types";
import TaskCard from "./components/TaskCard";

const App = () => {
  const task: Task = {
    id: 1,
    title: "Learn React",
    description: "Practice React with TypeScript",
    priority: "high",
    completed: false,
  };
  return (
    <div>
      <TaskCard task={task}/>
    </div>
  );
};

export default App;
