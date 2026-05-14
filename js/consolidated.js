document.addEventListener('DOMContentLoaded', () => {

    // ── 1. ACTIVE LINK HIGHLIGHTING ───────────────────────────────────────────
    // Get the current URL path filename
    let currentPath = window.location.pathname.split('/').pop();
    if (currentPath === '' || currentPath === '/') currentPath = 'index.html';

    // Highlight Desktop Links
    const navLinks = document.querySelectorAll('#navbar nav .nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active'); // CSS should have an .active state for this
        }
    });

    // Sub-menu highlighted (dropdown group links under "Services")
    const dropdownLinks = document.querySelectorAll('.dropdown-panel a');
    dropdownLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.style.color = '#478ECE';
            link.style.background = 'rgba(71, 142, 206, .09)';
            const icon = link.querySelector('.icon-wrap');
            if (icon) {
                icon.style.background = '#2B6DAE';
                icon.style.transform = 'scale(1.1) rotate(-3deg)';
            }

            // Highlight the parent "Services" tab
            const parentServiceTab = document.querySelector('.group > a.nav-link');
            if (parentServiceTab) parentServiceTab.classList.add('active');
        }
    });

    // Highlight Mobile Links
    const mobileLinks = document.querySelectorAll('#mobile-menu .mobile-link');
    mobileLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath && href !== '#') {
            link.style.color = '#478ECE';
            link.style.background = 'rgba(71, 142, 206, .08)';
            const icon = link.querySelector('i');
            if (icon && icon.classList.contains('fa-layer-group') === false) {
                icon.style.color = '#478ECE';
            }
        }
    });


    // ── 2. NAVBAR SCROLL SHRINK ───────────────────────────────────────────────
    const navbar = document.getElementById('navbar');
    if (navbar) {
        const handleScroll = () => {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled', 'py-2');
                navbar.classList.remove('py-3');
            } else {
                navbar.classList.remove('scrolled', 'py-2');
                navbar.classList.add('py-3');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        // Initial check in case page loaded scrolled down
        handleScroll();
    }


    // ── 3. MOBILE MENU TOGGLE ─────────────────────────────────────────────────
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const backdrop = document.getElementById('mobile-backdrop');
    const menuIcon = document.getElementById('menu-icon');
    const closeBtn = document.getElementById('mobile-close');

    const openMobileMenu = () => {
        if (mobileMenu) {
            mobileMenu.classList.add('mobile-open');
            mobileMenu.setAttribute('aria-hidden', 'false');
            if (mobileMenu.classList.contains('translate-x-full')) {
                mobileMenu.classList.remove('translate-x-full');
            }
        }
        if (backdrop) {
            backdrop.classList.add('open');
            backdrop.style.opacity = '1';
            backdrop.style.visibility = 'visible';
        }
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
        if (menuIcon) {
            menuIcon.classList.remove('fa-bars-staggered');
            menuIcon.classList.add('fa-xmark');
        }
        document.body.style.overflow = 'hidden';
        if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
    };

    const closeMobileMenu = () => {
        if (mobileMenu) {
            mobileMenu.classList.remove('mobile-open');
            mobileMenu.setAttribute('aria-hidden', 'true');
            // If the template uses translate styling Instead
            mobileMenu.classList.add('translate-x-full');
        }
        if (backdrop) {
            backdrop.classList.remove('open');
            backdrop.style.opacity = '0';
            setTimeout(() => backdrop.style.visibility = 'hidden', 400);
        }
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        if (menuIcon) {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars-staggered');
        }
        document.body.style.overflow = '';
    };

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('mobile-open') || !mobileMenu.classList.contains('translate-x-full');
            if (isOpen) closeMobileMenu();
            else openMobileMenu();
        });
        if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
        if (backdrop) backdrop.addEventListener('click', closeMobileMenu);
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobileMenu(); });
        mobileMenu.querySelectorAll('a').forEach(a => {
            // Only close if it's an actual link out, not a sub-menu toggle
            if (a.getAttribute('href') !== '#') a.addEventListener('click', closeMobileMenu)
        });
    }


    // ── 4. MOBILE SERVICES ACCORDION ──────────────────────────────────────────
    const servicesToggle = document.getElementById('mobile-services-toggle');
    const servicesList = document.getElementById('mobile-services-list');

    // Check for alternative ID naming
    const altSvcToggle = document.getElementById('msvc-btn');
    const altSvcList = document.getElementById('msvc-list');
    const altSvcIcon = document.getElementById('msvc-ico');

    if (servicesToggle && servicesList) {
        servicesToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const expanded = servicesList.classList.contains('expanded');
            servicesList.classList.toggle('expanded', !expanded);
            servicesToggle.classList.toggle('expanded', !expanded);
            servicesToggle.setAttribute('aria-expanded', String(!expanded));
        });
    } else if (altSvcToggle && altSvcList) {
        // Handle specific naming from how-it-works template
        altSvcToggle.addEventListener('click', (e) => {
            e.preventDefault();
            altSvcList.classList.toggle('hidden');
            if (altSvcIcon) {
                altSvcIcon.style.transform = altSvcList.classList.contains('hidden') ? '' : 'rotate(180deg)';
            }
        });
    }

});
