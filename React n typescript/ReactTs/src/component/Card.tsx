interface User {
  name: string;
  age: number;
  course: string;
  isActive: boolean;
  email?:string;
}
const Card = ({name,age,course,isActive,email}:User) => {
  return (
    <div>
      <h1>User profile</h1>
      <h2>{name}</h2>
      <p> {age}</p>
      <p>{course}</p>
      <p>{isActive?"active":"inactive"}</p>
      <p>{email && <span>{email}</span> }</p>
    </div>
  )
}

export default Card