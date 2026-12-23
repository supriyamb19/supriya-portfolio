
// Welcome message
console.log("Welcome to Supriya's Portfolio!");

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Home button interaction
const projectButton = document.querySelector('.btn');

if (projectButton) {
    projectButton.addEventListener('click', function() {
        console.log("Viewing Supriya's Projects");
    });
}

// Reveal sections when scrolling
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    section.classList.add('hidden');
    observer.observe(section);
});

console.log("Portfolio website loaded successfully!");
