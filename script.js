// Footer year

document.getElementById('year').textContent = new Date().getFullYear();

// Contact form validation

document.getElementById('contactForm').addEventListener('submit', (e)=>{

  e.preventDefault();

  let name=document.getElementById('name').value.trim();

  let email=document.getElementById('email').value.trim();

  let msg=document.getElementById('message').value.trim();

  if(!name || !email || !msg){

    document.getElementById('formMsg').textContent="⚠️ Please fill all fields.";

    return;

  }

  // Email validation

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){

    document.getElementById('formMsg').textContent="⚠️ Invalid email format.";

    return;

  }

  document.getElementById('formMsg').textContent="✅ Thank you! (Demo form — not connected)";

  e.target.reset();

});

// Highlight active section in nav

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

  let current="";

  sections.forEach(sec=>{

    if(scrollY >= sec.offsetTop-100){current=sec.getAttribute("id");}

  });

  navLinks.forEach(a=>{

    a.classList.remove("active");

    if(a.getAttribute("href")==="#"+current){a.classList.add("active");}

  });

});