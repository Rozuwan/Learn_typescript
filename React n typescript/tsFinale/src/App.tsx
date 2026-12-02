import type { Task, User, Category } from "./types";
import TaskCard from "./components/TaskCard";
import UserProfile from "./components/UserProfile";

const App = () => {
  const task: Task = {
    id: 1,
    title: "Learn React",
    description: "Practice React with TypeScript",
    priority: "high",
    completed: false,
  };

  const users: User[] = [
    {
      id: 1,
      name: "Aarav Sharma",
      email: "aarav.sharma@example.com",
      role: "admin",
    },
    {
      id: 2,
      name: "Priya Adhikari",
      email: "priya.adhikari@example.com",
      role: "user",
    },
    {
      id: 3,
      name: "Rohan Thapa",
      email: "rohan.thapa@example.com",
      role: "user",
    },
    {
      id: 4,
      name: "Sita Gurung",
      email: "sita.gurung@example.com",
      role: "admin",
    },
    {
      id: 5,
      name: "Kiran Rai",
      email: "kiran.rai@example.com",
      role: "user",
    },
  ];

  const categories: Category[] = [
    { id: 1, name: "Work" },
    { id: 2, name: "Personal" },
  ];

  return (
    <div>
      <TaskCard task={task} />
      {users.map((user) => (
        <UserProfile key={user.id} user={user} categories={categories} />
      ))}
    </div>
  );
};

export default App;
