// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Lazy Loading Observer
const images = document.querySelectorAll('img[loading="lazy"]');
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.src = entry.target.dataset.src || entry.target.src;
            observer.unobserve(entry.target);
        }
    });
});
images.forEach(img => observer.observe(img));

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Chart.js Interactive Confusion Matrix (Sample data: [[50, 10], [15, 75]])
const ctx = document.getElementById('confusionChart')?.getContext('2d');
if (ctx) {
    const data = {
        labels: ['Not Approved', 'Approved'],
        datasets: [{
            label: 'Predicted Not Approved',
            data: [50, 15],
            backgroundColor: 'rgba(13, 110, 253, 0.6)'
        }, {
            label: 'Predicted Approved',
            data: [10, 75],
            backgroundColor: 'rgba(111, 66, 193, 0.6)'
        }]
    };

    new Chart(ctx, {
        type: 'bar',
        data: data,
        options: {
            animation: {
                duration: 1000,
                easing: 'easeInOutQuad'
            },
            scales: {
                x: {
                    stacked: true,
                    title: { display: true, text: 'Actual', color: '#e0e0e0' },
                    grid: { borderColor: '#333333' }
                },
                y: {
                    stacked: true,
                    title: { display: true, text: 'Count', color: '#e0e0e0' },
                    grid: { borderColor: '#333333' }
                }
            },
            plugins: {
                legend: { labels: { color: '#e0e0e0' } }
            }
        }
    });
}