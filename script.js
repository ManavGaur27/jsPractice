const divid = document.getElementById("divid");

divid.innerHTML = "<h1>hello world</h1>";

// doc


const getcl = document.getElementById("getcl")

// getcl.innerHTML ="<h2> this my heading"

const h1tag = document.createElement("h1")
h1tag.textContent = "new created"

divid.appendChild(h1tag)

h1tag.style.color = "blue";

divid.style.color = "red";


// const seccl = document.getElementsById("seccl");
// seccl.innerHTML = "<h2>this is my heading </h2>"
// const username = "abhishek01dev";
// fetch(`https://api.github.com/users/${username}`)
//   .then(response => {
//     if (!response.ok) throw new Error('Network response was not ok');
//     return response.json(); // Parses body as JSON
//   })
//   .then(data => console.log(data))
//   .catch(error => console.error('Fetch error:', error));

  

  // var a = document.querySelector("h4")
// console.log(a)

var a = document.querySelector("h4")
a.innerHTML = "Changed HTML"

document.querySelector("h1").innerHTML = ("yes")

a.style.color = "pink"
a.style.backgroundColor = "black"

a.addEventListener("click", function(){
  a.innerHTML = "i'm trying to change my self"
  a.style.color = "yellow"
  a.style.backgroundColor = "black"

  console.log("hey")
})

