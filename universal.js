let highestZ = 1;

class Paper {
  holdingPaper = false;
  startX = 0;
  startY = 0;
  moveX = 0;
  moveY = 0;
  prevX = 0;
  prevY = 0;
  velX = 0;
  velY = 0;
  rotation = Math.random() * 30 - 15;
  currentPaperX = 0;
  currentPaperY = 0;
  rotating = false;

  init(paper) {
    const onMove = (x, y) => {
      if(!this.rotating) {
        this.moveX = x;
        this.moveY = y;
        this.velX = this.moveX - this.prevX;
        this.velY = this.moveY - this.prevY;
      }
        
      const dirX = x - this.startX;
      const dirY = y - this.startY;
      const dirLength = Math.sqrt(dirX*dirX+dirY*dirY);
      const dirNormalizedX = dirX / dirLength;
      const dirNormalizedY = dirY / dirLength;

      const angle = Math.atan2(dirNormalizedY, dirNormalizedX);
      let degrees = 180 * angle / Math.PI;
      degrees = (360 + Math.round(degrees)) % 360;
      if(this.rotating) {
        this.rotation = degrees;
      }

      if(this.holdingPaper) {
        if(!this.rotating) {
          this.currentPaperX += this.velX;
          this.currentPaperY += this.velY;
        }
        this.prevX = this.moveX;
        this.prevY = this.moveY;

        paper.style.transform = `translateX(${this.currentPaperX}px) translateY(${this.currentPaperY}px) rotateZ(${this.rotation}deg)`;
      }
    }

    const onDown = (x, y, isRightClick) => {
      if(this.holdingPaper) return; 
      this.holdingPaper = true;
      paper.style.zIndex = highestZ;
      highestZ += 1;
      
      if(!isRightClick) {
        this.startX = x;
        this.startY = y;
        this.prevX = x;
        this.prevY = y;
      } else {
        this.rotating = true;
      }
    }

    const onUp = () => {
      this.holdingPaper = false;
      this.rotating = false;
    }

    // Mouse Events
    document.addEventListener('mousemove', (e) => {
      onMove(e.clientX, e.clientY);
    });

    paper.addEventListener('mousedown', (e) => {
      if (e.target.tagName.toLowerCase() !== 'img') {
        e.preventDefault(); // Prevent text selection/dragging
      }
      onDown(e.clientX, e.clientY, e.button === 2);
    });

    window.addEventListener('mouseup', () => {
      onUp();
    });

    // Touch Events
    paper.addEventListener('touchmove', (e) => {
      e.preventDefault(); // Prevent scrolling
      onMove(e.touches[0].clientX, e.touches[0].clientY);
    }, {passive: false});

    paper.addEventListener('touchstart', (e) => {
      onDown(e.touches[0].clientX, e.touches[0].clientY, false);
    });

    window.addEventListener('touchend', () => {
      onUp();
    });

    // For two-finger rotation on touch screens
    paper.addEventListener('gesturestart', (e) => {
      e.preventDefault();
      this.rotating = true;
    });

    paper.addEventListener('gestureend', () => {
      this.rotating = false;
    });
  }
}

const papers = Array.from(document.querySelectorAll('.paper'));
papers.forEach(paper => {
  const p = new Paper();
  p.init(paper);
});