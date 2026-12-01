// Mobile menu toggle for the site header.
(function () {
    var header = document.querySelector('.site-header');
    var button = header && header.querySelector('.nav-toggle');
    if (!button) return;

    function setOpen(open) {
        header.classList.toggle('nav-open', open);
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
        button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        button.innerHTML = open ? '&times;' : '&#9776;';
    }

    button.addEventListener('click', function () {
        setOpen(!header.classList.contains('nav-open'));
    });

    // Close with Escape, or by tapping anywhere outside the header.
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });
    document.addEventListener('click', function (e) {
        if (!header.contains(e.target)) setOpen(false);
    });
})();
