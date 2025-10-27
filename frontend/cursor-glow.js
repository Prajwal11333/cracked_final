// Cursor Glow Effect
document.addEventListener('DOMContentLoaded', function() {
  // Create cursor glow element
  const cursorGlow = document.createElement('div');
  cursorGlow.className = 'cursor-glow';
  document.body.appendChild(cursorGlow);

  // Create cursor trails
  const trails = [];
  const trailCount = 8;
  
  for (let i = 0; i < trailCount; i++) {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    document.body.appendChild(trail);
    trails.push({
      element: trail,
      x: 0,
      y: 0
    });
  }

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  // Update mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor following animation
  function animateCursor() {
    // Smooth lerp (linear interpolation)
    const speed = 0.15;
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;

    // Update main cursor glow
    cursorGlow.style.left = cursorX + 'px';
    cursorGlow.style.top = cursorY + 'px';

    // Update trails with delay
    trails.forEach((trail, index) => {
      const delay = (index + 1) * 0.05;
      trail.x += (cursorX - trail.x) * (speed - delay);
      trail.y += (cursorY - trail.y) * (speed - delay);
      
      trail.element.style.left = trail.x + 'px';
      trail.element.style.top = trail.y + 'px';
      trail.element.style.opacity = 1 - (index / trailCount);
    });

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Add hover effect for interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .btn, .nav-link, .card-link, .action-button');
  
  interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursorGlow.classList.add('hover');
    });
    
    element.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('hover');
    });
  });

  // Hide cursor glow when mouse leaves window
  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
    trails.forEach(trail => {
      trail.element.style.opacity = '0';
    });
  });

  document.addEventListener('mouseenter', () => {
    cursorGlow.style.opacity = '1';
  });

  // Disable on mobile devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    cursorGlow.style.display = 'none';
    trails.forEach(trail => {
      trail.element.style.display = 'none';
    });
    document.body.style.cursor = 'auto';
  }
});