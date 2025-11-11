// script.js - AeroSense Website

// This script adds simple interactivity and functionality to the AeroSense site.
// You can later expand this file for animations, login validation, or dynamic effects.

// 1️⃣ Example: Highlight current page in navigation bar
document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('nav a');
  const currentLocation = location.href;

  navLinks.forEach(link => {
    if (link.href === currentLocation) {
      link.style.color = '#00d4ff';
      link.style.fontWeight = '600';
    }
  });
});

// 2️⃣ Example: Login form validation (basic demo)
const loginForm = document.querySelector('form');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault(); // prevent default form submit
    const id = document.querySelector('input[type="text"]').value.trim();
    const pass = document.querySelector('input[type="password"]').value.trim();

    if (id === '' || pass === '') {
      alert('Please fill in all fields!');
    } else {
      alert('Login Successful! (Demo)');
      // Later, connect this to Firebase or your backend
    }
  });
}

// 3️⃣ Example: Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// 4️⃣ Example: Social icon hover animation
const socialIcons = document.querySelectorAll('.social-icons img');
socialIcons.forEach(icon => {
  icon.addEventListener('mouseover', () => {
    icon.style.transform = 'scale(1.2)';
    icon.style.transition = '0.3s';
  });
  icon.addEventListener('mouseout', () => {
    icon.style.transform = 'scale(1)';
  });
});