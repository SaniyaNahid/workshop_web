
const express = require("express");
const app = express();

const port = process.env.PORT || 3000;

app.use(express.static("frontend"));
app.use(express.json());

// Users data
const users = [
    {
        id: 1,
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        id: 2,
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png"
    }
];

let newId = 3;

// API route
app.get("/api", (req, res) => {
    res.send("API is working!");
});

// GET all users
app.get("/api/users", (req, res) => {
    if (users.length === 0) {
        return res.status(200).json({
            message: "0 users found"
        });
    }

    return res.status(200).json(users);
});

// Find user index
function findIndex(id) {
    for (let i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            return i;
        }
    }
    return -1;
}


app.get("/api/users/randomuser",function(req,res){
    //get random value beween 0 and users.length-1
    const randomIndex=Math.floor(Math.random() * users.length);
    return res.status(200).json(users[randomIndex]);
});

// GET user by ID
app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    return res.status(200).json(users[index]);
});

// POST new user
app.post("/api/users", (req, res) => {

    if (!req.body.name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }
    if (!req.body.gender) {
        return res.status(400).json({
            message: "gender is required"
        });
    }
    if (!req.body.image) {
        return res.status(400).json({
            message: "image is required"
        });
    }

    const newUser = {
        id: newId++,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image
    };

    users.push(newUser);

    return res.status(201).json({
        message: "User Created Successfully",
        newUser
    });
});


app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index == -1){
        return res.status(404).json({
            "message":"user not found"
        });
    }
    if(req.body.name){
        users[index].name = req.body.name; 
    }
    if(req.body.gender){
        users[index].name = req.body.gender; 
    }
    if(req.body.image){
        users[index].image = req.body.image; 
    }
    return res.status(200).json({"message":"user updated successfully","Updated user":users[index]});
});

app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index == -1){
        return res.status(404).json({"message":"User not found"});
    }
    const delUser=users[index];
    users.splice(index,1);
    return res.status(200).json({"message":"User is deleted",delUser});
});


// Start server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
