/* ========================================
   Main JavaScript — ちゅうりん整形外科・脊椎クリニック
   Slider, Tabs, Accordion, Scroll Animations
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ========================================
    // KEY VISUAL SLIDER
    // ========================================
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider_prev');
    const nextBtn = document.querySelector('.slider_next');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetSlider() {
        clearInterval(slideInterval);
        startSlider();
    }

    // Arrow buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            nextSlide();
            resetSlider();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            prevSlide();
            resetSlider();
        });
    }

    if (slides.length > 0) {
        startSlider();
    }


    // ========================================
    // TAB SWITCHING
    // ========================================
    const tabMenus = document.querySelectorAll('.tab_menu');

    tabMenus.forEach(function (menu) {
        const tabs = menu.querySelectorAll('.tab');
        const container = menu.closest('.plgwv_tab_01') || menu.closest('.plgwv_tab_02') || menu.closest('.plgwv_tab_03');
        const panels = container ? container.querySelectorAll('.tab_panel') : [];

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                const tabIndex = parseInt(this.getAttribute('data-tab'));

                // Update tabs
                tabs.forEach(function (t) { t.classList.remove('selected'); });
                tab.classList.add('selected');

                // Update panels
                panels.forEach(function (p, i) {
                    if (i === tabIndex) {
                        p.classList.add('active');
                    } else {
                        p.classList.remove('active');
                    }
                });
            });
        });
    });


    // ========================================
    // ACCORDION
    // ========================================
    const accoItems = document.querySelectorAll('.acco_item');

    accoItems.forEach(function (item) {
        const title = item.querySelector('.ttl');

        title.addEventListener('click', function () {
            const isOpen = item.classList.contains('open');

            // Optional: Close all others for single-open behavior
            // accoItems.forEach(function (other) { other.classList.remove('open'); });

            if (isOpen) {
                item.classList.remove('open');
            } else {
                item.classList.add('open');
            }
        });
    });


    // ========================================
    // STICKY NAV STYLE UPDATE
    // ========================================
    const nav = document.getElementById('gNav');
    const header = document.getElementById('header');

    if (nav && header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > header.offsetHeight) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }


    // ========================================
    // PAGE TOP BUTTON
    // ========================================
    const pagetopBtn = document.getElementById('pagetop_btn');

    if (pagetopBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                pagetopBtn.classList.add('visible');
            } else {
                pagetopBtn.classList.remove('visible');
            }
        });
    }






    // ========================================
    // NAV SEARCH TOGGLE
    // ========================================
    const navSearchForm = document.getElementById('navSearchForm');
    const navSearchInput = document.getElementById('navSearchInput');
    const navSearchBtn = navSearchForm ? navSearchForm.querySelector('.nav_search_btn') : null;

    if (navSearchForm && navSearchBtn) {
        // Click the magnifier icon: open if closed, submit if already open
        navSearchBtn.addEventListener('click', function (e) {
            if (!navSearchForm.classList.contains('open')) {
                e.preventDefault();
                navSearchForm.classList.add('open');
                navSearchInput.focus();
            }
            // If already open: default submit behaviour runs naturally
        });

        // Close on Escape
        navSearchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                navSearchForm.classList.remove('open');
                navSearchInput.blur();
            }
        });

        // Close when clicking outside
        document.addEventListener('click', function (e) {
            if (navSearchForm && !navSearchForm.closest('#navSearch').contains(e.target)) {
                navSearchForm.classList.remove('open');
            }
        });
    }


    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const navHeight = nav ? nav.offsetHeight : 0;
                const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        });
    });

});
