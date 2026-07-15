/**
 * js/animations.js - High Visibility Version
 */

class BackgroundAnimation {
    constructor() {
        this.icons = ['📚', '🎓', '📝', '💡', '📖', '🖋️', '🧪', '💻'];
        this.init();
    }

    init() {
        // 1. Force Body and HTML to be transparent so we can see the background
        document.documentElement.style.background = "#f1f5f9"; 
        document.body.style.background = "transparent";

        // 2. Create the Background Container
        const bg = document.createElement('div');
        bg.id = 'dynamic-background';
        Object.assign(bg.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100vw',
            height: '100vh',
            zIndex: '-999', // Way in the back
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            pointerEvents: 'none'
        });

        // 3. Add CSS Animations directly via JS to ensure they exist
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatIcon {
                0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(100px, -100vh) rotate(360deg); opacity: 0; }
            }
            .floating-book {
                position: absolute;
                font-size: 30px;
                color: rgba(99, 102, 241, 0.2);
                animation: floatIcon linear infinite;
                user-select: none;
            }
        `;
        document.head.appendChild(style);

        // 4. Create 25 icons
        for (let i = 0; i < 25; i++) {
            this.createIcon(bg);
        }

        document.body.prepend(bg);
    }

    createIcon(parent) {
        const icon = document.createElement('div');
        icon.className = 'floating-book';
        icon.innerText = this.icons[Math.floor(Math.random() * this.icons.length)];
        
        // Random horizontal start position
        icon.style.left = Math.random() * 100 + 'vw';
        // Start below the screen
        icon.style.top = (Math.random() * 100 + 100) + 'vh';
        
        // Random duration and delay
        const duration = Math.random() * 15 + 10; // 10s to 25s
        const delay = Math.random() * 20;
        icon.style.animationDuration = duration + 's';
        icon.style.animationDelay = delay + 's';
        
        // Random size
        icon.style.fontSize = (Math.random() * 20 + 20) + 'px';
        icon.style.opacity = '0';

        parent.appendChild(icon);
    }
}

// Ensure it runs
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    new BackgroundAnimation();
} else {
    document.addEventListener('DOMContentLoaded', () => new BackgroundAnimation());
}