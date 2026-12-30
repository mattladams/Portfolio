const menu = document.getElementById('navbarNav');

menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (menu.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});