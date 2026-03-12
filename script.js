// script.js - Portfolio Interactions
document.addEventListener('DOMContentLoaded', function() {
  // Mobile nav toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // Navbar background on scroll
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav && window.scrollY > 50) {
      nav.style.background = 'rgba(26, 26, 26, 0.98)';
    } else if (nav) {
      nav.style.background = 'rgba(26, 26, 26, 0.95)';
    }
  });

  // Set active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || href === currentPage.replace('.html', '.html')) { // Handles with/without .html
      link.classList.add('active');
    }
  });
});
</xai:function_call > 

<xai:function_call name="execute_command">
<parameter name="command">start index.html
