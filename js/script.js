(function () {
  const dumplings = document.querySelectorAll('.dumpling');
  const cat = document.querySelector('.cat');
  const catWrapper = document.querySelector('.cat-wrapper');
  const finalMessageWrapper = document.querySelector('.final-message-wrapper');
  const container = document.querySelector('.frame-container');
  const restartBtn = document.querySelector('.restart-btn');

  let eatenCount = 0;
  const total = dumplings.length;

  const MOVE_MS = 220;
  const CHOMP_MS = 280;
  const RETURN_MS = 220;

  var munchSound = null;


  function playChompSound() {
    try {
      if (!munchSound) {
        munchSound = new Audio('assets/images/sound/num.mp3');
        munchSound.volume = 0.6;
      }
      munchSound.currentTime = 0;
      munchSound.play().catch(function(e) {});
    } catch (e) {}
  }

  function triggerChomp() {
    if (!cat) return;
    cat.classList.remove('chomp');
    void cat.offsetWidth;
    cat.classList.add('chomp');
    setTimeout(function () {
      cat.classList.remove('chomp');
    }, CHOMP_MS);
  }

  function moveCatToDumpling(dumpling, onArrive) {
    if (!container || !catWrapper) {
      onArrive();
      return;
    }
    var cRect = container.getBoundingClientRect();
    var dRect = dumpling.getBoundingClientRect();
    var catRect = catWrapper.getBoundingClientRect();

    var targetX = dRect.left + dRect.width / 2 - cRect.left;
    var targetY = dRect.top + dRect.height / 2 - cRect.top;
    var currentX = catRect.left + catRect.width / 2 - cRect.left;
    var currentY = catRect.top + catRect.height / 2 - cRect.top;

    var tx = targetX - currentX;
    var ty = targetY - currentY;

    catWrapper.style.setProperty('--tx', tx + 'px');
    catWrapper.style.setProperty('--ty', ty + 'px');
    catWrapper.classList.add('going-to-dumpling');

    setTimeout(onArrive, MOVE_MS);
  }

  function resetCatPosition() {
    catWrapper.style.setProperty('--tx', '0');
    catWrapper.style.setProperty('--ty', '0');
    catWrapper.classList.remove('going-to-dumpling');
  }

  function createConfetti() {
    const container = document.querySelector('.confetti-container');
    const symbols = ['🌸','🌹','ﾒ૦ﾒ૦', '💖', '🌹', '💗', '💮', '💘',]; // double hearts
  
    for (let i = 0; i < 40; i++) {
      const piece = document.createElement('div');
      piece.classList.add('confetti-piece');
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  
      // Depth: smaller = farther, larger = closer
      const scale = 0.4 + Math.random() * 1.0; // 0.5–1.5
      piece.style.setProperty('--startS', scale);
      piece.style.setProperty('--endS', scale);
  
      // Side drift
      const driftX = (Math.random() * 100 - 50) * scale; // larger petals drift more
      piece.style.setProperty('--startX', 0);
      piece.style.setProperty('--endX', driftX + 'px');
  
      // Rotation
      const startR = Math.random() * 360;
      const endR = startR + (Math.random() * 360);
      piece.style.setProperty('--startR', startR + 'deg');
      piece.style.setProperty('--endR', endR + 'deg');
  
      // Random left starting position
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.fontSize = 14 + scale * 16 + 'px'; // larger = closer = bigger font
  
      // Fall duration based on scale: smaller/farther = slower
      const duration = 5 + (1 - scale) * 5; // range: 5–10s
      piece.style.animation = `driftFall ${duration}s linear forwards`;
  
      // End vertical position
      piece.style.setProperty('--endY', '90vh');
  
      container.appendChild(piece);
  
      piece.addEventListener('animationend', () => {
        piece.classList.add('settled');
      });
    }
  }
  
  dumplings.forEach(function (dumpling) {
    dumpling.addEventListener('click', function () {
      if (dumpling.classList.contains('eaten')) return;

      moveCatToDumpling(dumpling, function () {
        triggerChomp();
        dumpling.classList.add('eaten');
        playChompSound();
        eatenCount += 1;

        setTimeout(function () {
          resetCatPosition();

          setTimeout(function () {
            if (eatenCount === total) {
              finalMessageWrapper.classList.remove('hidden');
              restartBtn.classList.remove('hidden');
              cat.src = 'assets/images/heart_cat2.png';
              cat.alt = 'Cat with heart';
              cat.classList.add('reveal-heart');
              setTimeout(function () {
                cat.classList.remove('reveal-heart');
              }, 600);
            }
          }, RETURN_MS);
        }, CHOMP_MS);
      });
    });
  });

  function restartGame(){
    eatenCount = 0;

    dumplings.forEach(function (dumpling){
      dumpling.classList.remove('eaten');
    });

    finalMessageWrapper.classList.add('hidden');
    restartBtn.classList.add('hidden');

    cat.src = 'assets/images/angry_cat.png';
    cat.alt = 'Cat';

    cat.classList.remove('reveal-heart');
    resetCatPosition();
  }

  if(restartBtn){
    restartBtn.addEventListener('click', restartGame);
  }
  createConfetti(); 
  setInterval(createConfetti, 9000);
})();
