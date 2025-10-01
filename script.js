// Rain Animation Controller
class RainController {
    constructor() {
        this.isSpeedUp = false;
        this.rainScene = document.getElementById('rainScene');
        this.speedText = document.getElementById('speedText');
        this.speedLevel = document.getElementById('speedLevel');
        this.raindrops = this.rainScene.querySelectorAll('#raindrops path');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateSpeedIndicator();
    }
    
    setupEventListeners() {
        // Spacebar press and release events
        document.addEventListener('keydown', (event) => {
            if (event.code === 'Space') {
                event.preventDefault();
                this.speedUpRain();
            }
        });
        
        document.addEventListener('keyup', (event) => {
            if (event.code === 'Space') {
                event.preventDefault();
                this.normalSpeedRain();
            }
        });
        
        // Touch events for mobile devices
        this.rainScene.addEventListener('touchstart', (event) => {
            event.preventDefault();
            this.speedUpRain();
        });
        
        this.rainScene.addEventListener('touchend', (event) => {
            event.preventDefault();
            this.normalSpeedRain();
        });
        
        // Click events for mouse interaction
        this.rainScene.addEventListener('mousedown', (event) => {
            this.speedUpRain();
        });
        
        this.rainScene.addEventListener('mouseup', (event) => {
            this.normalSpeedRain();
        });
        
        // Prevent context menu on right click
        this.rainScene.addEventListener('contextmenu', (event) => {
            event.preventDefault();
        });
    }
    
    speedUpRain() {
        if (!this.isSpeedUp) {
            this.isSpeedUp = true;
            this.rainScene.classList.add('fast-rain');
            this.updateSpeedIndicator();
        }
    }
    
    normalSpeedRain() {
        if (this.isSpeedUp) {
            this.isSpeedUp = false;
            this.rainScene.classList.remove('fast-rain');
            this.updateSpeedIndicator();
        }
    }
    
    updateSpeedIndicator() {
        if (this.isSpeedUp) {
            this.speedText.textContent = 'Fast Speed (3x)';
            this.speedLevel.classList.add('fast');
        } else {
            this.speedText.textContent = 'Normal Speed';
            this.speedLevel.classList.remove('fast');
        }
    }
}

// Additional Animation Enhancements
class AnimationEnhancer {
    constructor() {
        this.raindrops = document.querySelectorAll('.raindrop');
        this.init();
    }
    
    init() {
        this.addRandomVariations();
        this.setupIntersectionObserver();
    }
    
    addRandomVariations() {
        // Add slight random variations to make rain look more natural
        this.raindrops.forEach((drop, index) => {
            const randomDelay = Math.random() * 0.5;
            const randomDuration = 3 + (Math.random() * 1);
            
            drop.style.setProperty('--random-delay', `${randomDelay}s`);
            drop.style.setProperty('--random-duration', `${randomDuration}s`);
            
            // Add slight horizontal movement
            const randomOffset = (Math.random() - 0.5) * 20;
            drop.style.setProperty('--horizontal-offset', `${randomOffset}px`);
        });
    }
    
    setupIntersectionObserver() {
        // Optimize performance by pausing animations when not visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                } else {
                    entry.target.style.animationPlayState = 'paused';
                }
            });
        });
        
        this.raindrops.forEach(drop => {
            observer.observe(drop);
        });
    }
}

// Sound Effects (optional - commented out but ready to use)
class SoundController {
    constructor() {
        this.isEnabled = false; // Set to true to enable sounds
        this.audioContext = null;
        this.init();
    }
    
    init() {
        if (this.isEnabled && (window.AudioContext || window.webkitAudioContext)) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }
    
    playRainSound() {
        if (!this.isEnabled || !this.audioContext) return;
        
        // Create a simple rain-like sound using Web Audio API
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(100 + Math.random() * 200, this.audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }
}

// Utility Functions
const utils = {
    // Add ripple effect when raindrops "hit" the ground
    createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 10px;
            height: 10px;
            border: 2px solid rgba(164, 209, 236, 0.6);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            animation: rippleEffect 0.6s ease-out forwards;
        `;
        
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    },
    
    // Add CSS for ripple effect
    addRippleCSS() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rippleEffect {
                0% {
                    transform: translate(-50%, -50%) scale(0);
                    opacity: 1;
                }
                100% {
                    transform: translate(-50%, -50%) scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
};

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing rain animation...');
    
    // Initialize main controllers
    const rainController = new RainController();
    const animationEnhancer = new AnimationEnhancer();
    const soundController = new SoundController();
    
    // Add utility CSS
    utils.addRippleCSS();
    
    // Welcome message
    setTimeout(() => {
        console.log('Rain animation ready! Press spacebar to speed up the rain.');
    }, 1000);
    
    // Add some interactive features
    const rainScene = document.getElementById('rainScene');
    rainScene.addEventListener('click', (event) => {
        const rect = rainScene.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        utils.createRipple(x + rect.left, y + rect.top);
    });
});

// Handle page visibility changes to optimize performance
document.addEventListener('visibilitychange', () => {
    const raindrops = document.querySelectorAll('.raindrop');
    raindrops.forEach(drop => {
        if (document.hidden) {
            drop.style.animationPlayState = 'paused';
        } else {
            drop.style.animationPlayState = 'running';
        }
    });
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RainController, AnimationEnhancer, SoundController, utils };
}