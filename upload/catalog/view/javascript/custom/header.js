// Meniu mobil si comportament scroll header
document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('header');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header && header.classList.add('scrolled');
        } else {
            header && header.classList.remove('scrolled');
        }
    });
});
