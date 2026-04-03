const canvas = document.getElementById('net');
const ctx = canvas.getContext('2d');
const hero = document.getElementById('hero');

function resize() {
  canvas.width = hero.offsetWidth;
  canvas.height = hero.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

const SPEED = 0.3;

const initPositions = [
  [0.089, 0.240], [0.311, 0.400], [0.500, 0.280],
  [0.689, 0.440], [0.911, 0.260], [0.167, 0.740],
  [0.389, 0.720], [0.556, 0.640], [0.644, 0.780],
  [0.811, 0.720], [0.089, 0.520]
];

const radii = [3, 4, 5, 4, 3, 3, 4, 3, 3, 3, 2.5];

const edges = [
  [0,1],[1,2],[2,3],[3,4],[1,6],[2,7],[3,8],
  [5,0],[5,6],[6,7],[7,8],[8,9],[9,4],[3,9],[0,10],[10,5],[10,1]
];

const nodes = initPositions.map(([px, py], i) => {
  const angle = Math.random() * Math.PI * 2;
  return {
    px, py,
    x: px * canvas.width,
    y: py * canvas.height,
    vx: Math.cos(angle) * SPEED,
    vy: Math.sin(angle) * SPEED,
    r: radii[i]
  };
});

function draw() {
  const W = canvas.width, H = canvas.height;

  for (const n of nodes) {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0) { n.x = 0; n.vx *= -1; }
    if (n.x > W) { n.x = W; n.vx *= -1; }
    if (n.y < 0) { n.y = 0; n.vy *= -1; }
    if (n.y > H) { n.y = H; n.vy *= -1; }
  }

  ctx.clearRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(245,166,35,0.12)';
  ctx.lineWidth = 0.8;
  for (const [a, b] of edges) {
    ctx.beginPath();
    ctx.moveTo(nodes[a].x, nodes[a].y);
    ctx.lineTo(nodes[b].x, nodes[b].y);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(245,166,35,0.25)';
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    if (i === 2) ctx.fillStyle = 'rgba(245,166,35,0.4)';
    else ctx.fillStyle = 'rgba(245,166,35,0.25)';
    ctx.fill();
  }

  requestAnimationFrame(draw);
}

draw();