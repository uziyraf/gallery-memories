document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('videoPlayer');
    const frame = document.getElementById('videoFrame');
    const playBtn = document.getElementById('videoPlayBtn');
    if (!video || !playBtn) return;

    function playVideo() {
        video.play().catch((error) => {
            console.error('Gagal memutar video:', error);
        });
    }

    playBtn.addEventListener('click', playVideo);

    video.addEventListener('play', () => {
        frame.classList.add('playing');
    });

    video.addEventListener('pause', () => {
        frame.classList.remove('playing');
    });

    video.addEventListener('ended', () => {
        frame.classList.remove('playing');
    });
});
