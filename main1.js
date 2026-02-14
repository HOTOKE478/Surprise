onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };

// Create floating hearts
function createFloatingHeart() {
  const heart = document.createElement('div');
  heart.classList.add('floating-heart');
  heart.innerHTML = '❤️';
  
  // Random horizontal position
  const randomX = Math.random() * window.innerWidth;
  heart.style.left = randomX + 'px';
  heart.style.bottom = '-50px';
  
  // Random animation variation
  const heartTypes = ['heart-1', 'heart-2', 'heart-3', 'heart-4', 'heart-5'];
  heart.classList.add(heartTypes[Math.floor(Math.random() * heartTypes.length)]);
  
  document.body.appendChild(heart);
  
  // Remove element after animation completes
  setTimeout(() => {
    heart.remove();
  }, 8000);
}

// Create hearts at regular intervals
setInterval(createFloatingHeart, 800);

// Get all heart elements
const hearts = document.querySelectorAll('.heart');