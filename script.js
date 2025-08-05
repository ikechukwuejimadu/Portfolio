// Cursor Trail
const cursor = document.querySelector('.cursor-fx');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// Mobile Menu
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
burger.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Typing Effect
const text = "Social Media Strategist | Executive Support | Digital Innovator";
const typingText = document.getElementById('typing-text');
let i = 0;
function type() {
  if (i < text.length) {
    typingText.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 80);
  }
}
document.addEventListener('DOMContentLoaded', type);

// Scroll Reveal
ScrollReveal().reveal('.section', { delay: 200, opacity: 0, distance: '50px', interval: 100 });

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
  document.documentElement.classList.toggle('dark');
  const isLight = document.documentElement.classList.contains('light');
  themeToggle.innerHTML = `<i class="fas fa-${isLight ? 'moon' : 'circle'}"></i>`;
});

// Voice Navigation
const voiceBtn = document.getElementById('voice-btn');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';

  voiceBtn.addEventListener('click', () => {
    recognition.start();
    voiceBtn.innerHTML = '<i class="fas fa-slash"></i>';
  });

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    if (transcript.includes('home') || transcript.includes('start')) window.location.hash = '#home';
    else if (transcript.includes('about')) window.location.hash = '#about';
    else if (transcript.includes('experience') || transcript.includes('work')) window.location.hash = '#experience';
    else if (transcript.includes('skills')) window.location.hash = '#skills';
    else if (transcript.includes('contact')) window.location.hash = '#contact';
    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
  };

  recognition.onerror = () => {
    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    alert('Voice recognition failed. Please try again.');
  };
} else {
  voiceBtn.style.display = 'none';
}

// 3D Avatar (Three.js)
function init3DAvatar() {
  const container = document.getElementById('avatar-container');
  const width = container.clientWidth;
  const height = container.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  // Create a simple head (sphere)
  const geometry = new THREE.SphereGeometry(1, 32, 32);
  const material = new THREE.MeshPhongMaterial({ color: 0x00f3ff, emissive: 0x003366, shininess: 100 });
  const sphere = new THREE.Mesh(geometry, material);
  scene.add(sphere);

  // Add lights
  const light1 = new THREE.DirectionalLight(0x00f3ff, 1);
  light1.position.set(1, 1, 1);
  scene.add(light1);

  const light2 = new THREE.DirectionalLight(0x7a00ff, 0.8);
  light2.position.set(-1, -1, 1);
  scene.add(light2);

  camera.position.z = 3;

  function animate() {
    requestAnimationFrame(animate);
    sphere.rotation.y += 0.01;
    renderer.render(scene, camera);
  }
  animate();
}
window.addEventListener('load', init3DAvatar);

// SVG Animated Chart
function drawChart() {
  const svg = document.getElementById('growth-chart');
  const width = svg.clientWidth;
  const height = 200;
  const data = [0, 10, 40, 60, 100, 200]; // Follower growth

  const xStep = width / (data.length - 1);
  let path = `M 0 ${height}`;
  data.forEach((d, i) => {
    path += ` L ${i * xStep} ${height - (d / 250) * height}`;
  });

  const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
  line.setAttribute("d", path);
  line.setAttribute("stroke", "#00f3ff");
  line.setAttribute("stroke-width", "3");
  line.setAttribute("fill", "none");
  line.setAttribute("opacity", "0");
  svg.appendChild(line);

  // Animate
  setTimeout(() => {
    line.setAttribute("opacity", "1");
    line.style.transition = "all 2s ease";
  }, 500);
}
window.addEventListener('load', drawChart);

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Particles
particlesJS('particles-js', {
  particles: { number: { value: 80 }, color: { value: "#00f3ff" }, shape: { type: "circle" },
    opacity: { value: 0.5, random: true }, size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: "#0099cc", opacity: 0.2, width: 1 },
    move: { enable: true, speed: 1.5, direction: "none", random: true, straight: false }
  },
  interactivity: { events: { onhover: { enable: true, mode: "repulse" }, onclick: { enable: true, mode: "push" } } },
  retina_detect: true
});