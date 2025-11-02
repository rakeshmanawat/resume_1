document.addEventListener('DOMContentLoaded', () => {
    // A simple function to add a "loaded" class to the body after a short delay.
    // This can be used in CSS to animate elements into view (e.g., subtle fade-in).
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    // Optional: Add a simple hover effect to sections for interactivity (using JS)
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.addEventListener('mouseenter', () => {
            section.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
            section.style.transition = 'box-shadow 0.3s ease';
        });
        section.addEventListener('mouseleave', () => {
            section.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
        });
    });
});