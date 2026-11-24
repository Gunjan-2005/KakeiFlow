// main.js — students will add JavaScript here as features are built

// ------------------------------------------------------------------ //
// Landing page: "See how it works" video modal                        //
// ------------------------------------------------------------------ //

(function () {
    var openBtn = document.getElementById('open-video-modal');
    var modal = document.getElementById('video-modal');

    // Only runs on pages that have the modal (the landing page).
    if (!openBtn || !modal) return;

    var frame = modal.querySelector('iframe');
    var closeBtn = modal.querySelector('.video-modal-close');

    function openModal(event) {
        event.preventDefault();
        // Load the video only now, so nothing is fetched until it is wanted.
        frame.src = openBtn.getAttribute('data-video-src') + '?autoplay=1&rel=0';
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function closeModal() {
        if (modal.hidden) return;
        modal.hidden = true;
        // Unloading the iframe is what actually stops the video.
        frame.src = 'about:blank';
        document.body.style.overflow = '';
        openBtn.focus();
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    // Click on the dark backdrop (not on the video box) closes the modal.
    modal.addEventListener('click', function (event) {
        if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeModal();
    });
})();
