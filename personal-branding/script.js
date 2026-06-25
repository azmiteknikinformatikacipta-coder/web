// DARK MODE

const darkBtn =
document.getElementById("darkModeBtn");

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

});

// CONTACT FORM

const form =
document.getElementById("contactForm");

form.addEventListener("submit",function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let message =
document.getElementById("message").value;

let result =
document.getElementById("result");

if(
name==="" ||
email==="" ||
message===""
){

result.innerHTML =
"Semua field wajib diisi!";

result.style.color="red";

}else{

result.innerHTML =
"Pesan berhasil dikirim!";

result.style.color="green";

form.reset();

}

});

// FAQ ACCORDION

const acc =
document.querySelectorAll(".accordion");

acc.forEach(item=>{

item.addEventListener("click",()=>{

item.classList.toggle("active");

let panel =
item.nextElementSibling;

if(panel.style.display==="block"){

panel.style.display="none";

}else{

panel.style.display="block";

}

});

});

// BACK TO TOP

let topBtn =
document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop > 300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});