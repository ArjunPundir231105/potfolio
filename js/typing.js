/* ==========================================================================
   ARJUN PUNDIR - TYPEWRITER EFFECT
   Dynamic Rotating Specialization Titles
   ========================================================================== */

(function () {
  const phrases = [
    "Full-Stack Developer",
    "Microservices & Cloud Architect",
    "Real-Time WebRTC & Socket.IO Dev",
    "B.Tech CSE @ IIIT Ranchi",
    "Competitive Programmer (200+ Solved)"
  ];

  const targetEl = document.getElementById("typewriter-text");
  if (!targetEl) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 90;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      targetEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 45;
    } else {
      targetEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause at complete phrase
      typeSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  // Start after brief initial pause
  setTimeout(type, 800);
})();
