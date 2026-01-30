function playShowSound() {
    const showAudio = new Audio('music/show.mp3');
    showAudio.preload = 'auto';
    
    const playPromise = showAudio.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log('Show sound play failed:', error);
            showAudio.currentTime = 0;
            
            setTimeout(() => {
                showAudio.play().catch(e => {
                    console.log('Retry failed:', e);
                    showAudio.currentTime = 0;
                    
                    setTimeout(() => {
                        showAudio.play().catch(e => console.log('Final retry failed:', e));
                    }, 100);
                });
            }, 100);
        });
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const video = document.getElementById('bg-video');
    const rectangle = document.querySelector('.rounded-rectangle');

    if (rectangle) {
        rectangle.style.opacity = '0';
        rectangle.style.transform = 'translate(-50%, -50%) scale(0.5)';
        rectangle.style.position = 'fixed';
        rectangle.style.top = '50%';
        rectangle.style.left = '50%';
        rectangle.style.transformOrigin = 'center center';
    }

    if (video) {
        video.addEventListener('ended', function () {
            video.style.display = 'none';

            if (rectangle) {
                rectangle.style.transition = 'none';
                rectangle.style.opacity = '0';
                rectangle.style.transform = 'translate(-50%, -50%) scale(0.5)';

                void rectangle.offsetWidth;

                rectangle.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease';
                rectangle.style.opacity = '1';
                rectangle.style.transform = 'translate(-50%, -50%) scale(1.05)';
                
                playShowSound();

                setTimeout(() => {
                    rectangle.style.transform = 'translate(-50%, -50%) scale(1)';
                }, 300);
            }
        });
        
        if (video.readyState >= 4 && video.currentTime === video.duration) {
            video.dispatchEvent(new Event('ended'));
        }
    }
});