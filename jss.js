/**
 * Simple Initialization Script for CraftGallery
 * Creates navigation and footer directly without complex ES6 modules
 */

// Simple auth guard: require login (sessionStorage cg_auth === '1') for all pages except login.html
(function authGuard(){
    try {
        var path = window.location.pathname;
        var isAuthPage = /login\.html$/i.test(path) || /signup\.html$/i.test(path);
        if (!isAuthPage) {
            var authed = sessionStorage.getItem('cg_auth') === '1';
            if (!authed) {
                // Build redirect target to return user after successful login
                var file = path.split('/').pop() || 'index.html';
                var redirectTo = file + (window.location.search || '') + (window.location.hash || '');
                try { sessionStorage.setItem('cg_redirect', redirectTo); } catch (_) {}
                window.location.replace('login.html');
                return; // stop further script on this page
            }
        }
    } catch (e) {
        // If sessionStorage blocked, still try to send user to login
        if (!(/login\.html$/i.test(window.location.pathname) || /signup\.html$/i.test(window.location.pathname))) {
            window.location.replace('login.html');
        }
    }
})();

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    // Add fixed header class to body
    document.body.classList.add('has-fixed-header');
    
    // Initialize Navigation - Ensure it loads on all pages
    const navContainer = document.getElementById('navigation-container');
    if (navContainer) {
        // Force navbar to be visible and properly positioned
        navContainer.style.display = 'block';
        navContainer.style.width = '100%';
        navContainer.innerHTML = `
            <nav class="main-navigation">
                <div class="nav-container">
                    <a href="index.html" class="logo">
                        <i class="fas fa-palette"></i>
                        <span>CraftGallery</span>
                    </a>
                    <ul class="nav-menu">
                        <li><a href="index.html"><i class="fas fa-home"></i> Home</a></li>
                        <li><a href="artisans.html"><i class="fas fa-user-friends"></i> Artisans</a></li>
                        <li><a href="Gallery.html"><i class="fas fa-images"></i> Gallery</a></li>
                        <li><a href="tutorials.html"><i class="fas fa-book-open"></i> Tutorials</a></li>
                        <li><a href="events.html"><i class="fas fa-calendar-check"></i> Events</a></li>
                        <li class="dropdown">
                            <a href="#"><i class="fas fa-ellipsis-h"></i> More</a>
                            <ul class="dropdown-menu">
                                <li><a href="reviews.html"><i class="fas fa-star"></i> Reviews</a></li>
                                <li><a href="map.html"><i class="fas fa-map-marked-alt"></i> Map</a></li>
                                <li><a href="contact.html"><i class="fas fa-envelope"></i> Contact</a></li>
                                <li><a href="ai-chatbox.html"><i class="fas fa-robot"></i> AI Assistant</a></li>
                                <li class="dropdown-divider"></li>
                                <li><a href="#" id="logout-link" class="dropdown-logout">
                                    <i class="fas fa-sign-out-alt"></i> 
                                    <span id="logout-text">Logout</span>
                                </a></li>
                            </ul>
                        </li>

                    </ul>
                    <div class="nav-controls">
                        <button id="theme-toggle" class="theme-toggle" aria-label="Toggle dark mode">
                            <i class="fas fa-moon" id="theme-icon"></i>
                        </button>
                        <button class="menu-toggle" aria-label="Toggle menu">
                            <i class="fas fa-bars"></i>
                        </button>
                    </div>
                </div>
            </nav>
        `;
        
        // Update logout text after navigation is rendered
        updateLogoutText();
    }
    
    // Initialize Footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = `
            <footer class="main-footer">
                <div class="footer-content">
                    <div class="footer-section">
                        <div class="footer-logo">CraftGallery</div>
                        <p>Discover the Beauty and Artistry of Handmade Crafts in Malaysia</p>
                    </div>
                    <div class="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="index.html">Home</a></li>
                            <li><a href="Gallery.html">Gallery</a></li>
                            <li><a href="artisans.html">Artisans</a></li>
                            <li><a href="contact.html">Contact</a></li>
                            <li><a href="ai-chatbox.html"><i class="fas fa-robot"></i> AI Assistant</a></li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h3>Contact</h3>
                        <p>Alor Setar, Kedah, Malaysia</p>
                        <p>+60 1137575698</p>
                        <p>muhdfayyadh256@gmail.com</p>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2024 CraftGallery. All rights reserved.</p>
                </div>
            </footer>
        `;
    }
    
    // Add mobile menu functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }
    
    // Mobile dropdown functionality
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');
        const dropdownLink = dropdown.querySelector('a');
        
        if (dropdownLink && dropdownMenu) {
            dropdownLink.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
                }
            });
        }
    });

    // Update logout text with username
    function updateLogoutText() {
        const logoutText = document.getElementById('logout-text');
        if (logoutText) {
            try {
                const username = sessionStorage.getItem('cg_username');
                if (username) {
                    logoutText.textContent = `Logout ${username}`;
                } else {
                    logoutText.textContent = 'Logout';
                }
            } catch (err) {
                logoutText.textContent = 'Logout';
            }
        }
    }

    // Update logout text on page load
    updateLogoutText();

    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
    
    function updateThemeIcon(theme) {
        if (themeIcon) {
            if (theme === 'dark') {
                themeIcon.className = 'fas fa-sun';
            } else {
                themeIcon.className = 'fas fa-moon';
            }
        }
    }

    // Logout handler
    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e){
            e.preventDefault();
            try {
                sessionStorage.removeItem('cg_auth');
                sessionStorage.removeItem('cg_username'); // Clear username
                sessionStorage.setItem('cg_redirect', 'index.html');
            } catch (err) {}
            window.location.replace('login.html');
        });
    }
    
    // Add scroll effect to navigation
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('.main-navigation');
        if (nav) {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        }
    });

    // Active link functionality
    const navLinks = document.querySelectorAll('.nav-menu a');
    const currentPath = window.location.pathname.split('/').pop();

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href').split('/').pop();
        if (linkPath === currentPath) {
            link.classList.add('active');
        }

        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Gallery Page Content
    if (window.location.pathname.includes('Gallery.html') || window.location.pathname.includes('gallery.html') || document.getElementById('gallery-container')) {
        console.log('Gallery page detected');
        const galleryContainer = document.getElementById('gallery-container');
        if (galleryContainer) {
            console.log('Gallery container found, loading content...');
            const craftImages = [
                { id: 1, src: '1.jpg', title: 'Traditional Ceramic Vase', category: 'pottery', description: 'Beautiful handcrafted ceramic vase with traditional patterns' },
                { id: 2, src: '2.jpg', title: 'Minimalist Clay Pot Set', category: 'pottery', description: 'Modern clay pots in earth tones' },
                { id: 3, src: '3.jpg', title: 'Decorative Ceramic Bowl', category: 'pottery', description: 'Stunning decorative bowl with glazed finish' },
                { id: 4, src: '4.jpg', title: 'Natural Fiber Basket', category: 'weaving', description: 'Hand-woven basket made from natural fibers' },
                { id: 5, src: '5.jpg', title: 'Ikat Textile', category: 'weaving', description: 'Intricate ikat textile with traditional patterns' },
                { id: 6, src: '6.jpg', title: 'Floral Batik Fabric', category: 'batik', description: 'Hand-drawn batik fabric with floral motifs' },
                { id: 7, src: '7.jpg', title: 'Contemporary Batik Art', category: 'batik', description: 'Contemporary batik wall art with abstract design' },
                { id: 8, src: '8.jpg', title: 'Geometric Batik Runner', category: 'batik', description: 'Batik table runner with geometric patterns' },
                { id: 9, src: '9.jpg', title: 'Hand-carved Wooden Bowl', category: 'woodwork', description: 'Hand-carved wooden bowl with smooth finish' },
                { id: 10, src: '10.jpg', title: 'Traditional Dancer Sculpture', category: 'woodwork', description: 'Intricate wooden sculpture of a traditional dancer' },
                { id: 11, src: '11.jpg', title: 'Artisan Utensil Set', category: 'woodwork', description: 'Wooden kitchen utensils with decorative handles' },
                { id: 12, src: '12.jpg', title: 'Silver Filigree Necklace', category: 'jewelry', description: 'Silver filigree necklace with traditional patterns' },
                { id: 13, src: '13.jpg', title: 'Natural Stone Earrings', category: 'jewelry', description: 'Contemporary earrings with natural stone accents' },
                { id: 14, src: '14.jpg', title: 'Engraved Bangle Set', category: 'jewelry', description: 'Traditional bangle set with engraved designs' },
                { id: 15, src: '15.jpg', title: 'Wau Bulan Kite', category: 'weaving', description: 'Traditional Malaysian wau bulan kite with intricate patterns' },
                { id: 16, src: '16.jpg', title: 'Balinese Ceremonial Kite', category: 'weaving', description: 'Colorful Balinese ceremonial kite' },
                { id: 17, src: '17.jpg', title: 'Modern Art Kite', category: 'weaving', description: 'Contemporary artistic kite with abstract design' }
            ];
            
            function renderGallery(images = craftImages) {
                galleryContainer.innerHTML = images.map(item => `
                    <div class="gallery-item" data-category="${item.category}">
                        <div class="gallery-image">
                            <img src="${item.src}" alt="${item.title}" loading="lazy">
                            <div class="gallery-overlay">
                                <h3>${item.title}</h3>
                                <p>${item.description}</p>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
            
            // Initial render
            renderGallery();
            
            // Filter functionality
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const filter = this.getAttribute('data-filter');
                    
                    // Update active button
                    filterButtons.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filter images
                    if (filter === 'all') {
                        renderGallery(craftImages);
                    } else {
                        const filtered = craftImages.filter(item => item.category === filter);
                        renderGallery(filtered);
                    }
                });
            });
        }
    }
    
    // Artisans Page Content
    if (window.location.pathname.includes('artisans.html')) {
        const artisansContainer = document.getElementById('artisans-container');
        if (artisansContainer) {
            const artisans = [
                {
                    name: 'Ruwaida Baharudin',
                    specialty: 'Traditional Batik',
                    image: 'ruwaida baharudin.jpg',
                    description: 'Master batik artist with over 20 years of experience in traditional Malaysian batik techniques.',
                    location: 'Kedah, Malaysia',
                    experience: '20+ years',
                    rating: 5
                },
                {
                    name: 'Ahmad Ismail',
                    specialty: 'Pottery & Ceramics',
                    image: 'artisan_2.jpg',
                    description: 'Skilled potter specializing in traditional Malay pottery designs and modern ceramic art.',
                    location: 'Perak, Malaysia',
                    experience: '15+ years',
                    rating: 5
                },
                {
                    name: 'Fatimah Yusof',
                    specialty: 'Textile Weaving',
                    image: 'artisan_3.jpg',
                    description: 'Expert weaver creating beautiful traditional textiles using age-old techniques.',
                    location: 'Kelantan, Malaysia',
                    experience: '18+ years',
                    rating: 5
                },
                {
                    name: 'Mohammed Ali',
                    specialty: 'Wood Carving',
                    image: 'artisan_4.jpg',
                    description: 'Master wood carver specializing in traditional Malay architectural elements and decorative pieces.',
                    location: 'Terengganu, Malaysia',
                    experience: '25+ years',
                    rating: 5
                },
                {
                    name: 'Siti Aminah',
                    specialty: 'Silver Filigree',
                    image: 'artisan_5.jpg',
                    description: 'Skilled silversmith creating intricate traditional Malay jewelry and decorative items.',
                    location: 'Kuala Lumpur, Malaysia',
                    experience: '12+ years',
                    rating: 4
                },
                {
                    name: 'Hassan Rahman',
                    specialty: 'Songket Weaving',
                    image: 'artisan_6.jpg',
                    description: 'Expert songket weaver preserving the ancient art of traditional Malay brocade.',
                    location: 'Negeri Sembilan, Malaysia',
                    experience: '22+ years',
                    rating: 5
                },
                {
                    name: 'Zainab Omar',
                    specialty: 'Bamboo Craft',
                    image: 'artisan_7.jpg',
                    description: 'Master bamboo craftsman creating functional and decorative items from sustainable materials.',
                    location: 'Pahang, Malaysia',
                    experience: '16+ years',
                    rating: 5
                },
                {
                    name: 'Rashid Ibrahim',
                    specialty: 'Leather Craft',
                    image: 'artisan_8.jpg',
                    description: 'Skilled leather worker specializing in traditional Malay leather goods and accessories.',
                    location: 'Melaka, Malaysia',
                    experience: '14+ years',
                    rating: 4
                },
                {
                    name: 'Nurul Huda',
                    specialty: 'Beadwork',
                    image: 'artisan_9.jpg',
                    description: 'Expert beadworker creating intricate traditional Malay jewelry and decorative pieces.',
                    location: 'Johor, Malaysia',
                    experience: '10+ years',
                    rating: 4
                },
                {
                    name: 'Khalid Mansor',
                    specialty: 'Metalwork',
                    image: 'artisan_10.jpg',
                    description: 'Master metalworker specializing in traditional Malay metal crafts and contemporary designs.',
                    location: 'Selangor, Malaysia',
                    experience: '20+ years',
                    rating: 5
                },
                {
                    name: 'Aminah Hassan',
                    specialty: 'Embroidery',
                    image: 'artisan_11.jpg',
                    description: 'Skilled embroiderer creating beautiful traditional Malay textile art and contemporary pieces.',
                    location: 'Perlis, Malaysia',
                    experience: '13+ years',
                    rating: 4
                },
                {
                    name: 'Osman Abdullah',
                    specialty: 'Stone Carving',
                    image: 'artisan_12.jpg',
                    description: 'Expert stone carver specializing in traditional Malay architectural elements and sculptures.',
                    location: 'Penang, Malaysia',
                    experience: '28+ years',
                    rating: 5
                },
                {
                    name: 'Mariam Sulaiman',
                    specialty: 'Glass Blowing',
                    image: 'artisan_13.jpg',
                    description: 'Master glass blower creating beautiful traditional and contemporary glass art pieces.',
                    location: 'Kedah, Malaysia',
                    experience: '11+ years',
                    rating: 4
                },
                {
                    name: 'Yusuf Ahmad',
                    specialty: 'Paper Craft',
                    image: 'artisan_14.jpg',
                    description: 'Skilled paper craftsman creating traditional Malay paper art and contemporary designs.',
                    location: 'Perak, Malaysia',
                    experience: '9+ years',
                    rating: 4
                },
                {
                    name: 'Noraini Zainal',
                    specialty: 'Fiber Art',
                    image: 'artisan_15.jpg',
                    description: 'Expert fiber artist working with natural materials to create traditional and modern textile art.',
                    location: 'Kelantan, Malaysia',
                    experience: '17+ years',
                    rating: 5
                }
            ];
            
            function renderStars(rating) {
                return '★'.repeat(rating) + '☆'.repeat(5 - rating);
            }
            
            artisansContainer.innerHTML = artisans.map(artisan => `
                <div class="artisan-card">
                    <div class="artisan-image">
                        <img src="${artisan.image}" alt="${artisan.name}" loading="lazy">
                    </div>
                    <div class="artisan-info">
                        <h3>${artisan.name}</h3>
                        <p class="specialty">${artisan.specialty}</p>
                        <p class="description">${artisan.description}</p>
                        <div class="artisan-details">
                            <p><i class="fas fa-map-marker-alt"></i> ${artisan.location}</p>
                            <p><i class="fas fa-clock"></i> ${artisan.experience}</p>
                            <p class="rating"><i class="fas fa-star"></i> ${renderStars(artisan.rating)}</p>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Tutorials Page Content
    if (window.location.pathname.includes('tutorials.html') || document.getElementById('tutorials-container')) {
        console.log('Tutorials page detected');
        const tutorialsContainer = document.getElementById('tutorials-container');
        if (tutorialsContainer) {
            console.log('Tutorials container found, loading content...');
            const tutorials = [
                {
                    id: 1,
                    title: 'Clay Preparation & Selection',
                    description: 'This tutorial explores handbuilt pottery without a wheel. Learn how to prepare your clay, create beautiful textures, and form functional pieces using simple tools.',
                    thumbnail: 'video2.png',
                    videoId: '-YCGK33c0xs',
                    duration: '12:00',
                    difficulty: 'Beginner',
                    category: 'pottery'
                },
                {
                    id: 2,
                    title: 'Traditional Songket Weaving',
                    description: 'This tutorial showcases traditional cloth weaving techniques from Southeast Asia. Watch as intricate thread patterns come together to create beautiful textiles.',
                    thumbnail: 'video3.png',
                    videoId: 'ytwScMpL8QI',
                    duration: '4:00',
                    difficulty: 'Intermediate',
                    category: 'weaving'
                },
                {
                    id: 3,
                    title: 'Introduction to Batik Art',
                    description: 'Discover the beautiful art of batik in this introduction to wax-resist dyeing. Watch as vibrant patterns emerge through the application of wax and dyes on fabric.',
                    thumbnail: 'video4.png',
                    videoId: 'zjbW9GC14cQ',
                    duration: '9:00',
                    difficulty: 'Beginner',
                    category: 'batik'
                },
                {
                    id: 4,
                    title: 'Advanced Woodcarving Techniques',
                    description: 'Watch expert woodcarving techniques as intricate patterns emerge from wooden blocks. Learn precision cuts and tool handling that professional woodcarvers use.',
                    thumbnail: 'video5.png',
                    videoId: 'Ve-jVpUIE-E',
                    duration: '8:00',
                    difficulty: 'Advanced',
                    category: 'woodwork'
                },
                {
                    id: 5,
                    title: 'Handbuilding Pottery Techniques',
                    description: 'See how to create beautiful pottery without a wheel through handbuilding techniques. Learn pinch pot, coil building, and slab construction methods.',
                    thumbnail: 'video6.png',
                    videoId: 'HgKodiI2MMc',
                    duration: '3:00',
                    difficulty: 'Intermediate',
                    category: 'pottery'
                },
                {
                    id: 6,
                    title: 'Traditional Wau Kite Making',
                    description: 'Learn the art of making traditional Malaysian Wau kites. See bamboo frame construction, paper application, and decorative techniques.',
                    thumbnail: 'video7.png',
                    videoId: 'VhTCa8ODxJw',
                    duration: '7:00',
                    difficulty: 'Beginner',
                    category: 'kite'
                },
                {
                    id: 7,
                    title: 'Batik Color Theory',
                    description: 'Discover color theory principles specifically for batik art. Learn how traditional and contemporary color palettes work in batik designs.',
                    thumbnail: 'video8.png',
                    videoId: 'Fk1iO7a9yIk',
                    duration: '3:00',
                    difficulty: 'Beginner',
                    category: 'batik'
                },
                {
                    id: 8,
                    title: 'Essential Woodworking Tools',
                    description: 'Learn about essential tools for woodworking traditions. This tutorial covers different chisel types, mallets, knives, and specialized tools.',
                    thumbnail: 'video9.png',
                    videoId: 'Uv4krEZAe7E',
                    duration: '3:00',
                    difficulty: 'Beginner',
                    category: 'woodwork'
                },
                {
                    id: 9,
                    title: 'Introduction to Pandan Weaving',
                    description: 'Discover the traditional craft of pandan leaf weaving. Learn how to harvest, prepare, and process pandan leaves for weaving.',
                    thumbnail: 'video10.png',
                    videoId: '5YVeMj2tbpk',
                    duration: '3:00',
                    difficulty: 'Beginner',
                    category: 'weaving'
                },
                {
                    id: 10,
                    title: 'Mastering the Pottery Wheel',
                    description: 'Learn the fundamentals of using a pottery wheel in this comprehensive tutorial. Perfect for beginners who want to start their pottery journey.',
                    thumbnail: 'video1.png',
                    videoId: 'cMWwkrODJRc',
                    duration: '6:00',
                    difficulty: 'Beginner',
                    category: 'pottery'
                }
            ];
            
            tutorialsContainer.innerHTML = `
                <section class="tutorials-section visible" aria-labelledby="all-tutorials-heading">
                    <h2 id="all-tutorials-heading" class="section-heading">All Tutorials</h2>
                    <div class="tutorials-grid">
                        ${tutorials.map(tutorial => `
                            <div class="tutorial-card" data-skill="${tutorial.difficulty.toLowerCase()}" data-category="${tutorial.category}">
                                <div class="tutorial-image">
                                    <img src="${tutorial.thumbnail}" alt="${tutorial.title}" loading="lazy">
                                    <div class="tutorial-youtube-icon video-trigger" data-video-id="${tutorial.videoId}" title="Preview Tutorial">
                                        <i class="fab fa-youtube"></i>
                                    </div>
                                    <div class="tutorial-duration-badge">${tutorial.duration}</div>
                                </div>
                                <div class="tutorial-content">
                                    <h3>${tutorial.title}</h3>
                                    <div class="tutorial-meta">
                                        <span class="skill-level ${tutorial.difficulty.toLowerCase()}">${tutorial.difficulty}</span>
                                        <span class="tutorial-duration">${tutorial.duration}</span>
                                    </div>
                                    <p class="tutorial-desc">${tutorial.description}</p>
                                    <div class="tutorial-actions">
                                        <a href="https://youtu.be/${tutorial.videoId}" class="tutorial-btn tutorial-btn-primary" target="_blank" rel="noopener">
                                            <i class="fab fa-youtube"></i> Watch on YouTube
                                        </a>
                                        <button class="tutorial-btn tutorial-btn-secondary video-trigger" data-video-id="${tutorial.videoId}">
                                            <i class="fas fa-eye"></i> Preview
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            `;
            
            // Filter functionality for tutorials
            const skillTabs = document.querySelectorAll('.skill-tab');
            const categoryTabs = document.querySelectorAll('.category-tab');
            const searchInput = document.getElementById('search-input');
            const resetFiltersBtn = document.getElementById('reset-filters');
            const applyFiltersBtn = document.getElementById('apply-filters');
            
            function filterTutorials() {
                const selectedSkill = document.querySelector('.skill-tab.active')?.getAttribute('data-skill') || 'all';
                const selectedCategory = document.querySelector('.category-tab.active')?.getAttribute('data-category') || 'all';
                const searchTerm = searchInput?.value.toLowerCase() || '';
                
                const tutorialCards = document.querySelectorAll('.tutorial-card');
                
                tutorialCards.forEach(card => {
                    const skill = card.getAttribute('data-skill');
                    const category = card.getAttribute('data-category');
                    const title = card.querySelector('h3').textContent.toLowerCase();
                    const description = card.querySelector('p').textContent.toLowerCase();
                    
                    const skillMatch = selectedSkill === 'all' || skill === selectedSkill;
                    const categoryMatch = selectedCategory === 'all' || category === selectedCategory;
                    const searchMatch = searchTerm === '' || title.includes(searchTerm) || description.includes(searchTerm);
                    
                    if (skillMatch && categoryMatch && searchMatch) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }
            
            // Add event listeners for filters
            skillTabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    skillTabs.forEach(t => {
                        t.classList.remove('active');
                        t.setAttribute('aria-checked', 'false');
                    });
                    this.classList.add('active');
                    this.setAttribute('aria-checked', 'true');
                });
            });

            categoryTabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    categoryTabs.forEach(t => {
                        t.classList.remove('active');
                        t.setAttribute('aria-checked', 'false');
                    });
                    this.classList.add('active');
                    this.setAttribute('aria-checked', 'true');
                });
            });
            
            if (searchInput) {
                searchInput.addEventListener('input', filterTutorials);
            }
            
            if (applyFiltersBtn) {
                applyFiltersBtn.addEventListener('click', filterTutorials);
            }
            
            if (resetFiltersBtn) {
                resetFiltersBtn.addEventListener('click', function() {
                    // Reset skill tabs
                    skillTabs.forEach(t => {
                        t.classList.remove('active');
                        t.setAttribute('aria-checked', 'false');
                    });
                    if (skillTabs[0]) {
                        skillTabs[0].classList.add('active');
                        skillTabs[0].setAttribute('aria-checked', 'true');
                    }
                    
                    // Reset category tabs
                    categoryTabs.forEach(t => {
                        t.classList.remove('active');
                        t.setAttribute('aria-checked', 'false');
                    });
                    if (categoryTabs[0]) {
                        categoryTabs[0].classList.add('active');
                        categoryTabs[0].setAttribute('aria-checked', 'true');
                    }
                    
                    // Reset search
                    if (searchInput) {
                        searchInput.value = '';
                    }
                    
                    filterTutorials();
                });
            }
        }
    }
    
    // Events Page Content
    if (window.location.pathname.includes('events.html') || document.getElementById('events-container')) {
        console.log('Events page detected');
        const eventsContainer = document.getElementById('events-container');
        if (eventsContainer) {
            console.log('Events container found, loading content...');
            const events = [
                {
                    id: 1,
                    title: 'Malaysian Craft Festival 2024',
                    date: '2024-03-15',
                    time: '10:00 AM - 6:00 PM',
                    location: 'Kuala Lumpur Convention Centre',
                    description: 'Join us for the largest craft festival in Malaysia featuring over 200 artisans showcasing traditional and contemporary crafts.',
                    image: 'event1.jpg',
                    category: 'festival',
                    price: 'Free'
                },
                {
                    id: 2,
                    title: 'Batik Workshop with Master Artisans',
                    date: '2024-03-22',
                    time: '2:00 PM - 5:00 PM',
                    location: 'National Textile Museum, KL',
                    description: 'Learn traditional batik techniques from renowned Malaysian batik masters. All materials provided.',
                    image: 'event2.jpg',
                    category: 'workshop',
                    price: 'RM 150'
                },
                {
                    id: 3,
                    title: 'Pottery Making Session',
                    date: '2024-03-29',
                    time: '10:00 AM - 1:00 PM',
                    location: 'Craft Studio, Petaling Jaya',
                    description: 'Hands-on pottery making session for beginners. Create your own ceramic masterpiece.',
                    image: 'event3.jpg',
                    category: 'workshop',
                    price: 'RM 120'
                },
                {
                    id: 4,
                    title: 'Traditional Weaving Exhibition',
                    date: '2024-04-05',
                    time: '9:00 AM - 5:00 PM',
                    location: 'Islamic Arts Museum Malaysia',
                    description: 'Explore the rich tradition of Malaysian weaving through interactive exhibits and live demonstrations.',
                    image: 'event4.jpg',
                    category: 'exhibition',
                    price: 'RM 25'
                },
                {
                    id: 5,
                    title: 'Wood Carving Masterclass',
                    date: '2024-04-12',
                    time: '9:00 AM - 4:00 PM',
                    location: 'Heritage Craft Centre, Melaka',
                    description: 'Advanced wood carving techniques taught by master craftsmen. Bring your own tools or rent on-site.',
                    image: 'event5.jpg',
                    category: 'masterclass',
                    price: 'RM 200'
                },
                {
                    id: 6,
                    title: 'Craft Market Weekend',
                    date: '2024-04-19',
                    time: '10:00 AM - 8:00 PM',
                    location: 'Central Market, KL',
                    description: 'Weekend craft market featuring local artisans selling unique handmade items and crafts.',
                    image: 'event6.jpg',
                    category: 'market',
                    price: 'Free'
                }
            ];
            
            eventsContainer.innerHTML = `
                <section class="events-section">
                    <h2 class="section-heading">Upcoming Events</h2>
                    <div class="events-grid">
                        ${events.map(event => `
                            <div class="event-card" data-category="${event.category}">
                                <div class="event-image">
                                    <img src="${event.image}" alt="${event.title}" loading="lazy">
                                    <div class="event-category-badge">${event.category.charAt(0).toUpperCase() + event.category.slice(1)}</div>
                                </div>
                                <div class="event-content">
                                    <h3>${event.title}</h3>
                                    <div class="event-details">
                                        <p><i class="fas fa-calendar"></i> ${new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                        <p><i class="fas fa-clock"></i> ${event.time}</p>
                                        <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                                        <p><i class="fas fa-tag"></i> ${event.price}</p>
                                    </div>
                                    <p class="event-description">${event.description}</p>
                                    <div class="event-actions">
                                        <button class="btn btn-primary">Register Now</button>
                                        <button class="btn btn-secondary">Learn More</button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            `;
            
            // Filter functionality for events
            const eventFilterButtons = document.querySelectorAll('.event-filter-btn');
            eventFilterButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    const filter = this.getAttribute('data-filter');
                    
                    // Update active button
                    eventFilterButtons.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filter events
                    const eventCards = document.querySelectorAll('.event-card');
                    eventCards.forEach(card => {
                        if (filter === 'all' || card.getAttribute('data-category') === filter) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        }
    }
    
    // Map Page Content
    if (window.location.pathname.includes('map.html')) {
        // Sample artisan data with coordinates
        const artisans = [
            {
                id: 1,
                name: "Ruwaida Baharudin",
                specialty: "Master Woodcarver",
                category: "woodworking",
                state: "Kuala Lumpur",
                address: "Kuala Lumpur, Malaysia",
                description: "A Malaysian woodcarver with over 10 years of experience, recognized for her contributions to the art form.",
                lat: 3.1390,
                lng: 101.6869,
                image: "ruwaida baharudin.jpg"
            },
            {
                id: 2,
                name: "Toh Puan Dato' Seri Hajjah Dr. Aishah Ong",
                specialty: "Batik & Songket",
                category: "batik",
                state: "Kuala Lumpur",
                address: "Kuala Lumpur, Malaysia",
                description: "While better known as a patron of crafts, she's closely associated with promoting Malaysian artisans.",
                lat: 3.1519,
                lng: 101.7033,
                image: "artisan_2.jpg"
            },
            {
                id: 3,
                name: "Pak Shafie",
                specialty: "Kite Maker",
                category: "kite",
                state: "Kelantan",
                address: "Kelantan, Malaysia",
                description: "Known for crafting traditional 'Wau' kites, especially the Wau Bulan.",
                lat: 6.1250,
                lng: 102.2386,
                image: "artisan_3.jpg"
            },
            {
                id: 4,
                name: "Tengku Marina Ibrahim",
                specialty: "Weaver",
                category: "weaving",
                state: "Sarawak",
                address: "Sarawak, Malaysia",
                description: "She's a master songket weaver preserving the art of weaving gold-threaded textiles in Kuching.",
                lat: 1.5535,
                lng: 110.3593,
                image: "artisan_4.jpg"
            },
            {
                id: 5,
                name: "Rozana Musa",
                specialty: "Ceramicist",
                category: "pottery",
                state: "Melaka",
                address: "Melaka, Malaysia",
                description: "Her minimalist yet functional pieces reflect a modern take on traditional pottery.",
                lat: 2.1896,
                lng: 102.2501,
                image: "artisan_5.jpg"
            },
            {
                id: 6,
                name: "Lee Chee Cheng",
                specialty: "Woodcarver",
                category: "woodworking",
                state: "Penang",
                address: "George Town, Penang, Malaysia",
                description: "Known for carving traditional Chinese signboards with Jelutong wood and gold leaf.",
                lat: 5.4141,
                lng: 100.3288,
                image: "artisan_6.jpg"
            },
            {
                id: 7,
                name: "Norhaiza Noordin",
                specialty: "Shadow Puppets",
                category: "traditional-art",
                state: "Kelantan",
                address: "Kelantan, Malaysia",
                description: "A dedicated shadow puppet craftsman who has modernized traditional wayang kulit patterns.",
                lat: 6.1531,
                lng: 102.2478,
                image: "artisan_7.jpg"
            },
            {
                id: 8,
                name: "Asmah Ismail",
                specialty: "Pandan Weaver",
                category: "weaving",
                state: "Sarawak",
                address: "Sarawak, Malaysia",
                description: "A renowned pandan weaver who transforms this versatile leaf into exquisite mats and baskets.",
                lat: 1.5729,
                lng: 110.3785,
                image: "artisan_8.jpg"
            },
            {
                id: 9,
                name: "Mohd Daud bin Yusoff",
                specialty: "Silversmith",
                category: "jewelry",
                state: "Kelantan",
                address: "Kota Bharu, Kelantan, Malaysia",
                description: "A master silversmith who blends traditional Malay motifs with contemporary designs.",
                lat: 6.1333,
                lng: 102.2486,
                image: "artisan_9.jpg"
            },
            {
                id: 10,
                name: "Siti Zainon Ismail",
                specialty: "Batik Artist",
                category: "batik",
                state: "Terengganu",
                address: "Terengganu, Malaysia",
                description: "An accomplished batik artist whose innovative designs incorporate traditional elements.",
                lat: 5.3302,
                lng: 103.1408,
                image: "artisan_10.jpg"
            }
        ];

        // Initialize map when DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize map centered on Malaysia
            const map = L.map('artisan-map').setView([4.2105, 101.9758], 7);
            
            // Add tile layer (using OpenStreetMap)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxZoom: 19
            }).addTo(map);
            
            // Initialize marker cluster group
            const markerCluster = L.markerClusterGroup({
                showCoverageOnHover: false,
                maxClusterRadius: 50,
                iconCreateFunction: function(cluster) {
                    return L.divIcon({
                        html: `<div style="background: var(--gradient-primary); width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; border: 3px solid white; box-shadow: 0 3px 15px rgba(0, 0, 0, 0.2);">${cluster.getChildCount()}</div>`,
                        className: 'custom-cluster-icon',
                        iconSize: L.point(40, 40)
                    });
                }
            });
            
            // Store all markers for filtering
            let markers = [];
            let currentFilter = 'all';
            
            // Get color based on category
            function getCategoryColor(category) {
                switch(category) {
                    case 'pottery': return '#e67e22';
                    case 'weaving': return '#3498db';
                    case 'batik': return '#9b59b6';
                    case 'woodworking': return '#8d6e63';
                    case 'jewelry': return '#f1c40f';
                    case 'kite': return '#e74c3c';
                    case 'traditional-art': return '#16a085';
                    default: return '#2ecc71';
                }
            }
            
            // Get category icon
            function getCategoryIcon(category) {
                switch(category) {
                    case 'pottery': return 'fas fa-vase';
                    case 'weaving': return 'fas fa-vector-square';
                    case 'batik': return 'fas fa-tshirt';
                    case 'woodworking': return 'fas fa-tree';
                    case 'jewelry': return 'fas fa-gem';
                    case 'kite': return 'fas fa-wind';
                    case 'traditional-art': return 'fas fa-mask';
                    default: return 'fas fa-palette';
                }
            }
            
            // Custom icon for markers
            function createCustomIcon(artisan) {
                return L.divIcon({
                    className: `artisan-marker ${artisan.category}`,
                    html: `
                        <div style="position: relative; width: 100%; height: 100%;">
                            <img src="${artisan.image}" alt="${artisan.name}" style="width: 40px; height: 40px; border-radius: 50%; border: 3px solid ${getCategoryColor(artisan.category)}; object-fit: cover;">
                            <div style="position: absolute; bottom: -2px; right: -2px; width: 18px; height: 18px; border-radius: 50%; background: ${getCategoryColor(artisan.category)}; border: 2px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 5px rgba(0,0,0,0.2);">
                                <i class="${getCategoryIcon(artisan.category)}" style="color: white; font-size: 8px;"></i>
                                </div>
                                    </div>
                    `,
                    iconSize: [40, 40],
                    iconAnchor: [20, 20],
                    popupAnchor: [0, -20]
                });
            }
            
            // Add markers for each artisan
            function addMarkers(filteredArtisans = artisans) {
                // Clear existing markers and cluster
                markerCluster.clearLayers();
                markers = [];
                
                // Add new markers
                filteredArtisans.forEach(artisan => {
                    const marker = L.marker([artisan.lat, artisan.lng], {
                        icon: createCustomIcon(artisan),
                        alt: artisan.name
                    });
                    
                    // Create custom popup content
                    const popupContent = `
                        <div style="max-width: 300px; padding: 0; border-radius: 15px; overflow: hidden; box-shadow: 0 5px 25px rgba(0, 0, 0, 0.15);">
                            <img src="${artisan.image}" alt="${artisan.name}" style="width: 100%; height: 160px; object-fit: cover;">
                            <div style="padding: 15px; background: white;">
                                <div style="font-weight: 600; font-size: 1.1rem; margin-bottom: 5px; color: #2c2c2c;">${artisan.name}</div>
                                <div style="font-size: 0.9rem; color: #4a6bdf; margin-bottom: 10px; display: flex; align-items: center; gap: 5px;">
                                    <i class="${getCategoryIcon(artisan.category)}"></i>
                                    ${artisan.specialty}
                                </div>
                                <div style="display: flex; gap: 0.5rem; margin-bottom: 10px; flex-wrap: wrap;">
                                    <span style="background: rgba(74, 107, 223, 0.1); padding: 0.2rem 0.8rem; border-radius: 20px; font-size: 0.7rem; color: #4a6bdf; font-weight: 500;">${artisan.category.charAt(0).toUpperCase() + artisan.category.slice(1)}</span>
                                    <span style="background: rgba(74, 107, 223, 0.1); padding: 0.2rem 0.8rem; border-radius: 20px; font-size: 0.7rem; color: #4a6bdf; font-weight: 500;">${artisan.state}</span>
                            </div>
                                <div style="font-size: 0.85rem; color: #666; display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
                                    <i class="fas fa-map-marker-alt" style="color: #de2828;"></i>
                                    ${artisan.address}
                                </div>
                                <div style="font-size: 0.9rem; margin-bottom: 15px; line-height: 1.5;">${artisan.description}</div>
                                <div>
                                    <a href="artisans.html" style="background: linear-gradient(135deg, #4a6bdf, #9c3fe6); color: white; padding: 8px 16px; border-radius: 30px; text-decoration: none; display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; font-weight: 500; transition: all 0.3s ease;">
                                        <i class="fas fa-user"></i> View Profile
                                    </a>
                                </div>
                            </div>
                    </div>
                `;
                    
                    marker.bindPopup(popupContent, {
                        className: 'custom-popup-container',
                        maxWidth: 300,
                        minWidth: 280
                    });
                    
                    marker.artisanData = artisan; // Store artisan data in marker for filtering
                    markers.push(marker);
                    markerCluster.addLayer(marker);
                });
                
                // Add cluster to map
                map.addLayer(markerCluster);
                
                // If there are markers, fit bounds to show all
                if (markers.length > 0) {
                    const markerGroup = L.featureGroup(markers);
                    map.fitBounds(markerGroup.getBounds(), {
                        padding: [50, 50]
                    });
                }
            }
            
            // Filter markers by category
            function filterMarkers(category) {
                currentFilter = category;
                
                if (category === 'all') {
                    addMarkers();
                } else {
                    const filtered = artisans.filter(artisan => artisan.category === category);
                    addMarkers(filtered);
                }
            }
            
            // Initialize markers
            addMarkers();
            
            // Filter button functionality
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Update active state
                    filterButtons.forEach(btn => {
                        btn.classList.remove('active');
                    });
                    button.classList.add('active');

                    // Filter markers
                    const filterValue = button.getAttribute('data-category');
                    filterMarkers(filterValue);
                });
            });
            
            // Search functionality
            const searchInput = document.getElementById('search-location');
            let searchTimeout;
            
            searchInput.addEventListener('input', () => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    const searchTerm = searchInput.value.toLowerCase().trim();
                    
                    if (searchTerm === '') {
                        // If search is empty, reset to current filter
                        filterMarkers(currentFilter);
                        return;
                    }
                    
                    // Filter artisans by search term
                    let filteredArtisans;
                    
                    if (currentFilter === 'all') {
                        filteredArtisans = artisans.filter(artisan => 
                            artisan.name.toLowerCase().includes(searchTerm) ||
                            artisan.specialty.toLowerCase().includes(searchTerm) ||
                            artisan.address.toLowerCase().includes(searchTerm) ||
                            artisan.state.toLowerCase().includes(searchTerm) ||
                            artisan.category.toLowerCase().includes(searchTerm) ||
                            artisan.description.toLowerCase().includes(searchTerm)
                        );
                    } else {
                        filteredArtisans = artisans.filter(artisan => 
                            artisan.category === currentFilter &&
                            (artisan.name.toLowerCase().includes(searchTerm) ||
                            artisan.specialty.toLowerCase().includes(searchTerm) ||
                            artisan.address.toLowerCase().includes(searchTerm) ||
                            artisan.state.toLowerCase().includes(searchTerm) ||
                            artisan.description.toLowerCase().includes(searchTerm))
                        );
                    }
                    
                    addMarkers(filteredArtisans);
                }, 300);
            });
            
            // "Find Artisans Near Me" functionality
            const locateMeBtn = document.getElementById('find-near-me');
            if (locateMeBtn) {
                locateMeBtn.addEventListener('click', function() {
                    if (navigator.geolocation) {
                        locateMeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Locating...';
                        locateMeBtn.disabled = true;
                        
                        navigator.geolocation.getCurrentPosition(
                            // Success
                            function(position) {
                                const userLat = position.coords.latitude;
                                const userLng = position.coords.longitude;
                                
                                // Center map on user location
                                map.setView([userLat, userLng], 10);
                                
                                // Add user location marker
                                const userMarker = L.marker([userLat, userLng], {
                                    icon: L.divIcon({
                                        className: 'user-location-marker',
                                        html: `<div style="width: 30px; height: 30px; background-color: #2ecc71; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 15px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;"><i class="fas fa-user" style="color: white; font-size: 12px;"></i></div>`,
                                        iconSize: [30, 30],
                                        iconAnchor: [15, 15]
                                    })
                                }).addTo(map);
                                
                                userMarker.bindPopup("<div style='text-align: center;'><strong>Your Location</strong></div>").openPopup();
                                
                                // Reset button
                                locateMeBtn.innerHTML = '<i class="fas fa-location-arrow"></i> <span>Find Artisans Near Me</span>';
                                locateMeBtn.disabled = false;
                                
                                // Remove user marker after 5 seconds
                                setTimeout(() => {
                                    map.removeLayer(userMarker);
                                }, 5000);
                            },
                            // Error
                            function(error) {
                                alert("Unable to get your location. Please ensure location services are enabled.");
                                console.error("Geolocation error:", error);
                                
                                // Reset button
                                locateMeBtn.innerHTML = '<i class="fas fa-location-arrow"></i> <span>Find Artisans Near Me</span>';
                                locateMeBtn.disabled = false;
                            },
                            // Options
                            {
                                enableHighAccuracy: true,
                                timeout: 10000,
                                maximumAge: 0
                            }
                        );
                    } else {
                        alert("Geolocation is not supported by your browser.");
                    }
                });
            }
            
            // Populate artisans list
            const artisansList = document.getElementById('artisans-list');
            if (artisansList) {
                artisansList.innerHTML = artisans.map(artisan => `
                    <div class="artisan-card">
                        <div class="artisan-image">
                            <img src="${artisan.image}" alt="${artisan.name}" loading="lazy">
                            <div class="artisan-category">${artisan.category.charAt(0).toUpperCase() + artisan.category.slice(1)}</div>
                        </div>
                        <div class="artisan-info">
                            <h3>${artisan.name}</h3>
                            <p class="artisan-specialty">${artisan.specialty}</p>
                            <p class="artisan-location"><i class="fas fa-map-marker-alt"></i> ${artisan.address}</p>
                            <p class="artisan-description">${artisan.description}</p>
                            <a href="artisans.html" class="btn btn-primary">View Profile</a>
                        </div>
                    </div>
                `).join('');
            }
        });
    }
    
    // Contact Page Content
    if (window.location.pathname.includes('contact.html')) {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(contactForm);
                const name = formData.get('name');
                const email = formData.get('email');
                const subject = formData.get('subject');
                const message = formData.get('message');
                
                // Simple validation
                if (!name || !email || !subject || !message) {
                    alert('Please fill in all required fields.');
                    return;
                }
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address.');
                    return;
                }
                
                // Simulate form submission
                alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
                contactForm.reset();
            });
        }
        
        // FAQ functionality
        const faqQuestions = document.querySelectorAll('.faq-question');
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const faqItem = this.parentElement;
                const answer = faqItem.querySelector('.faq-answer');
                const icon = this.querySelector('i');
                
                // Toggle answer visibility
                if (answer.style.display === 'block') {
                    answer.style.display = 'none';
                    icon.className = 'fas fa-chevron-down';
                } else {
                    // Close all other FAQs
                    faqQuestions.forEach(q => {
                        const item = q.parentElement;
                        const ans = item.querySelector('.faq-answer');
                        const ic = q.querySelector('i');
                        ans.style.display = 'none';
                        ic.className = 'fas fa-chevron-down';
                    });
                    
                    // Open this FAQ
                    answer.style.display = 'block';
                    icon.className = 'fas fa-chevron-up';
                }
            });
        });
    }
    
    // Reviews Page Content
    if (window.location.pathname.includes('reviews.html') || document.getElementById('reviews-container')) {
        const reviewsContainer = document.getElementById('reviews-container');
        if (reviewsContainer) {
            const reviews = [
                {
                    name: 'Sarah Johnson',
                    rating: 5,
                    title: 'Amazing Craftsmanship!',
                    comment: 'The batik pieces I purchased are absolutely stunning. The quality and attention to detail is remarkable.',
                    date: '2024-01-15'
                },
                {
                    name: 'Michael Chen',
                    rating: 5,
                    title: 'Authentic Malaysian Art',
                    comment: 'I love supporting local artisans. The pottery I bought is beautiful and well-made.',
                    date: '2024-01-12'
                },
                {
                    name: 'Emma Wilson',
                    rating: 4,
                    title: 'Great Experience',
                    comment: 'The website is easy to navigate and the products are high quality. Fast shipping too!',
                    date: '2024-01-10'
                },
                {
                    name: 'David Lee',
                    rating: 5,
                    title: 'Highly Recommended',
                    comment: 'The wood carving I ordered exceeded my expectations. Truly masterful work.',
                    date: '2024-01-08'
                },
                {
                    name: 'Lisa Brown',
                    rating: 4,
                    title: 'Beautiful Textiles',
                    comment: 'The traditional weaving is gorgeous. Perfect for my home decoration.',
                    date: '2024-01-05'
                }
            ];
            
            function renderStars(rating) {
                return '<i class="fas fa-star"></i>'.repeat(rating) + '<i class="fas fa-star-o"></i>'.repeat(5 - rating);
            }
            
            reviewsContainer.innerHTML = reviews.map(review => `
                <div class="review-card">
                    <div class="review-header">
                        <div class="reviewer-info">
                            <h3>${review.name}</h3>
                            <div class="review-rating">
                                ${renderStars(review.rating)}
                            </div>
                        </div>
                        <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
                    </div>
                    <h4 class="review-title">${review.title}</h4>
                    <p class="review-comment">${review.comment}</p>
                </div>
            `).join('');
        }
        
        // Review form functionality
        const reviewForm = document.getElementById('review-form');
        if (reviewForm) {
            const ratingStars = reviewForm.querySelectorAll('.rating-input i');
            const ratingValue = reviewForm.querySelector('#rating-value');
            
            // Star rating functionality
            ratingStars.forEach((star, index) => {
                star.addEventListener('click', function() {
                    const rating = index + 1;
                    ratingValue.value = rating;
                    
                    // Update star display
                    ratingStars.forEach((s, i) => {
                        if (i < rating) {
                            s.classList.add('active');
                            s.classList.remove('fa-star-o');
                            s.classList.add('fa-star');
                        } else {
                            s.classList.remove('active');
                            s.classList.remove('fa-star');
                            s.classList.add('fa-star-o');
                        }
                    });
                    
                    // Update rating text
                    const ratingText = reviewForm.querySelector('.rating-text');
                    if (ratingText) {
                        const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
                        ratingText.textContent = ratingLabels[rating];
                    }
                });
            });

            // Form submission
            reviewForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = new FormData(reviewForm);
                const name = formData.get('name');
                const rating = formData.get('rating');
                const title = formData.get('title');
                const comment = formData.get('comment');
                
                if (!name || !rating || !title || !comment) {
                    alert('Please fill in all fields.');
                    return;
                }
                
                alert(`Thank you for your review, ${name}! Your feedback is important to us.`);
                reviewForm.reset();
                
                // Reset stars
                const ratingStars2 = reviewForm.querySelectorAll('.rating-input i');
                ratingStars2.forEach(s => {
                    s.classList.remove('active');
                    s.classList.remove('fa-star');
                    s.classList.add('fa-star-o');
                });
                ratingStars2.forEach((s, i) => {
                    if (i < 5) {
                        s.classList.add('active');
                        s.classList.remove('fa-star-o');
                        s.classList.add('fa-star');
                    }
                });
                
                // Reset rating text
                const ratingText = reviewForm.querySelector('.rating-text');
                if (ratingText) {
                    ratingText.textContent = 'Click to rate';
                }
            });
        }
    }
    

});
