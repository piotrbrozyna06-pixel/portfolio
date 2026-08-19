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

contactForm?.addEventListener('submit', (event) => {
	if (contactForm.action.includes('YOUR_FORM_ID')) {
		event.preventDefault();
		formNote.textContent = 'Podłącz endpoint Formspree, aby aktywować formularz.';
	}
});
