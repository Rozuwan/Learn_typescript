
interface User {
name: string;
  age: number;
}
const Card = ({name,age}:User) => {

  return (
    <div>
      <h1>{name}</h1>
      <p>{age}</p>
    </div>
  )
}

export default Card