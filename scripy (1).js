// Переключатель вида
document.addEventListener('DOMContentLoaded', () => {
    const switchButtons = document.querySelectorAll('.switcher-btn');

    // Изначально выставляем стандартное разрешение
    document.body.classList.add('desktop-view');

    switchButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const newView = btn.getAttribute('data-type');

            // Удаляем старую активную кнопку
            switchButtons.forEach(b => b.classList.remove('active'));

            // Выбираем новую активную кнопку
            btn.classList.add('active');

            // Удаляем старые классы и добавляем новый
            document.body.classList.remove('desktop-view', 'mobile-view', 'tablet-view');
            document.body.classList.add(newView + '-view');
        });
    });
});