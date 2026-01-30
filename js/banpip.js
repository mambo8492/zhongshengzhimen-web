document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('bg-video');
    
    if (video) {
        video.disablePictureInPicture = true;
        video.disableRemotePlayback = true;
        
        video.addEventListener('enterpictureinpicture', function(e) {
            e.preventDefault();
            return false;
        });
        
        video.addEventListener('leavepictureinpicture', function(e) {
            console.log('Picture-in-Picture mode left');
        });
    }
    
    if ('pictureInPictureEnabled' in document) {
        document.addEventListener('pointerdown', function(e) {
            if (e.target.tagName === 'VIDEO') {
                e.target.disablePictureInPicture = true;
            }
        }, true);
    }
});