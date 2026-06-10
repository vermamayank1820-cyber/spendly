// main.js — students will add JavaScript here as features are built

document.addEventListener('DOMContentLoaded', function () {
    var trigger = document.getElementById('how-it-works-btn');
    var modal = document.getElementById('how-it-works-modal');

    if (!trigger || !modal) return;

    var iframe = document.getElementById('how-it-works-iframe');
    var closeBtn = document.getElementById('how-it-works-close');
    var videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ';

    function openModal() {
        iframe.src = videoUrl + '?autoplay=1';
        modal.hidden = false;
    }

    function closeModal() {
        modal.hidden = true;
        iframe.src = '';
    }

    trigger.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
});
