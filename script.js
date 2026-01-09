// Project data
const projects = [
    {
        title: "Heap Allocator",
        description: "A custom memory allocator implementation in C, featuring efficient memory management with support for dynamic allocation and deallocation. Includes comprehensive testing and performance analysis.",
        tags: ["C", "Systems Programming", "Memory Management"],
        codeUrl: "",
        icon: "⚙️"
    },
    {
        title: "itinerEasy",
        description: "A collaborative group travel planning application that enables multiple users to coordinate itineraries, share preferences, and make collective decisions. Features real-time synchronization and conflict resolution.",
        tags: ["Web Development", "Collaboration", "Full-Stack"],
        demoUrl: "",
        codeUrl: "",
        icon: "✈️"
    },
    {
        title: "Movie Recommendation Chatbot",
        description: "An intelligent chatbot system that provides personalized movie recommendations through natural language interaction. Implements machine learning algorithms for preference learning and recommendation generation.",
        tags: ["NLP", "Machine Learning", "Python"],
        demoUrl: "",
        codeUrl: "",
        icon: "🎬"
    },
    {
        title: "Mechanical Clock Project",
        description: "A fully functional mechanical clock designed and fabricated entirely by hand using CAD software and 3D printing. Demonstrates mechanical engineering principles including gear design, assembly, and precision manufacturing.",
        tags: ["CAD", "3D Printing", "Mechanical Engineering"],
        demoUrl: "",
        codeUrl: "",
        icon: "🕐"
    },
    {
        title: "Microsoft AI Copilot Platform & Wearable for Female Athletes",
        description: "Developed a wearable device for female athletes focused on injury prevention and data analysis as part of Microsoft's AI Copilot platform. Combines sensor technology with machine learning and AI-powered features to provide real-time insights and predictive analytics for athletic performance and injury risk.",
        tags: ["AI", "Microsoft", "IoT", "Machine Learning", "Data Analysis", "Wearable Technology"],
        demoUrl: "",
        codeUrl: "",
        icon: "⌚"
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderProjects();
    setupNavigation();
    setupSmoothScrolling();
    setupMobileMenu();
});

// Render projects to the page
function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = projects.map(project => `
        <div class="project-card">
            <div class="project-image">
                ${project.icon}
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                ${(project.demoUrl || project.codeUrl) ? `
                <div class="project-links">
                    ${project.demoUrl ? `
                        <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                <polyline points="15 3 21 3 21 9"></polyline>
                                <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                            Live Demo
                        </a>
                    ` : ''}
                    ${project.codeUrl ? `
                        <a href="${project.codeUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                            </svg>
                            View Code
                        </a>
                    ` : ''}
                </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Setup navigation active state
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Setup smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });
}

// Setup mobile menu toggle
function setupMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
}

// Add scroll animation for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards for animation
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(card);
        });
    }, 100);
});

// Add navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
});
