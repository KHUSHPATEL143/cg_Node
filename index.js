const express = require("express");

const app = express();
app.use(express.json());


const port = 3000;

const users = [
  { id: 1, name: "Arjun", role: "student" },
  { id: 2, name: "Priyesha", role: "mentor" }
];

// Fetch All Users
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

// Fetch User by ID
app.get("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

// POST

app.post("/user", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    role: req.body.role
  };

  users.push(newUser);

// =========================================================
// RESPONSE IS NEEDED OR ELSE REQUEST WILL NOT BE COMPLETED

  // res.status(201).json({
  //   message: "User created",
  //   user: newUser
  // });

  //      OR

  res.send("user added");
});

// POST (multiple users)
app.use(express.json());

app.post("/users", (req, res) => {

  console.log(req.body );
  console.log(typeof(req.body[0]) );

  for (let i = 0; i < req.body.length; i++) {
      const newUsers = {
    id: req.body[0].id,
    name: req.body[0].name,
    role: req.body[0].role}
    users.push(newUsers);
  } 

  res.send("users added");
});

// PUT
app.put("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const index = users.findIndex(u => u.id === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = {
    id: userId,
    name: req.body.name,
    role: req.body.role,
    age: req.body.age
  };

  res.status(200).json({
    message: "User replaced",
    user: users[index]
  });
});


// PATCH – Update Part of a User
app.patch("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.role) user.role = req.body.role;

  res.status(200).json({
    message: "User updated",
    user
  });
});

app.listen(port, () => {
  console.log("Server started on port ",port);
});
