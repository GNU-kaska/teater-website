// ===========================
// DOM LOADED EVENT
// ===========================
document.addEventListener('DOMContentLoaded', function() {
  
  // ===========================
  // WELCOME SCREEN
  // ===========================
  const welcomeScreen = document.getElementById('welcome-screen');
  if (welcomeScreen) {
    setTimeout(() => {
      welcomeScreen.style.opacity = '0';
      welcomeScreen.style.transition = 'opacity 1s ease';
      setTimeout(() => {
        welcomeScreen.style.display = 'none';
      }, 1000);
    }, 2000);
  }

  // ===========================
  // NAVBAR SCROLL EFFECT
  // ===========================
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ===========================
  // SCROLL ANIMATIONS
  // ===========================
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  
  fadeElements.forEach(el => observer.observe(el));

  // ===========================
  // SMOOTH SCROLL FUNCTIONS
  // ===========================
  function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }

  // Attach scrollToSection to window object for button click
  window.scrollToSection = scrollToSection;

  // Navbar links smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href !== '#' && href !== '#home') {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Home link scroll to top
  const homeLinks = document.querySelectorAll('a[href="#home"]');
  homeLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  });

  // ===========================
  // ACTIVITIES SLIDER AUTO SCROLL
  // ===========================
  const slider = document.querySelector('.activities-slider');
  if (slider) {
    let scrollPosition = 0;
    let autoScrollInterval;
    let isUserScrolling = false;
    let scrollTimeout;
    
    function autoScroll() {
      if (!isUserScrolling) {
        scrollPosition += 350;
        
        // Check if we've reached the end
        if (scrollPosition >= slider.scrollWidth - slider.clientWidth) {
          scrollPosition = 0;
        }
        
        slider.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
      }
    }
    
    // Detect user interaction
    slider.addEventListener('mousedown', () => {
      isUserScrolling = true;
    });
    
    slider.addEventListener('touchstart', () => {
      isUserScrolling = true;
    });
    
    // Reset user scrolling flag after inactivity
    slider.addEventListener('scroll', () => {
      isUserScrolling = true;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isUserScrolling = false;
      }, 2000); // Reset after 2 seconds of no scrolling
    });
    
    // Start auto-scroll
    autoScrollInterval = setInterval(autoScroll, 5000);
    
    // Pause on hover
    slider.addEventListener('mouseenter', () => {
      clearInterval(autoScrollInterval);
    });
    
    slider.addEventListener('mouseleave', () => {
      clearInterval(autoScrollInterval);
      autoScrollInterval = setInterval(autoScroll, 5000);
    });
  }

  // ===========================
  // GALLERY HOVER EFFECTS
  // ===========================
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      const img = this.querySelector('img');
      if (img) {
        img.style.transform = 'scale(1.1)';
      }
    });
    
    item.addEventListener('mouseleave', function() {
      const img = this.querySelector('img');
      if (img) {
        img.style.transform = 'scale(1)';
      }
    });
  });

  // ===========================
  // TESTIMONIAL ROTATION
  // ===========================
  const testimonials = [
    {
      text: "Teater Mekar telah mengubah hidup saya. Dari pemalu menjadi percaya diri tampil di depan ratusan penonton. Pengalaman yang tak ternilai!",
      author: "Anggota Teater Mekar 2025"
    },
    {
      text: "Sangat menginspirasi! Penampilan mereka di HUT sekolah membuat semua orang terharu dan bangga.",
      author: "Guru Pembimbing"
    },
    {
      text: "Melalui teater, saya belajar teamwork, disiplin, dan bagaimana menyampaikan pesan dengan cara yang kreatif.",
      author: "Ketua Teater Mekar 2024"
    }
  ];
  
  const testimonialElement = document.querySelector('.testimonial');
  if (testimonialElement) {
    let currentTestimonial = 0;
    
    function rotateTestimonial() {
      const testimonialText = testimonialElement.querySelector('.testimonial-text');
      const testimonialAuthor = testimonialElement.querySelector('.testimonial-author');
      
      if (testimonialText && testimonialAuthor) {
        // Fade out
        testimonialElement.style.opacity = '0';
        
        setTimeout(() => {
          // Change content
          currentTestimonial = (currentTestimonial + 1) % testimonials.length;
          testimonialText.textContent = testimonials[currentTestimonial].text;
          testimonialAuthor.textContent = `- ${testimonials[currentTestimonial].author}`;
          
          // Fade in
          testimonialElement.style.opacity = '1';
        }, 500);
      }
    }
    
    // Rotate every 8 seconds
    setInterval(rotateTestimonial, 8000);
  }

  // ===========================
  // ACTIVE NAV LINK HIGHLIGHT
  // ===========================
  function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', highlightActiveLink);
  
  // ===========================
  // MOBILE MENU TOGGLE
  // ===========================
  function createMobileMenu() {
    if (window.innerWidth <= 768) {
      const navLinks = document.querySelector('.nav-links');
      if (navLinks && !document.querySelector('.menu-toggle')) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        
        const navbar = document.querySelector('.navbar');
        if (navbar) {
          navbar.insertBefore(menuToggle, navLinks);
          
          menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('show');
            this.innerHTML = navLinks.classList.contains('show') 
              ? '<i class="fas fa-times"></i>' 
              : '<i class="fas fa-bars"></i>';
          });
          
          // Close menu when clicking outside
          document.addEventListener('click', function(e) {
            if (!navbar.contains(e.target) && navLinks.classList.contains('show')) {
              navLinks.classList.remove('show');
              menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
          });
        }
      }
    }
  }
  
  // Initial mobile menu setup
  createMobileMenu();
  
  // Update on resize
  window.addEventListener('resize', createMobileMenu);

  // ===========================
  // BACK TO TOP BUTTON
  // ===========================
  function createBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 50px;
      height: 50px;
      background: var(--gold);
      color: var(--dark);
      border: none;
      border-radius: 50%;
      cursor: pointer;
      z-index: 100;
      display: none;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      transition: all 0.3s ease;
    `;
    
    document.body.appendChild(backToTopBtn);
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.style.display = 'flex';
      } else {
        backToTopBtn.style.display = 'none';
      }
    });
    
    // Add hover effect with JavaScript
    backToTopBtn.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px)';
      this.style.boxShadow = '0 8px 20px rgba(255, 215, 0, 0.4)';
    });
    
    backToTopBtn.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    });
  }
  
  createBackToTopButton();

});

// ===========================
// ADD CSS FOR MOBILE MENU
// ===========================
const mobileMenuCSS = `
  @media (max-width: 768px) {
    .menu-toggle {
      background: var(--gold);
      color: var(--dark);
      border: none;
      width: 40px;
      height: 40px;
      border-radius: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 1.2rem;
    }
    
    .nav-links {
      position: fixed;
      top: 70px;
      left: 0;
      width: 100%;
      background: rgba(26, 35, 126, 0.98);
      backdrop-filter: blur(10px);
      flex-direction: column;
      padding: 1rem;
      gap: 0;
      display: none;
      box-shadow: 0 5px 20px rgba(0,0,0,0.2);
      z-index: 999;
    }
    
    .nav-links.show {
      display: flex;
    }
    
    .nav-links a {
      margin: 0;
      padding: 1rem;
      width: 100%;
      text-align: center;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }
    
    .nav-links a:last-child {
      border-bottom: none;
    }
    
    .nav-links a.cta-button {
      margin: 1rem 0 0 0;
      border-radius: 8px;
    }
  }
  
  .nav-links a.active {
    color: var(--gold);
  }
  
  .nav-links a.active::after {
    width: 100%;
  }
`;

// Inject mobile menu CSS
const styleElement = document.createElement('style');
styleElement.textContent = mobileMenuCSS;
document.head.appendChild(styleElement);