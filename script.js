// Відкриття та закриття мобільного меню.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

function closeMenu() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Відкрити меню');
    menu.textContent = '☰';
}

menu.addEventListener('click', () => {
    if (nav.classList.contains('open')) {
        closeMenu();
    } else {
        nav.classList.add('open');
        menu.setAttribute('aria-expanded', 'true');
        menu.setAttribute('aria-label', 'Закрити меню');
        menu.textContent = '×';
    }
});

nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
});
