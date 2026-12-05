const users =[ {
    "name":"john doe",
    "image":"john.png",
    "gender" : "male",
},
 {
    "name":"jane doe",
    "image":"jane.png",
    "gender" : "female",
},
]
curid = 0;
function toggleUser()
{
    if (curid ==0) curid = 1;
    else curid = 0;
    const username = document.getElementById("user-name");
    username.innerText = users[curid].name;
    const userimage= document.getElementById("user-Image");
    userimage.src = users[curid].image;
    const usergender = document.getElementById("user-gender");
    usergender.innerText = users[curid].gender;
}

function randomUser()
{
    fetch("https://randomuser.me/api")
    .then(function(res){
    return res.json();
})
.then(function(data)
{
    const usergender = document.getElementById("user-gender");
    usergender.innerText = data.results[0].gender;
    const username = document.getElementById("user-name");
    username.innerText = data.results[0].name.first+" "+data.results[0].last;
    const userimage = document.getElementById("user-Image");
    userimage.src = data.results[0].picture.medium;
})
}