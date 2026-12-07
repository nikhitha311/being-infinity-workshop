const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));

app.use(express.json())
const users =[ {
    "id" :1,
    "name":"john doe",
    "image":"john.png",
    "gender" : "male",
},
 {
    "id" :2,
    "name":"jane doe",
    "image":"jane.png",
    "gender" : "female",
},
]
var newId = 3;
app.get("/api/users",function(req,res)
{
    if(users.length == 0)
    {
        res.status(200).json({
            "message":"0 users found"
        })
    }
    res.status(200).json(users);
});

app.post("/api/users",function(req,res)
{
    if(!req.body.name)
    {
        res.status(200).json({"message":"name is required"})
    }
    if(!req.body.gender)
    {
        res.status(200).json({"message":"gender is required"})
    }
    if(!req.body.image)
    {
        res.status(200).json({"message":"image is required"})
    }
    
    
    const newuser= {
        "id": newId++,
        "name": req.body.name,
        "gender" : req.body.gender,
        "image" :req.body.image
    }
    users.push(newuser);
    return res.status(201).json({
        "message": "user is succesfully created",
        newuser
    })
});

function findIndex(id)
{
    for(var i = 0 ;i<users.length;i++)
    {
        if(users[i].id == id)
        {
            return i;
        }
    }
    return -1;
}
app.get("/api/users/randomuser",function(req,res)
{
    // var user = randomUser();
    const randomIndex = Math.floor(Math.random() * users.length);
    return res.status(200).json(users[randomIndex]);
});
app.patch("/api/users/:id",function(req,res)
{
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index == -1)
    {
       return res.status(404).json({"message" : "user not found"});
    }
    if(req.body.name)
    {
        users[index].name = req.body.name;
    }
     if(req.body.gender)
    {
        users[index].gender = req.body.gender;
    }
     if(req.body.image)
    {
        users[index].image = req.body.image;
    }
    return res.status(200).json({
        "message" : "user created succefully",
        "updated user" : users[index]
    });

});
app.delete("/api/users/:id",function(req,res)
{
    var id =Number(req.params.id);
    var index = findIndex(id);
    if(index == -1)
    {
        res.status(404).json(
            {
                "message":"not found to delete"
            }
        );
    }
    var deleteuser = users[index];
    users.splice(index,1);
    res.status(200).json({
        "message":"delete record succefully",
        "deleted user":deleteuser
    });
    
});
app.get("/api/users/:id",function(req,res)
{
    var id =Number(req.params.id);
    var index = findIndex(id);
    if(index==-1)
    {
        return res.status(404).json({"message":"user not founnd"})

    }
    return res.status(200).json(users[index]);
});

app.listen(port, function ()
{
console.log("server is running on port :http://localhost:"+port);
}
);