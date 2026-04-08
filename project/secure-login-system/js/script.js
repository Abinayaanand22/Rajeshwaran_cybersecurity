
function togglePassword(id)
{
let input = document.getElementById(id);

if(input.type === "password")
{
input.type = "text";
}
else
{
input.type = "password";
}
}

function signup()
{
let user = document.getElementById("signupUser").value;
let pass = document.getElementById("signupPass").value;

if(user === "" || pass === "")
{
alert("Please fill all fields");
return;
}

localStorage.setItem("username", user);
localStorage.setItem("password", pass);

alert("Signup successful");

window.location.href="index.html";
}

function login()
{
let user = document.getElementById("loginUser").value;
let pass = document.getElementById("loginPass").value;

let storedUser = localStorage.getItem("username");
let storedPass = localStorage.getItem("password");

if(user === storedUser && pass === storedPass)
{
localStorage.setItem("loggedUser", user);
window.location.href="dashboard.html";
}
else
{
alert("Invalid login details");
}
}

function logout()
{
localStorage.removeItem("loggedUser");
window.location.href="index.html";
}

window.onload = function()
{
let user = localStorage.getItem("loggedUser");

if(user && document.getElementById("welcomeUser"))
{
document.getElementById("welcomeUser").innerText = "Hello " + user;
}
}