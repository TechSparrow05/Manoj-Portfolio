import * as THREE from 'three';

export function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  // Dark navy editor background
  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  grad.addColorStop(0, '#070d24');
  grad.addColorStop(1, '#120a2a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle grid
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 640);
    ctx.stroke();
  }
  for (let y = 0; y < 640; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Window top bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(0, 0, 1024, 52);
  const dots = ['#f43f5e', '#f59e0b', '#10b981'];
  dots.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(32 + idx * 24, 26, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 18px monospace';
  ctx.fillText('manoj_portfolio.py — Digital Universe', 120, 32);

  // Code lines
  const codeLines: Array<[string, string]> = [
    ['# Computer Science Diploma Graduate | Aspiring Web Developer', '#64748b'],
    ['from flask import Flask, render_template', '#22d3ee'],
    ['import tensorflow as tf', '#c084fc'],
    ['', '#ffffff'],
    ['developer = {', '#f8fafc'],
    ['    "name": "Manoj M",', '#38bdf8'],
    ['    "location": "Erode, Tamil Nadu, India",', '#38bdf8'],
    ['    "diploma_score": "94%",', '#a855f7'],
    ['    "skills": ["Python", "Flask", "TensorFlow", "Web Mgmt"],', '#22d3ee'],
    ['}', '#f8fafc'],
    ['', '#ffffff'],
    ['def build_future(innovation=True):', '#c084fc'],
    ['    return "Ready to contribute & grow!"', '#34d399'],
  ];

  ctx.font = '500 22px monospace';
  codeLines.forEach(([line, color], i) => {
    ctx.fillStyle = '#475569';
    ctx.fillText(String(i + 1).padStart(2, '0'), 28, 105 + i * 38);
    ctx.fillStyle = color;
    ctx.fillText(line, 76, 105 + i * 38);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createKeyboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090f24';
  ctx.fillRect(0, 0, 512, 320);

  // Keys grid
  const rows = 5;
  const cols = 13;
  const keyW = 30;
  const keyH = 26;
  const gap = 6;
  const startX = 24;
  const startY = 26;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = startX + c * (keyW + gap);
      const y = startY + r * (keyH + gap);
      ctx.fillStyle = '#111c3a';
      ctx.fillRect(x, y, keyW, keyH);
      ctx.strokeStyle = (r + c) % 3 === 0 ? 'rgba(34,211,238,0.45)' : 'rgba(168,85,247,0.3)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, keyW, keyH);
    }
  }

  // Trackpad
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(176, 204, 160, 92);
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(176, 204, 160, 92);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createProjectCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  grad.addColorStop(0, '#091029');
  grad.addColorStop(1, '#1a0f33');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);

  // Radar rings
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.2)';
  ctx.lineWidth = 2;
  [90, 160, 230].forEach((r) => {
    ctx.beginPath();
    ctx.arc(790, 320, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Badge
  ctx.fillStyle = 'rgba(34, 211, 238, 0.16)';
  ctx.fillRect(56, 56, 390, 42);
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.5)';
  ctx.strokeRect(56, 56, 390, 42);
  ctx.fillStyle = '#67e8f9';
  ctx.font = '600 18px monospace';
  ctx.fillText('SMART INDIA HACKATHON', 78, 83);

  // Title
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 44px sans-serif';
  ctx.fillText('Women Safety', 56, 175);
  ctx.fillText('Management System', 56, 228);

  // Feature pills
  const features = [
    '• Secure Incident Reporting',
    '• Real-Time Institutional Alerts',
    '• Live Location Tracking',
    '• Rapid Emergency Response',
  ];
  ctx.font = '500 24px sans-serif';
  features.forEach((item, idx) => {
    ctx.fillStyle = idx % 2 === 0 ? '#a5f3fc' : '#d8b4fe';
    ctx.fillText(item, 56, 315 + idx * 52);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.35, 'rgba(103, 232, 249, 0.85)');
  gradient.addColorStop(0.7, 'rgba(168, 85, 247, 0.25)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function createNebulaSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep space base
  const base = ctx.createLinearGradient(0, 0, 1024, 512);
  base.addColorStop(0, '#02040d');
  base.addColorStop(0.5, '#060a1e');
  base.addColorStop(1, '#030510');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1024, 512);

  // Layered realistic nebula clouds
  const clouds = [
    { x: 240, y: 180, r: 220, c1: 'rgba(14, 165, 233, 0.16)', c2: 'rgba(14, 165, 233, 0)' },
    { x: 680, y: 270, r: 260, c1: 'rgba(139, 92, 246, 0.18)', c2: 'rgba(139, 92, 246, 0)' },
    { x: 480, y: 220, r: 190, c1: 'rgba(34, 211, 238, 0.1)', c2: 'rgba(34, 211, 238, 0)' },
    { x: 860, y: 140, r: 170, c1: 'rgba(56, 189, 248, 0.12)', c2: 'rgba(56, 189, 248, 0)' },
  ];
  clouds.forEach(({ x, y, r, c1, c2 }) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);
  });

  // Distant faint pin-point stars on sky dome
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 512;
    const alpha = 0.2 + Math.random() * 0.65;
    const size = Math.random() > 0.9 ? 1.6 : 0.9;
    ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
    ctx.fillRect(x, y, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createPlanetSurfaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.35, '#1e1b4b');
  grad.addColorStop(0.6, '#0e7490');
  grad.addColorStop(0.85, '#1e1b4b');
  grad.addColorStop(1, '#090d1f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Atmospheric bands
  for (let i = 0; i < 24; i++) {
    const y = Math.random() * 256;
    const h = 3 + Math.random() * 10;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(34, 211, 238, 0.12)' : 'rgba(168, 85, 247, 0.1)';
    ctx.fillRect(0, y, 512, h);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
