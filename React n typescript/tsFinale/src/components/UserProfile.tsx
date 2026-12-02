import type {User,Category} from "../types"

interface UserCardProps{
    user:User;
    categories:Category[];
}


const UserProfile = ({user,categories}:UserCardProps) => {
  return (
    <div>
         <h2>{user.name}</h2>
      <p>{user.email}</p>

      {categories.map((category) => (
        <p key={category.id}>{category.name}</p>
      ))}
    </div>
  )
}

export default UserProfile