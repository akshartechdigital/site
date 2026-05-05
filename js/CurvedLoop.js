/**
 * CurvedLoop.js - Vanilla JS port of React Bits CurvedLoop
 */
class CurvedLoop {
  constructor(container, options = {}) {
    this.container = container;
    this.marqueeText = options.marqueeText || '';
    this.speed = options.speed || 2;
    this.curveAmount = options.curveAmount || 400;
    this.direction = options.direction || 'left';
    this.interactive = options.interactive !== undefined ? options.interactive : true;
    this.className = options.className || '';

    this.spacing = 0;
    this.offset = 0;
    this.isDragging = false;
    this.lastX = 0;
    this.velocity = 0;
    this.currentDirection = this.direction;

    this.init();
  }

  init() {
    const uid = Math.random().toString(36).substring(2, 9);
    const pathId = `curve-${uid}`;
    const pathD = `M-100,40 Q500,${40 + this.curveAmount} 1540,40`;

    const text = (this.marqueeText.replace(/\s+$/, '') || '') + '\u00A0';
    
    this.container.innerHTML = `
      <div class="curved-loop-jacket">
        <svg class="curved-loop-svg" viewBox="0 0 1440 120">
          <text class="measure-text" xmlSpace="preserve" style="visibility: hidden; opacity: 0; pointer-events: none; font-weight:bold;">
            ${text}
          </text>
          <defs>
            <path id="${pathId}" d="${pathD}" fill="none" stroke="transparent" />
          </defs>
          <text font-weight="bold" xmlSpace="preserve" class="curved-loop-text ${this.className}">
            <textPath id="text-path-${uid}" href="#${pathId}" startOffset="0" xmlSpace="preserve">
              ${text}
            </textPath>
          </text>
        </svg>
      </div>
    `;

    this.jacket = this.container.querySelector('.curved-loop-jacket');
    this.svg = this.container.querySelector('.curved-loop-svg');
    this.measureText = this.container.querySelector('.measure-text');
    this.textPath = this.container.querySelector(`#text-path-${uid}`);

    // Wait for fonts/rendering
    setTimeout(() => this.calculateSpacing(text), 50);
  }

  calculateSpacing(textFragment) {
    this.spacing = this.measureText.getComputedTextLength();
    if (this.spacing === 0) return;

    // Fill the path
    const repeatCount = Math.ceil(3000 / this.spacing) + 2;
    this.textPath.textContent = Array(repeatCount).fill(textFragment).join('');
    
    this.offset = -this.spacing;
    this.textPath.setAttribute('startOffset', this.offset + 'px');

    this.startAnimation();
    if (this.interactive) this.addEvents();
  }

  startAnimation() {
    const step = () => {
      if (!this.isDragging) {
        const delta = this.currentDirection === 'right' ? this.speed : -this.speed;
        this.offset += delta;

        const wrapPoint = this.spacing;
        if (this.offset <= -wrapPoint) this.offset += wrapPoint;
        if (this.offset > 0) this.offset -= wrapPoint;

        this.textPath.setAttribute('startOffset', this.offset + 'px');
      }
      this.animationFrame = requestAnimationFrame(step);
    };
    this.animationFrame = requestAnimationFrame(step);
  }

  addEvents() {
    this.jacket.style.pointerEvents = 'all';
    
    const onDown = (e) => {
      this.isDragging = true;
      this.lastX = e.clientX || (e.touches && e.touches[0].clientX);
      this.velocity = 0;
    };

    const onMove = (e) => {
      if (!this.isDragging) return;
      const x = e.clientX || (e.touches && e.touches[0].clientX);
      const dx = x - this.lastX;
      this.lastX = x;
      this.velocity = dx;

      this.offset += dx;
      const wrapPoint = this.spacing;
      if (this.offset <= -wrapPoint) this.offset += wrapPoint;
      if (this.offset > 0) this.offset -= wrapPoint;

      this.textPath.setAttribute('startOffset', this.offset + 'px');
    };

    const onUp = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      if (Math.abs(this.velocity) > 0.1) {
        this.currentDirection = this.velocity > 0 ? 'right' : 'left';
      }
    };

    this.jacket.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    this.jacket.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
  }

  destroy() {
    cancelAnimationFrame(this.animationFrame);
  }
}

// Global initialization helper
window.initCurvedLoop = (selector, options) => {
  const container = document.querySelector(selector);
  if (container) return new CurvedLoop(container, options);
};
