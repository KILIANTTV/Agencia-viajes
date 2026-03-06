document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Cerrar el menú cuando se hace clic en un enlace
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Cerrar el menú al hacer scroll
        window.addEventListener('scroll', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });

        // Cerrar el menú al cambiar el tamaño de la ventana
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }

    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeToggleBtn) themeToggleBtn.textContent = 'Modo Claro';
    } else {
        if (themeToggleBtn) themeToggleBtn.textContent = 'Modo Oscuro';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');

            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.textContent = 'Modo Claro';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggleBtn.textContent = 'Modo Oscuro';
            }
        });
    }

    async function sendData(url, data) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return { status: 'error', message: 'Error de conexión' };
        }
    }

    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletter-email').value;
            const button = newsletterForm.querySelector('button');
            const originalText = button.textContent;

            button.textContent = 'Enviando...';
            button.disabled = true;

            let fetchPath = 'php/subscribe.php';
            if (window.location.pathname.includes('/pages/')) {
                fetchPath = '../php/subscribe.php';
            }

            const result = await sendData(fetchPath, { email });
            alert(result.message);

            button.textContent = originalText;
            button.disabled = false;

            if (result.status === 'success') {
                newsletterForm.reset();
            } else if (result.status === 'warning') {
                console.warn('Usuario ya registrado:', email);
            }
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        // Recuperar datos guardados del formulario
        const savedContactData = localStorage.getItem('contactFormData');
        if (savedContactData) {
            const formData = JSON.parse(savedContactData);
            if (document.getElementById('name')) document.getElementById('name').value = formData.name || '';
            if (document.getElementById('email')) document.getElementById('email').value = formData.email || '';
            if (document.getElementById('message')) document.getElementById('message').value = formData.message || '';
        }

        // Guardar datos mientras se escriben
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        const saveFormData = () => {
            const formData = {
                name: nameInput?.value || '',
                email: emailInput?.value || '',
                message: messageInput?.value || ''
            };
            localStorage.setItem('contactFormData', JSON.stringify(formData));
        };

        if (nameInput) nameInput.addEventListener('input', saveFormData);
        if (emailInput) emailInput.addEventListener('input', saveFormData);
        if (messageInput) messageInput.addEventListener('input', saveFormData);

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            const button = contactForm.querySelector('button');
            const originalText = button.textContent;

            button.textContent = 'Enviando...';
            button.disabled = true;

            let fetchPath = 'php/contact.php';
            if (window.location.pathname.includes('/pages/')) {
                fetchPath = '../php/contact.php';
            }

            const result = await sendData(fetchPath, { name, email, message });
            alert(result.message);

            button.textContent = originalText;
            button.disabled = false;

            if (result.status === 'success') {
                contactForm.reset();
                localStorage.removeItem('contactFormData');
            }
        });
    }

    // Manejo del botón de Reservar Viaje
    const bookingButtons = document.querySelectorAll('.btn-booking');
    bookingButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const cityName = button.getAttribute('data-city');
            const message = `Hola buenas quiero informacion sobre el viaje ${cityName}`;

            // Rellenar el formulario de contacto
            const messageField = document.getElementById('message');
            if (messageField) {
                messageField.value = message;
                // Scroll al formulario
                messageField.scrollIntoView({ behavior: 'smooth' });
                messageField.focus();
            } else {
                // Si no estamos en la página de contacto, redirigir
                window.location.href = `contacto.html?message=${encodeURIComponent(message)}`;
            }
        });
    });

    // Si hay un parámetro de mensaje en la URL, rellenarlo
    const urlParams = new URLSearchParams(window.location.search);
    const messageParam = urlParams.get('message');
    if (messageParam && document.getElementById('message')) {
        document.getElementById('message').value = decodeURIComponent(messageParam);
    }

    // City Carousel Logic
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track ? track.children : []);
    const nextButton = document.querySelector('.carousel-button--right');
    const prevButton = document.querySelector('.carousel-button--left');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = Array.from(dotsNav ? dotsNav.children : []);

    if (track && slides.length > 0) {
        const slideWidth = slides[0].getBoundingClientRect().width;

        // Arreglar la posición de los slides uno al lado del otro
        const setSlidePosition = (slide, index) => {
            slide.style.left = slideWidth * index + 'px';
        };
        slides.forEach(setSlidePosition);

        const moveToSlide = (track, currentSlide, targetSlide) => {
            track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
            currentSlide.classList.remove('current-slide');
            targetSlide.classList.add('current-slide');
        };

        const updateDots = (currentDot, targetDot) => {
            currentDot.classList.remove('current-slide');
            targetDot.classList.add('current-slide');
        };

        const hideShowArrows = (slides, prevButton, nextButton, targetIndex) => {
            if (targetIndex === 0) {
                prevButton.classList.add('is-hidden');
                nextButton.classList.remove('is-hidden');
            } else if (targetIndex === slides.length - 1) {
                prevButton.classList.remove('is-hidden');
                nextButton.classList.add('is-hidden');
            } else {
                prevButton.classList.remove('is-hidden');
                nextButton.classList.remove('is-hidden');
            }
        };

        // Click a la izquierda
        prevButton.addEventListener('click', e => {
            const currentSlide = track.querySelector('.current-slide');
            const prevSlide = currentSlide.previousElementSibling;
            const currentDot = dotsNav.querySelector('.current-slide');
            const prevDot = currentDot.previousElementSibling;
            const prevIndex = slides.findIndex(slide => slide === prevSlide);

            moveToSlide(track, currentSlide, prevSlide);
            updateDots(currentDot, prevDot);
            hideShowArrows(slides, prevButton, nextButton, prevIndex);
        });

        // Click a la derecha
        nextButton.addEventListener('click', e => {
            const currentSlide = track.querySelector('.current-slide');
            const nextSlide = currentSlide.nextElementSibling;
            const currentDot = dotsNav.querySelector('.current-slide');
            const nextDot = currentDot.nextElementSibling;
            const nextIndex = slides.findIndex(slide => slide === nextSlide);

            moveToSlide(track, currentSlide, nextSlide);
            updateDots(currentDot, nextDot);
            hideShowArrows(slides, prevButton, nextButton, nextIndex);
        });

        // Click en los indicadores
        dotsNav.addEventListener('click', e => {
            const targetDot = e.target.closest('button');

            if (!targetDot) return;

            const currentSlide = track.querySelector('.current-slide');
            const currentDot = dotsNav.querySelector('.current-slide');
            const targetIndex = dots.findIndex(dot => dot === targetDot);
            const targetSlide = slides[targetIndex];

            moveToSlide(track, currentSlide, targetSlide);
            updateDots(currentDot, targetDot);
            hideShowArrows(slides, prevButton, nextButton, targetIndex);
        });

        // Auto slide
        let autoSlideInterval = setInterval(() => {
            const currentSlide = track.querySelector('.current-slide');
            let nextSlide = currentSlide.nextElementSibling;
            let currentDot = dotsNav.querySelector('.current-slide');
            let nextDot = currentDot.nextElementSibling;
            let nextIndex = slides.findIndex(slide => slide === nextSlide);

            if (!nextSlide) {
                nextSlide = slides[0];
                nextDot = dots[0];
                nextIndex = 0;
            }

            moveToSlide(track, currentSlide, nextSlide);
            updateDots(currentDot, nextDot);
            hideShowArrows(slides, prevButton, nextButton, nextIndex);
        }, 5000);

        // Pause auto slide on hover
        const carouselContainer = document.querySelector('.carousel-container');
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });

        carouselContainer.addEventListener('mouseleave', () => {
            autoSlideInterval = setInterval(() => {
                const currentSlide = track.querySelector('.current-slide');
                let nextSlide = currentSlide.nextElementSibling;
                let currentDot = dotsNav.querySelector('.current-slide');
                let nextDot = currentDot.nextElementSibling;
                let nextIndex = slides.findIndex(slide => slide === nextSlide);

                if (!nextSlide) {
                    nextSlide = slides[0];
                    nextDot = dots[0];
                    nextIndex = 0;
                }

                moveToSlide(track, currentSlide, nextSlide);
                updateDots(currentDot, nextDot);
                hideShowArrows(slides, prevButton, nextButton, nextIndex);
            }, 5000);
        });
    }
});
