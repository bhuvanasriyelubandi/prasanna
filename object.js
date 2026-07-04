let user ={
    name : "John Doe",
    age : 30,
    skills : ["JavaScript", "Python", "Java"],
}
function showUser(user)
{
    console.log("Name: " + user.name);
    console.log("Age: " + user.age);
    console.log("Skills: " + user.skills.join(", "));
}
showUser(user);
