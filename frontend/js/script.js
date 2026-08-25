/* ============================= */
/* Animated Background Particles */
/* ============================= */

function createParticles(){

for(let i=0;i<25;i++){

let particle=document.createElement("div");

particle.style.position="fixed";
particle.style.width="8px";
particle.style.height="8px";
particle.style.borderRadius="50%";
particle.style.background="rgba(0,255,200,0.7)";

particle.style.left=Math.random()*100+"vw";
particle.style.top=Math.random()*100+"vh";

particle.style.animation="float 6s linear infinite";

document.body.appendChild(particle);

}

}

createParticles();



/* ============================= */
/* User Registration */
/* ============================= */

function register(){

let user=document.getElementById("newUser").value;
let pass=document.getElementById("newPass").value;

if(user=="" || pass==""){

alert("Please enter username and password");
return;

}

localStorage.setItem("username",user);
localStorage.setItem("password",pass);

alert("Registration Successful!");

window.location="login.html";

}



/* ============================= */
/* Login System */
/* ============================= */

function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

let savedUser=localStorage.getItem("username");
let savedPass=localStorage.getItem("password");

if(user===savedUser && pass===savedPass){

localStorage.setItem("loggedUser",user);

alert("Login Successful");

window.location="dashboard.html";

}

else{

alert("Invalid Username or Password");

}

}



/* ============================= */
/* Show Username */
/* ============================= */

function showUser(){

let user=localStorage.getItem("loggedUser");

let element=document.getElementById("displayUser");

if(element){

element.innerText=user;

}

}

showUser();



/* ============================= */
/* Parking Slot Click */
/* ============================= */

function selectSlot(slot){

let status=localStorage.getItem("slot_"+slot);

if(status==="booked"){

alert("❌ Slot "+slot+" already booked");

return;

}

localStorage.setItem("selectedSlot",slot);

alert("✅ Slot "+slot+" is available");

window.location="booking.html";

}



/* ============================= */
/* Confirm Booking */
/* ============================= */

function confirmBooking(){

let slot=localStorage.getItem("selectedSlot");

let vehicle=document.getElementById("vehicle").value;

if(vehicle===""){

alert("Enter vehicle number");

return;

}

localStorage.setItem("slot_"+slot,"booked");

localStorage.setItem("vehicle_"+slot,vehicle);

/* Save History */

localStorage.setItem("history_"+slot,JSON.stringify({
vehicle:vehicle,
status:"Booked"
}));

alert("🎉 Parking booked successfully!");

}



/* ============================= */
/* Load Parking Slots */
/* ============================= */

function loadSlots(){

for(let i=1;i<=8;i++){

let slot="A"+i;

let element=document.getElementById(slot);

if(!element) continue;

let status=localStorage.getItem("slot_"+slot);

if(status==="booked"){

element.classList.remove("available");
element.classList.add("booked");

}

}

}

loadSlots();



/* ============================= */
/* Show Booking History */
/* ============================= */

function loadHistory(){

let table=document.getElementById("historyTable");

if(!table) return;

for(let i=1;i<=8;i++){

let slot="A"+i;

let data=localStorage.getItem("history_"+slot);

if(data){

let obj=JSON.parse(data);

let row=`

<tr>
<td onclick="alert('Slot : ${slot}')">${slot}</td>
<td onclick="alert('Vehicle : ${obj.vehicle}')">${obj.vehicle}</td>
<td onclick="alert('Status : ${obj.status}')">${obj.status}</td>
</tr>

`;

table.innerHTML+=row;

}

}

}

loadHistory();