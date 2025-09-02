// Smooth Scroll

document.querySelectorAll('.nav-links a').forEach(anchor => {

  anchor.addEventListener('click', function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({

      behavior: 'smooth'

    });

  });

});

// Dark/Light Theme Toggle

const toggleBtn = document.querySelector('.theme-toggle');

toggleBtn.addEventListener('click', () => {

  document.body.classList.toggle('dark');

  toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';

});