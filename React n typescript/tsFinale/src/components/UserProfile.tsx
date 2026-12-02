import type { User, Category } from "../types";

interface UserCardProps {
  user: User;
  categories: Category[];
}

const UserProfile = ({ user, categories }: UserCardProps) => {
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>

      {categories.map((category) => {
        return <p key={category.id}>{category.name}</p>;
      })}
    </div>
  );
};

export default UserProfile;
