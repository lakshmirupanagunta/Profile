// Timeline data - Lakshmi's life journey
const timelineData = [
    {
        year: "Early Years",
        title: "The Beginning of a Journey",
        description: "Started with no money or experience, but with determination and a passion for learning. Every challenge was an opportunity to grow stronger."
    },
    {
        year: "2002",
        title: "First Professional Steps",
        description: "Started working at Abbott and never looked back. This marked the beginning of a remarkable career journey filled with continuous learning and growth."
    },
    {
        year: "2005-2010",
        title: "Building Technical Foundations",
        description: "Mastered Java, JavaScript, Oracle, and SQL Server. Each technology became a stepping stone in the journey from novice to expert."
    },
    {
        year: "2015",
        title: "Expanding Horizons",
        description: "Added Python to the skill set and pursued advanced certifications. The continuous learning mindset opened doors to new opportunities."
    },
    {
        year: "2020",
        title: "Leadership Emergence",
        description: "Became a Certified AI Professional and AWS Solutions Architect. Leadership skills began to shine through, showing progress even in the most difficult situations."
    },
    {
        year: "2023",
        title: "Leading with Confidence",
        description: "Now leading 50+ engineers as a bold, confident leader. From zero experience to managing a large team - a testament to perseverance and continuous growth."
    },
    {
        year: "Present",
        title: "Living with Joy",
        description: "Continuing to embrace challenges with happiness and confidence. A journey that proves that with determination, continuous learning, and a positive attitude, any goal is achievable."
    }
];

// Function to create timeline items
function createTimelineItem(item, index) {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    timelineItem.style.animationDelay = `${index * 0.2}s`;

    timelineItem.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-content">
            <div class="timeline-year">${item.year}</div>
            <div class="timeline-title">${item.title}</div>
            <div class="timeline-description">${item.description}</div>
        </div>
    `;

    return timelineItem;
}

// Function to populate timeline
function populateTimeline() {
    const timelineContainer = document.querySelector('.timeline-container');

    timelineData.forEach((item, index) => {
        const timelineItem = createTimelineItem(item, index);
        timelineContainer.appendChild(timelineItem);
    });
}

// Intersection Observer for scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });

    // Observe other sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 70; // Account for fixed navbar
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar background change on scroll
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Typing effect for hero subtitle (optional enhancement)
function setupTypingEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    const text = subtitle.textContent;
    subtitle.textContent = '';

    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, 100);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    populateTimeline();
    setupScrollAnimations();
    setupSmoothScrolling();
    setupNavbarScroll();
    // setupTypingEffect(); // Uncomment if you want the typing effect
});

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', () => {
    // Skill tags hover effect
    document.querySelectorAll('.skill-tag').forEach(tag => {
        tag.addEventListener('mouseenter', () => {
            tag.style.transform = 'scale(1.1)';
            tag.style.transition = 'transform 0.3s ease';
        });

        tag.addEventListener('mouseleave', () => {
            tag.style.transform = 'scale(1)';
        });
    });

    // Social links hover effect (additional enhancement)
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-3px) rotate(5deg)';
        });

        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0) rotate(0deg)';
        });
    });
});