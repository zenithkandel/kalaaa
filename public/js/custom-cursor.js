// Custom cursor functionality
document.addEventListener('DOMContentLoaded', function() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(function() {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });
        
        // Hide default cursor when custom cursor is active
        document.body.style.cursor = 'none';
        
        // Hovering effect on clickable elements
        const clickableElements = document.querySelectorAll('a, button, .filter-btn, .art-card, input[type="submit"]');
        
        clickableElements.forEach(el => {
            el.addEventListener('mouseenter', function() {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.backgroundColor = 'rgba(126, 87, 194, 0.5)';
            });
            
            el.addEventListener('mouseleave', function() {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.backgroundColor = 'rgba(94, 53, 177, 0.7)';
            });
        });
        
        // Handle cursor hiding when mouse leaves window
        document.addEventListener('mouseout', function(e) {
            if (e.relatedTarget === null) {
                cursor.style.opacity = '0';
                cursorFollower.style.opacity = '0';
            }
        });
        
        document.addEventListener('mouseover', function() {
            cursor.style.opacity = '1';
            cursorFollower.style.opacity = '1';
        });
        
        // Detect device type and disable custom cursor on touch devices
        const isTouchDevice = () => {
            return (('ontouchstart' in window) ||
                    (navigator.maxTouchPoints > 0) ||
                    (navigator.msMaxTouchPoints > 0));
        };
        
        if (isTouchDevice()) {
            cursor.style.display = 'none';
            cursorFollower.style.display = 'none';
            document.body.style.cursor = 'auto';
        }
    }
});
