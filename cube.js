const cube = document.querySelector('.cube');
let x = -20;
let y = 20;

function animate() {
  x += 0.3;
  y += 0.4;
  cube.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
  requestAnimationFrame(animate);
}

animate();
