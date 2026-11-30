type UserRole = "admin" | "viewer" | "editor";
interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

const users: User[] = [
  {
    id: "usr_101",
    username: "aarav_shrestha",
    email: "aarav.shrestha@example.com",
    firstName: "Aarav",
    lastName: "Shrestha",
    role: "admin",
  },
  {
    id: "usr_102",
    username: "priya_gurung",
    email: "priya.gurung@example.com",
    firstName: "Priya",
    lastName: "Gurung",
    role: "viewer",
  },
  {
    id: "usr_103",
    username: "maya_chen",
    email: "maya.chen@example.com",
    firstName: "Maya",
    lastName: "Chen",
    role: "viewer",
  },
  {
    id: "usr_104",
    username: "rohan_thapa",
    email: "rohan.thapa@example.com",
    firstName: "Rohan",
    lastName: "Thapa",
    role: "viewer",
  },
  {
    id: "usr_105",
    username: "sam_miller",
    email: "sam.miller@example.com",
    firstName: "Sam",
    lastName: "Miller",
    role: "editor",
  },
];

// display users with map
users.map((user) => {
  console.log(user.username);
});

// displaying user based on their id
const displayUser = users.find((user) => {
  return user.id === "usr_101";
});
console.log(
  displayUser
    ? `${displayUser?.firstName} ${displayUser?.lastName}`
    : "user not found",
);

const displayRole = (user: User) => {
    if (user.role=="admin") {
        return "Full Acccess"
    } else if(user.role=="editor") {
        return "Editorial access"
    }else{
        return " view only access"
    }
};

users.forEach((user)=>{
    console.log(user.username,displayRole(user));
    
})