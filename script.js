const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');
const revealElements = document.querySelectorAll('.reveal');
const contactForm = document.querySelector('.contact-form');
const formNote = document.querySelector('.form-note');

const closeMenu = () => {
    if (!menuToggle || !mainNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Otwórz menu');
    mainNav.classList.remove('is-open');
};

menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Otwórz menu' : 'Zamknij menu');
    mainNav.classList.toggle('is-open', !isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', closeMenu));

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
    });
}, { threshold: 0.12 });

revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;
    revealObserver.observe(element);
});

contactForm?.addEventListener('submit', async (event) => {
    event.preventDefault();

    const button = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = button.innerHTML;
    
    button.disabled = true;
    button.innerHTML = 'Wysyłanie...';
    formNote.textContent = '';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            formNote.style.color = 'var(--accent)';
            formNote.textContent = 'Dziękuję! Wiadomość została wysłana.';
            contactForm.reset();
        } else {
            const data = await response.json();
            formNote.style.color = '#ff4d4d';
            if (Object.hasOwn(data, 'errors')) {
                formNote.textContent = data.errors.map(error => error["message"]).join(", ");
            } else {
                formNote.textContent = 'Wystąpił błąd podczas wysyłania wiadomości.';
            }
        }
    } catch (error) {
        formNote.style.color = '#ff4d4d';
        formNote.textContent = 'Coś poszło nie tak. Sprawdź połączenie z siecią.';
    } finally {
        button.disabled = false;
        button.innerHTML = originalButtonText;
    }
});