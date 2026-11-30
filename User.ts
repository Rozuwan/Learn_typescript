interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

const users: User[] = [
  {
    id: "usr_101",
    username: "aarav_shrestha",
    email: "aarav.shrestha@example.com",
    firstName: "Aarav",
    lastName: "Shrestha",
  },
  {
    id: "usr_102",
    username: "priya_gurung",
    email: "priya.gurung@example.com",
    firstName: "Priya",
    lastName: "Gurung",
  },
  {
    id: "usr_103",
    username: "maya_chen",
    email: "maya.chen@example.com",
    firstName: "Maya",
    lastName: "Chen",
  },
  {
    id: "usr_104",
    username: "rohan_thapa",
    email: "rohan.thapa@example.com",
    firstName: "Rohan",
    lastName: "Thapa",
  },
  {
    id: "usr_105",
    username: "sam_miller",
    email: "sam.miller@example.com",
    firstName: "Sam",
    lastName: "Miller",
  },
];

// display users with map
users.map((user) => {
  console.log(user.username);
});

// displayinjg user based on their id
const displayUser = users.find((user) => {
 return user.id === "usr_101";
});
console.log(displayUser?`${displayUser?.firstName} ${displayUser?.lastName}`:"user not found");

