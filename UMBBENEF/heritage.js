class VideoPlayer {
    constructor(videoCard) {
        this.video = videoCard.querySelector('.brand-video');
        this.playPauseBtn = videoCard.querySelector('.play-pause');
        this.progressBar = videoCard.querySelector('.progress-bar');
        this.soundBtn = videoCard.querySelector('.sound-btn');
        this.timeDisplay = videoCard.querySelector('.time');
        this.videoCard = videoCard;
        this.videoOverlay = videoCard.querySelector('.video-overlay');
        this.videoControls = videoCard.querySelector('.video-controls');
        
        // Таймеры для скрытия контролов
        this.controlsTimeout = null;
        this.isControlsVisible = true;
        
        this.createVolumeControls();
        this.createFullscreenButton();
        
        this.init();
    }
    
    createVolumeControls() {
        this.volumeContainer = document.createElement('div');
        this.volumeContainer.className = 'volume-controls';
        
        this.volumeSlider = document.createElement('input');
        this.volumeSlider.type = 'range';
        this.volumeSlider.className = 'volume-slider';
        this.volumeSlider.min = '0';
        this.volumeSlider.max = '1';
        this.volumeSlider.step = '0.1';
        this.volumeSlider.value = '1';
        
        this.volumeContainer.appendChild(this.soundBtn);
        this.volumeContainer.appendChild(this.volumeSlider);
        
        this.progressBar.parentNode.insertBefore(this.volumeContainer, this.progressBar.nextSibling);
    }
    
    createFullscreenButton() {
        this.fullscreenBtn = document.createElement('button');
        this.fullscreenBtn.className = 'control-btn fullscreen-btn';
        this.fullscreenBtn.innerHTML = '⛶';
        this.fullscreenBtn.title = 'Полный экран';
        
        this.videoCard.querySelector('.video-controls').appendChild(this.fullscreenBtn);
    }
    
    init() {
        this.video.addEventListener('loadedmetadata', () => {
            this.updateTime();
        });
        
        this.video.addEventListener('timeupdate', () => {
            this.updateProgress();
            this.updateTime();
        });
        
        this.video.addEventListener('volumechange', () => {
            this.updateVolumeUI();
        });
        
        this.video.addEventListener('play', () => {
            this.videoCard.classList.add('playing');
            this.startControlsTimer();
        });
        
        this.video.addEventListener('pause', () => {
            this.showControls(); // При паузе показываем контролы
        });
        
        this.playPauseBtn.addEventListener('click', () => {
            this.togglePlay();
        });
        
        this.progressBar.addEventListener('input', () => {
            this.seek();
            this.showControlsTemporary(); // Показываем при перемотке
        });
        
        this.volumeSlider.addEventListener('input', () => {
            this.video.volume = this.volumeSlider.value;
            this.showControlsTemporary(); // Показываем при изменении громкости
        });
        
        this.fullscreenBtn.addEventListener('click', () => {
            this.toggleFullscreen();
        });
        
        // Обработчики движения мыши
        this.videoCard.addEventListener('mousemove', () => {
            this.showControlsTemporary();
        });
        
        this.videoCard.addEventListener('mouseleave', () => {
            this.startControlsTimer();
        });
        
        // Двойной клик для полноэкранного режима
        this.video.addEventListener('dblclick', () => {
            this.toggleFullscreen();
        });
        
        // Клик по видео для play/pause
        this.video.addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePlay();
        });
        
        // Клик по превью (оверлею)
        this.videoOverlay.addEventListener('click', () => {
            this.togglePlay();
        });
        
        // Полноэкранные события
        this.videoCard.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) {
                this.videoCard.classList.remove('fullscreen');
            }
        });
        
        this.updateVolumeUI();
    }
    
    showControls() {
        this.isControlsVisible = true;
        this.videoControls.classList.remove('hidden');
        if (this.videoCard.classList.contains('playing')) {
            this.videoOverlay.classList.add('hidden');
        }
    }
    
    hideControls() {
        if (this.video.paused) return; // Не скрываем при паузе
        
        this.isControlsVisible = false;
        this.videoControls.classList.add('hidden');
        if (this.videoCard.classList.contains('playing')) {
            this.videoOverlay.classList.add('hidden');
        }
    }
    
    showControlsTemporary() {
        this.showControls();
        this.startControlsTimer();
    }
    
    startControlsTimer() {
        clearTimeout(this.controlsTimeout);
        this.controlsTimeout = setTimeout(() => {
            this.hideControls();
        }, 3000); // 3 секунды бездействия
    }
    
    togglePlay() {
        if (this.video.paused) {
            this.video.play();
            this.playPauseBtn.textContent = '❚❚';
            this.startControlsTimer();
        } else {
            this.video.pause();
            this.playPauseBtn.textContent = '▶';
            this.showControls(); // При паузе показываем контролы
        }
    }
    
    updateProgress() {
        const percent = (this.video.currentTime / this.video.duration) * 100;
        this.progressBar.value = percent;
    }
    
    seek() {
        const time = (this.progressBar.value / 100) * this.video.duration;
        this.video.currentTime = time;
    }
    
    updateTime() {
        const current = this.formatTime(this.video.currentTime);
        const duration = this.formatTime(this.video.duration);
        this.timeDisplay.textContent = `${current} / ${duration}`;
    }
    
    updateVolumeUI() {
        this.volumeSlider.value = this.video.volume;
        this.soundBtn.textContent = this.video.volume === 0 ? '🔇' : 
                                  this.video.volume < 0.5 ? '🔈' : '🔊';
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.videoCard.requestFullscreen().catch(err => {
                console.log(`Ошибка полноэкранного режима: ${err.message}`);
            });
            this.videoCard.classList.add('fullscreen');
        } else {
            document.exitFullscreen();
            this.videoCard.classList.remove('fullscreen');
        }
        this.showControlsTemporary();
    }
    
    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// Инициализация видеоплееров
document.addEventListener('DOMContentLoaded', () => {
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        new VideoPlayer(card);
    });
});