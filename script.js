// Smooth-reveal on scroll
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); }})
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Contact form handler (mailto fallback).
// NOTE: Replace 'vrshah@example.com' with your real email in this file OR set a backend endpoint.
document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const to = 'vrshah@gmail.com'; // TODO: <-- replace with your email
  const subject = encodeURIComponent('Nexora Partners: New Inquiry from ' + name);
  const body = encodeURIComponent(`Name: ${name}\nEmmaail: ${email}\n\n${message}`);
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
});