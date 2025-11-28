// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Load services
async function loadServices() {
    try {
        const response = await fetch('/services');
        const services = await response.json();
        
        const servicesGrid = document.getElementById('services-grid');
        const serviceSelect = document.getElementById('service');
        
        servicesGrid.innerHTML = '';
        serviceSelect.innerHTML = '<option value="">Choose a service</option>';
        
        services.forEach(service => {
            // Create service card
            const serviceCard = document.createElement('div');
            serviceCard.className = 'service-card';
            serviceCard.innerHTML = `
                <h3>${service.name}</h3>
                <div class="service-price">₹${service.price}</div>
                <div class="service-duration">${service.duration}</div>
            `;
            servicesGrid.appendChild(serviceCard);
            
            // Add to select dropdown
            const option = document.createElement('option');
            option.value = service.id;
            option.textContent = `${service.name} - ₹${service.price}`;
            serviceSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

// Handle booking form submission
document.getElementById('booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bookingData = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        service: formData.get('service'),
        date: formData.get('date'),
        time: formData.get('time')
    };
    
    try {
        const response = await fetch('/book', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookingData)
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            showSuccessMessage(result.message);
            e.target.reset();
        }
    } catch (error) {
        console.error('Error booking appointment:', error);
        showSuccessMessage('Error booking appointment. Please try again.');
    }
});

// Show success message
function showSuccessMessage(message) {
    let successDiv = document.querySelector('.success-message');
    if (!successDiv) {
        successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        document.querySelector('.booking-form').prepend(successDiv);
    }
    
    successDiv.textContent = message;
    successDiv.classList.add('show');
    
    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 5000);
}

// Popular Times Data and Visualization
function createPopularTimesChart() {
    const popularTimes = [
        { time: '9 AM', busy: 30 },
        { time: '11 AM', busy: 50 },
        { time: '1 PM', busy: 70 },
        { time: '3 PM', busy: 85 },
        { time: '5 PM', busy: 95 },
        { time: '7 PM', busy: 60 }
    ];
    
    const chartContainer = document.getElementById('times-chart');
    chartContainer.innerHTML = '';
    
    popularTimes.forEach(data => {
        const bar = document.createElement('div');
        bar.className = 'time-bar';
        bar.style.height = `${data.busy}%`;
        
        const label = document.createElement('div');
        label.className = 'time-label';
        label.textContent = data.time;
        
        const value = document.createElement('div');
        value.className = 'time-value';
        value.textContent = `${data.busy}%`;
        
        bar.appendChild(value);
        bar.appendChild(label);
        chartContainer.appendChild(bar);
    });
}

// Set minimum date to today
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Load services on page load
    loadServices();
    
    // Create popular times chart
    createPopularTimesChart();
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .contact-item, .feature');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});