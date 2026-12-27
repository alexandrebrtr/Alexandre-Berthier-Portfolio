const menuIcon = document.getElementById('menu-icon');
const navlist = document.querySelector('.navlist');

function setMenu(open) {
    navlist.classList.toggle('active', open);
    menuIcon.setAttribute('aria-expanded', open);
    menuIcon.textContent = open ? 'Close' : 'Menu';
}

menuIcon.addEventListener('click', () => {
    setMenu(!navlist.classList.contains('active'));
});

navlist.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});
