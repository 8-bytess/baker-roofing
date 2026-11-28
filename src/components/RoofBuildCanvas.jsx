import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Procedural texture generators for realistic roofing materials without external asset latency
function createWoodTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Base warm timber
  ctx.fillStyle = '#b38249';
  ctx.fillRect(0, 0, 512, 512);

  // Longitudinal wood grain lines
  for (let i = 0; i < 500; i++) {
    const y = Math.random() * 512;
    const alpha = 0.08 + Math.random() * 0.15;
    ctx.strokeStyle = Math.random() > 0.5 ? `rgba(90, 52, 20, ${alpha})` : `rgba(215, 175, 115, ${alpha})`;
    ctx.lineWidth = 1 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (Math.random() - 0.5) * 12, 340, y + (Math.random() - 0.5) * 12, 512, y);
    ctx.stroke();
  }

  // Wood knots
  for (let k = 0; k < 4; k++) {
    const kx = 60 + Math.random() * 390;
    const ky = 60 + Math.random() * 390;
    const rad = 8 + Math.random() * 12;
    const grad = ctx.createRadialGradient(kx, ky, 2, kx, ky, rad);
    grad.addColorStop(0, '#4a280f');
    grad.addColorStop(0.5, '#78461b');
    grad.addColorStop(1, 'rgba(179, 130, 73, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(kx, ky, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function createOSBTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Base plywood/OSB golden-tan tone
  ctx.fillStyle = '#cb9a56';
  ctx.fillRect(0, 0, 512, 512);

  // Compressed wood flakes/chips
  const colors = ['#8f5e26', '#b07936', '#e0b272', '#6b4317', '#e8c48a', '#9e6e30'];
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    ctx.globalAlpha = 0.45 + Math.random() * 0.45;
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 6 + Math.random() * 22;
    const h = 2 + Math.random() * 8;
    const angle = (Math.random() - 0.5) * 0.4;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.restore();
  }
  ctx.globalAlpha = 1.0;

  // Stencil manufacturer grade stamp
  ctx.strokeStyle = 'rgba(40, 20, 5, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, 160, 70);
  ctx.fillStyle = 'rgba(40, 20, 5, 0.55)';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('BAKER STRUCTURAL', 48, 64);
  ctx.font = '10px sans-serif';
  ctx.fillText('5/8" CDX APA RATED', 48, 82);
  ctx.fillText('EXTERIOR EXPOSURE 1', 48, 98);

  // Fastener nail pattern guide lines
  ctx.strokeStyle = 'rgba(70, 35, 10, 0.25)';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 18]);
  ctx.strokeRect(6, 6, 500, 500);
  ctx.setLineDash([]);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function createUnderlaymentTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Dark slate synthetic polymer base
  ctx.fillStyle = '#21242b';
  ctx.fillRect(0, 0, 512, 512);

  // Diamond traction grip pattern
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.lineWidth = 1;
  const step = 20;
  for (let x = -512; x < 1024; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 512, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, 512);
    ctx.lineTo(x + 512, 0);
    ctx.stroke();
  }

  // Safety orange alignment lines & overlap mark (Baker brand orange #FF4A1C)
  ctx.strokeStyle = '#FF4A1C';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 48);
  ctx.lineTo(512, 48);
  ctx.stroke();

  ctx.strokeStyle = '#FF4A1C';
  ctx.lineWidth = 2;
  ctx.setLineDash([12, 12]);
  ctx.beginPath();
  ctx.moveTo(0, 96);
  ctx.lineTo(512, 96);
  ctx.stroke();
  ctx.setLineDash([]);

  // Stencil text
  ctx.fillStyle = '#FF4A1C';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('BAKER WEATHER-GUARD™ // HIGH-TEMP SYNTHETIC BARRIER // ASTM D4869', 16, 32);

  // Fastener target circles
  for (let x = 32; x < 512; x += 64) {
    ctx.strokeStyle = 'rgba(255, 74, 28, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, 96, 7, 0, Math.PI * 2);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function createShingleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Deep architectural charcoal slate
  ctx.fillStyle = '#222120';
  ctx.fillRect(0, 0, 512, 512);

  // Granular mineral texture
  const imgData = ctx.getImageData(0, 0, 512, 512);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 38;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);

  // Staggered architectural shingle tab courses
  const rows = 8;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;

    // Dark shadow drop under previous course for realistic 3D relief
    const shadowGrad = ctx.createLinearGradient(0, y, 0, y + 14);
    shadowGrad.addColorStop(0, 'rgba(0,0,0,0.85)');
    shadowGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadowGrad;
    ctx.fillRect(0, y, 512, 14);

    // Subtle edge highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();

    // Tab vertical slit keyways
    const offset = (r % 2) * 45;
    for (let x = offset; x < 512; x += 90) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(x - 2, y, 4, rowH * 0.75);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export default function RoofBuildCanvas({ progress = 0, exploded = false, transparent = false, onPhaseChange }) {
  const mountRef = useRef(null);
  const progressRef = useRef(progress);
  const explodedRef = useRef(exploded);
  const transparentRef = useRef(transparent);
  const onPhaseChangeRef = useRef(onPhaseChange);
  const isDraggingRef = useRef(false);
  const pointerDownPosRef = useRef({ x: 0, y: 0 });
  const userRotationRef = useRef({ targetY: 0, currentY: 0 });
  const initialRenderDoneRef = useRef(false);

  // 360 Orbit Mode State for mobile/touch screens
  // When false (default on mobile), finger swipes scroll the webpage smoothly without getting trapped.
  // When true, 1-finger drag rotates the 3D model.
  const [isOrbitActive, setIsOrbitActive] = useState(false);
  const isOrbitActiveRef = useRef(false);

  useEffect(() => {
    isOrbitActiveRef.current = isOrbitActive;
    if (mountRef.current) {
      mountRef.current.style.touchAction = isOrbitActive ? 'none' : 'pan-y';
      const canvas = mountRef.current.querySelector('canvas');
      if (canvas) {
        canvas.style.touchAction = isOrbitActive ? 'none' : 'pan-y';
      }
    }
  }, [isOrbitActive]);

  // Update refs when props change
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    transparentRef.current = transparent;
  }, [transparent]);

  useEffect(() => {
    onPhaseChangeRef.current = onPhaseChange;
  }, [onPhaseChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    if (!transparent) {
      scene.background = new THREE.Color(0x16130F);
      scene.fog = new THREE.FogExp2(0x16130F, 0.015);
    }

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(13, 9, 15);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: transparent,
      powerPreference: 'high-performance'
    });
    if (transparent) {
      renderer.setClearColor(0x000000, 0);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.touchAction = isOrbitActiveRef.current ? 'none' : 'pan-y';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // 2. Lighting System (Texas High-Noon Sun & Architectural Rim)
    const ambientLight = new THREE.HemisphereLight(0xb8c9dc, 0x221b14, 1.2);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff5e6, 2.8);
    sunLight.position.set(16, 26, 18);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 60;
    sunLight.shadow.camera.left = -16;
    sunLight.shadow.camera.right = 16;
    sunLight.shadow.camera.top = 16;
    sunLight.shadow.camera.bottom = -16;
    sunLight.shadow.bias = -0.0003;
    scene.add(sunLight);

    // Baker Orange architectural accent rim light
    const orangeRim = new THREE.DirectionalLight(0xFF4A1C, 1.6);
    orangeRim.position.set(-18, 12, -14);
    scene.add(orangeRim);

    // Soft cool fill
    const fillLight = new THREE.DirectionalLight(0x7da4d4, 0.7);
    fillLight.position.set(-12, 16, 15);
    scene.add(fillLight);

    // 3. Materials
    const woodTex = createWoodTexture();
    const osbTex = createOSBTexture();
    const underlayTex = createUnderlaymentTexture();
    const shingleTex = createShingleTexture();

    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x2d2b27,
      roughness: 0.85,
      metalness: 0.1
    });

    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xd6d0c4, // Warm Dallas limestone
      roughness: 0.75,
      metalness: 0.05
    });

    const darkWallMat = new THREE.MeshStandardMaterial({
      color: 0x1f1d1a, // Dark architectural accent panels
      roughness: 0.5,
      metalness: 0.2
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x111c24,
      roughness: 0.1,
      metalness: 0.9,
      envMapIntensity: 1.0
    });

    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.65,
      metalness: 0.05
    });

    const osbMat = new THREE.MeshStandardMaterial({
      map: osbTex,
      roughness: 0.8,
      metalness: 0.05
    });

    const underlayMat = new THREE.MeshStandardMaterial({
      map: underlayTex,
      roughness: 0.6,
      metalness: 0.1
    });

    const dripEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x3b3d42,
      roughness: 0.25,
      metalness: 0.85
    });

    const shingleMat = new THREE.MeshStandardMaterial({
      map: shingleTex,
      roughness: 0.75,
      metalness: 0.1
    });

    const ridgeCapMat = new THREE.MeshStandardMaterial({
      color: 0x1c1b1a,
      roughness: 0.5,
      metalness: 0.3
    });

    // 4. House Base & Architectural Geometry
    const houseGroup = new THREE.Group();
    scene.add(houseGroup);

    // Foundation Slab & Ground Receiver
    if (!transparent) {
      // Seamless dark surface for dedicated section matching background
      const groundGeo = new THREE.PlaneGeometry(60, 60);
      const groundMat = new THREE.MeshStandardMaterial({
        color: 0x16130F,
        roughness: 0.95,
        metalness: 0.05
      });
      const groundMesh = new THREE.Mesh(groundGeo, groundMat);
      groundMesh.rotation.x = -Math.PI / 2;
      groundMesh.position.y = -2.4;
      groundMesh.receiveShadow = true;
      houseGroup.add(groundMesh);
    } else {
      // Pure invisible shadow receiver for Hero section (zero border, zero dark cylinder)
      const shadowGeo = new THREE.PlaneGeometry(50, 50);
      const shadowMat = new THREE.ShadowMaterial({ opacity: 0.16 });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.y = -2.4;
      shadowMesh.receiveShadow = true;
      houseGroup.add(shadowMesh);
    }

    // Foundation plinth
    const plinthGeo = new THREE.BoxGeometry(8.8, 0.6, 11.2);
    const plinthMesh = new THREE.Mesh(plinthGeo, concreteMat);
    plinthMesh.position.y = -2.1;
    plinthMesh.castShadow = true;
    plinthMesh.receiveShadow = true;
    houseGroup.add(plinthMesh);

    // Main House Body Walls
    const houseWidth = 8.4;
    const houseLength = 10.8;
    const wallHeight = 3.2;

    const wallGeo = new THREE.BoxGeometry(houseWidth, wallHeight, houseLength);
    const wallMesh = new THREE.Mesh(wallGeo, wallMat);
    wallMesh.position.y = -0.2;
    wallMesh.castShadow = true;
    wallMesh.receiveShadow = true;
    houseGroup.add(wallMesh);

    // Gable triangular end walls (front and back)
    const roofOriginY = 1.4; // Wall top height
    const roofApex = 2.4; // Height above wall top (y = 1.4)
    const roofSlopeWidth = 4.2; // half-width

    function createGableWall(zPos) {
      const shape = new THREE.Shape();
      shape.moveTo(-roofSlopeWidth, 0);
      shape.lineTo(roofSlopeWidth, 0);
      shape.lineTo(0, roofApex);
      shape.closePath();

      const extrudeSettings = { depth: 0.2, bevelEnabled: false };
      const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geom.center();
      const mesh = new THREE.Mesh(geom, darkWallMat);
      mesh.position.set(0, 1.4 + roofApex / 2 - 0.1, zPos);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    }
    const frontGable = createGableWall(houseLength / 2 - 0.1);
    const backGable = createGableWall(-houseLength / 2 + 0.1);
    houseGroup.add(frontGable);
    houseGroup.add(backGable);

    // Windows & Modern Door Details
    // Front Door & Portico
    const doorGeo = new THREE.BoxGeometry(1.4, 2.2, 0.1);
    const doorMesh = new THREE.Mesh(doorGeo, darkWallMat);
    doorMesh.position.set(0, -0.7, houseLength / 2 + 0.05);
    houseGroup.add(doorMesh);

    // Windows with architectural frame
    function addWindow(x, y, z, rotY = 0) {
      const frameGeo = new THREE.BoxGeometry(1.6, 1.4, 0.12);
      const glassGeo = new THREE.BoxGeometry(1.4, 1.2, 0.14);
      const frame = new THREE.Mesh(frameGeo, darkWallMat);
      const glass = new THREE.Mesh(glassGeo, glassMat);
      const winGroup = new THREE.Group();
      winGroup.add(frame);
      winGroup.add(glass);
      winGroup.position.set(x, y, z);
      winGroup.rotation.y = rotY;
      frame.castShadow = true;
      houseGroup.add(winGroup);
    }
    // Front windows
    addWindow(-2.4, -0.3, houseLength / 2 + 0.05);
    addWindow(2.4, -0.3, houseLength / 2 + 0.05);
    // Side windows Left
    addWindow(-houseWidth / 2 - 0.05, -0.3, -2.5, Math.PI / 2);
    addWindow(-houseWidth / 2 - 0.05, -0.3, 2.0, Math.PI / 2);
    // Side windows Right
    addWindow(houseWidth / 2 + 0.05, -0.3, -2.5, -Math.PI / 2);
    addWindow(houseWidth / 2 + 0.05, -0.3, 2.0, -Math.PI / 2);

    // Chimney (Masonry with Metal Flashing)
    const chimneyGroup = new THREE.Group();
    const chimneyGeo = new THREE.BoxGeometry(1.1, 4.2, 1.1);
    const chimneyMesh = new THREE.Mesh(chimneyGeo, darkWallMat);
    chimneyMesh.castShadow = true;
    chimneyMesh.receiveShadow = true;
    const chimneyCapGeo = new THREE.BoxGeometry(1.3, 0.2, 1.3);
    const chimneyCap = new THREE.Mesh(chimneyCapGeo, concreteMat);
    chimneyCap.position.y = 2.15;
    // Chimney metal step flashing collar
    const chimneyFlashingGeo = new THREE.BoxGeometry(1.35, 0.3, 1.35);
    const chimneyFlashing = new THREE.Mesh(chimneyFlashingGeo, dripEdgeMat);
    chimneyFlashing.position.y = -0.3;
    chimneyGroup.add(chimneyMesh);
    chimneyGroup.add(chimneyCap);
    chimneyGroup.add(chimneyFlashing);
    chimneyGroup.position.set(2.2, 2.5, -2.4);
    houseGroup.add(chimneyGroup);

    // Dark attic ceiling floor to prevent stark white void beneath trusses
    const atticFloorGeo = new THREE.BoxGeometry(houseWidth - 0.2, 0.1, houseLength - 0.2);
    const atticFloorMesh = new THREE.Mesh(atticFloorGeo, darkWallMat);
    atticFloorMesh.position.y = roofOriginY;
    houseGroup.add(atticFloorMesh);

    // -------------------------------------------------------------
    // ROOF LAYERS SYSTEM
    // -------------------------------------------------------------
    const roofPitchRad = Math.atan2(roofApex, roofSlopeWidth); // ~29.7 degrees
    const rafterLength = 4.95; // perfectly fitted from eave overhang to ridge beam

    // LAYER 1: Structural Timber Rafters & Trusses
    const trussGroup = new THREE.Group();
    houseGroup.add(trussGroup);

    // Ridge Beam
    const ridgeBeamGeo = new THREE.BoxGeometry(0.2, 0.45, houseLength + 1.2);
    const ridgeBeam = new THREE.Mesh(ridgeBeamGeo, woodMat);
    ridgeBeam.position.set(0, roofOriginY + roofApex, 0);
    ridgeBeam.castShadow = true;
    trussGroup.add(ridgeBeam);

    // Individual Trusses
    const trussCount = 7;
    const trussSpacing = (houseLength + 0.4) / (trussCount - 1);
    const trussAssemblies = [];

    for (let i = 0; i < trussCount; i++) {
      const z = -(houseLength + 0.4) / 2 + i * trussSpacing;
      const singleTruss = new THREE.Group();
      singleTruss.position.z = z;

      // Left rafter
      const rafterGeo = new THREE.BoxGeometry(rafterLength, 0.2, 0.12);
      const leftRafter = new THREE.Mesh(rafterGeo, woodMat);
      leftRafter.rotation.z = roofPitchRad;
      leftRafter.position.set(-roofSlopeWidth / 2 - 0.15, roofOriginY + roofApex / 2, 0);
      leftRafter.castShadow = true;
      singleTruss.add(leftRafter);

      // Right rafter
      const rightRafter = new THREE.Mesh(rafterGeo, woodMat);
      rightRafter.rotation.z = -roofPitchRad;
      rightRafter.position.set(roofSlopeWidth / 2 + 0.15, roofOriginY + roofApex / 2, 0);
      rightRafter.castShadow = true;
      singleTruss.add(rightRafter);

      // Bottom tie beam (Ceiling joist)
      const tieGeo = new THREE.BoxGeometry(houseWidth + 0.2, 0.2, 0.12);
      const tieBeam = new THREE.Mesh(tieGeo, woodMat);
      tieBeam.position.set(0, roofOriginY, 0);
      tieBeam.castShadow = true;
      singleTruss.add(tieBeam);

      // Vertical King Post
      const kingGeo = new THREE.BoxGeometry(0.12, roofApex - 0.2, 0.12);
      const kingPost = new THREE.Mesh(kingGeo, woodMat);
      kingPost.position.set(0, roofOriginY + (roofApex - 0.2) / 2, 0);
      kingPost.castShadow = true;
      singleTruss.add(kingPost);

      // Diagonal web struts
      const strutLength = Math.hypot(roofSlopeWidth / 2, roofApex / 2);
      const strutGeo = new THREE.BoxGeometry(0.1, strutLength, 0.1);
      const leftStrut = new THREE.Mesh(strutGeo, woodMat);
      leftStrut.rotation.z = -Math.atan2(roofApex / 2, roofSlopeWidth / 2);
      leftStrut.position.set(-roofSlopeWidth / 4, roofOriginY + roofApex / 4, 0);
      singleTruss.add(leftStrut);

      const rightStrut = new THREE.Mesh(strutGeo, woodMat);
      rightStrut.rotation.z = Math.atan2(roofApex / 2, roofSlopeWidth / 2);
      rightStrut.position.set(roofSlopeWidth / 4, roofOriginY + roofApex / 4, 0);
      singleTruss.add(rightStrut);

      trussGroup.add(singleTruss);
      trussAssemblies.push(singleTruss);
    }

    // LAYER 2: Structural Roof Decking (OSB / Plywood Sheathing Panels)
    const deckingGroup = new THREE.Group();
    houseGroup.add(deckingGroup);

    const deckingPanels = [];
    const deckRows = 4;
    const deckCols = 5;
    const slopeW = rafterLength - 0.1;
    const slopeL = houseLength + 1.0;
    const panelW = slopeW / deckRows;
    const panelL = slopeL / deckCols;

    ['left', 'right'].forEach((side) => {
      const isLeft = side === 'left';
      const slopeAngle = isLeft ? roofPitchRad : -roofPitchRad;
      const sideSign = isLeft ? -1 : 1;

      for (let r = 0; r < deckRows; r++) {
        for (let c = 0; c < deckCols; c++) {
          const panelGeo = new THREE.BoxGeometry(panelW - 0.04, 0.07, panelL - 0.04);
          const panel = new THREE.Mesh(panelGeo, osbMat);
          panel.castShadow = true;
          panel.receiveShadow = true;

          // Target in-place coordinates along the roof slope
          const distFromEave = (r + 0.5) * panelW;
          const targetX = sideSign * (roofSlopeWidth + 0.35 - distFromEave * Math.cos(roofPitchRad));
          const targetY = roofOriginY + distFromEave * Math.sin(roofPitchRad);
          const targetZ = -slopeL / 2 + (c + 0.5) * panelL;

          panel.userData = {
            targetPos: new THREE.Vector3(targetX, targetY, targetZ),
            targetRot: new THREE.Euler(0, 0, slopeAngle),
            sideSign,
            row: r,
            col: c,
            flyInDelay: (r * 0.15) + (c * 0.08)
          };

          deckingGroup.add(panel);
          deckingPanels.push(panel);
        }
      }
    });

    // LAYER 3: Synthetic Weather Barrier Underlayment (Ice & Water Shield)
    const underlayGroup = new THREE.Group();
    houseGroup.add(underlayGroup);

    const underlaySheets = [];
    ['left', 'right'].forEach((side) => {
      const isLeft = side === 'left';
      const sideSign = isLeft ? -1 : 1;
      const slopeAngle = isLeft ? roofPitchRad : -roofPitchRad;

      const sheetGeo = new THREE.BoxGeometry(slopeW + 0.05, 0.04, slopeL);
      const sheet = new THREE.Mesh(sheetGeo, underlayMat);
      sheet.castShadow = true;
      sheet.receiveShadow = true;

      const midDist = slopeW / 2;
      const targetX = sideSign * (roofSlopeWidth + 0.35 - midDist * Math.cos(roofPitchRad));
      const targetY = roofOriginY + midDist * Math.sin(roofPitchRad) + 0.04;
      const targetZ = 0;

      sheet.userData = {
        targetPos: new THREE.Vector3(targetX, targetY, targetZ),
        targetRot: new THREE.Euler(0, 0, slopeAngle),
        sideSign
      };

      underlayGroup.add(sheet);
      underlaySheets.push(sheet);
    });

    // LAYER 4: Heavy-Gauge Metal Drip Edge, Fascia & Valleys
    const dripEdgeGroup = new THREE.Group();
    houseGroup.add(dripEdgeGroup);

    const dripEdgeParts = [];
    // Eave drip edges (Left & Right)
    ['left', 'right'].forEach((side) => {
      const isLeft = side === 'left';
      const sideSign = isLeft ? -1 : 1;

      // Bottom eave metal strip
      const eaveGeo = new THREE.BoxGeometry(0.18, 0.12, slopeL + 0.15);
      const eaveMesh = new THREE.Mesh(eaveGeo, dripEdgeMat);
      const targetX = sideSign * (roofSlopeWidth + 0.42);
      const targetY = roofOriginY + 0.02;
      eaveMesh.userData = {
        targetPos: new THREE.Vector3(targetX, targetY, 0),
        targetRot: new THREE.Euler(0, 0, 0),
        sideSign
      };
      dripEdgeGroup.add(eaveMesh);
      dripEdgeParts.push(eaveMesh);

      // Front and rear rake edge trims (angled)
      [-1, 1].forEach((endZ) => {
        const rakeGeo = new THREE.BoxGeometry(rafterLength, 0.12, 0.12);
        const rakeMesh = new THREE.Mesh(rakeGeo, dripEdgeMat);
        rakeMesh.rotation.z = isLeft ? roofPitchRad : -roofPitchRad;
        const rakeX = sideSign * (roofSlopeWidth / 2 + 0.15);
        const rakeY = roofOriginY + roofApex / 2 + 0.08;
        const rakeZ = endZ * (slopeL / 2 + 0.05);
        rakeMesh.userData = {
          targetPos: new THREE.Vector3(rakeX, rakeY, rakeZ),
          targetRot: rakeMesh.rotation.clone(),
          sideSign
        };
        dripEdgeGroup.add(rakeMesh);
        dripEdgeParts.push(rakeMesh);
      });
    });

    // LAYER 5: Architectural Shingles & Ridge Vent Cap
    const shingleGroup = new THREE.Group();
    houseGroup.add(shingleGroup);

    const shingleCourses = [];
    const shingleRows = 8;
    const courseH = slopeW / shingleRows;

    ['left', 'right'].forEach((side) => {
      const isLeft = side === 'left';
      const sideSign = isLeft ? -1 : 1;
      const slopeAngle = isLeft ? roofPitchRad : -roofPitchRad;

      for (let s = 0; s < shingleRows; s++) {
        const courseGeo = new THREE.BoxGeometry(courseH + 0.12, 0.06, slopeL + 0.05);
        const courseMesh = new THREE.Mesh(courseGeo, shingleMat);
        courseMesh.castShadow = true;
        courseMesh.receiveShadow = true;

        const dist = (s + 0.5) * courseH;
        const targetX = sideSign * (roofSlopeWidth + 0.35 - dist * Math.cos(roofPitchRad));
        const targetY = roofOriginY + dist * Math.sin(roofPitchRad) + 0.09;
        const targetZ = 0;

        courseMesh.userData = {
          targetPos: new THREE.Vector3(targetX, targetY, targetZ),
          targetRot: new THREE.Euler(0, 0, slopeAngle),
          sideSign,
          row: s,
          delay: s * 0.1
        };

        shingleGroup.add(courseMesh);
        shingleCourses.push(courseMesh);
      }
    });

    // Continuous Ridge Vent Cap
    const ridgeCapGeo = new THREE.BoxGeometry(1.05, 0.22, slopeL + 0.15);
    const ridgeCapMesh = new THREE.Mesh(ridgeCapGeo, ridgeCapMat);
    ridgeCapMesh.position.set(0, roofOriginY + roofApex + 0.12, 0);
    ridgeCapMesh.castShadow = true;
    ridgeCapMesh.userData = {
      targetPos: new THREE.Vector3(0, roofOriginY + roofApex + 0.12, 0)
    };
    shingleGroup.add(ridgeCapMesh);

    // 5. Ambient Atmospheric Dust Motes
    const particleCount = 70;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let p = 0; p < particleCount * 3; p += 3) {
      particlePositions[p] = (Math.random() - 0.5) * 22;
      particlePositions[p + 1] = Math.random() * 12 - 2;
      particlePositions[p + 2] = (Math.random() - 0.5) * 22;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xFF4A1C,
      size: 0.12,
      transparent: true,
      opacity: 0.55
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 6. Interaction & Drag Handlers
    // Distinguish mouse drag (desktop) from touch gestures (mobile/tablet)
    // To solve mobile scroll-trapping: single-finger touch on mobile by default allows
    // normal vertical webpage scrolling (touch-action: pan-y).
    // When Orbit Mode is activated, or when using a 2-finger touch gesture,
    // the user can freely spin the 3D model.
    const onPointerDown = (e) => {
      // Desktop mouse drag: always allow left-click drag to rotate
      if (e.pointerType === 'mouse') {
        if (e.button !== 0) return;
        isDraggingRef.current = true;
        pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
        if (container) container.style.cursor = 'grabbing';
        return;
      }

      // Touch gesture: only capture single-finger drag if user explicitly enabled Orbit Mode
      if (e.pointerType === 'touch') {
        if (isOrbitActiveRef.current) {
          isDraggingRef.current = true;
          pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
        }
        // If not in orbit mode, do NOT capture drag so browser/Lenis can scroll the page natively!
      }
    };

    const onPointerMove = (e) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - pointerDownPosRef.current.x;
      userRotationRef.current.targetY += deltaX * 0.006;
      pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e) => {
      isDraggingRef.current = false;
      if (container && e?.pointerType === 'mouse') {
        container.style.cursor = 'grab';
      }
    };

    const onPointerCancel = () => {
      isDraggingRef.current = false;
      if (container) {
        container.style.cursor = isOrbitActiveRef.current ? 'grab' : 'default';
      }
    };

    // Two-finger touch gesture: lets mobile users rotate without needing to toggle Orbit button
    let lastTwoTouchX = null;
    const onTouchStart = (e) => {
      if (e.touches.length === 2) {
        lastTwoTouchX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      } else {
        lastTwoTouchX = null;
      }
    };

    const onTouchMove = (e) => {
      if (e.touches.length === 2 && lastTwoTouchX !== null) {
        const currentMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const deltaX = currentMidX - lastTwoTouchX;
        userRotationRef.current.targetY += deltaX * 0.007;
        lastTwoTouchX = currentMidX;
      }
    };

    const onTouchEnd = (e) => {
      if (e.touches.length < 2) {
        lastTwoTouchX = null;
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onTouchEnd, { passive: true });

    // 7. Responsive Resizing
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 800;
      const newH = container.clientHeight || 600;
      camera.aspect = newW / newH;

      // Adjust camera distance for mobile portrait aspect ratios
      if (newW < 640) {
        camera.fov = 46;
      } else if (newW < 1024) {
        camera.fov = 40;
      } else {
        camera.fov = 36;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // 8. Main Render Loop with Progressive Layer Updates
    let animationFrameId;
    let clock = new THREE.Clock();
    let smoothedProgress = 0;
    let lastReportedPhase = -1;

    function renderLoop() {
      animationFrameId = requestAnimationFrame(renderLoop);
      const elapsed = clock.getElapsedTime();

      // Responsive, adaptive interpolation for mobile vs desktop (smoother tracking on mobile)
      const isMobileScreen = container.clientWidth < 768;
      const lerpSpeed = isMobileScreen ? 0.12 : 0.18;
      smoothedProgress += (progressRef.current - smoothedProgress) * lerpSpeed;
      const p = Math.max(0, Math.min(1, smoothedProgress));

      // Notify parent only when phase changes to prevent re-render thrashing
      const currentPhaseIndex = Math.min(4, Math.floor(p * 5));
      if (currentPhaseIndex !== lastReportedPhase) {
        lastReportedPhase = currentPhaseIndex;
        if (onPhaseChangeRef.current) {
          onPhaseChangeRef.current(currentPhaseIndex, p);
        }
      }

      // Smooth user rotation lerp
      userRotationRef.current.currentY += (userRotationRef.current.targetY - userRotationRef.current.currentY) * 0.1;

      // Floating particles gentle drift
      const positions = particleGeo.attributes.position.array;
      for (let i = 1; i < particleCount * 3; i += 3) {
        positions[i] += Math.sin(elapsed + i) * 0.003;
        if (positions[i] > 10) positions[i] = -2;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Camera Path Choreography according to scroll progress
      const isMobile = container.clientWidth < 768;
      const camRadius = isMobile ? 18.5 : 15.5;
      const camBaseAngle = 0.8 + p * 1.5 + userRotationRef.current.currentY;
      const camY = 7.5 + Math.sin(p * Math.PI) * 2.2;

      camera.position.x = Math.sin(camBaseAngle) * camRadius;
      camera.position.z = Math.cos(camBaseAngle) * camRadius;
      camera.position.y = camY;
      camera.lookAt(0, 1.6, 0);

      // EXPLODED VIEW MULTIPLIER
      const isExploded = explodedRef.current;
      const explodeOffset = isExploded ? 1.0 : 0.0;

      // LAYER 1: Trusses & Rafters (0.00 -> 0.22)
      // Standing and fully visible from start; slight assembly settlement into place
      const p1 = Math.min(1, Math.max(0, (p - 0.0) / 0.22));
      trussAssemblies.forEach((truss) => {
        truss.position.y = (1 - p1) * 0.4;
        truss.scale.setScalar(1);
        truss.traverse((child) => {
          if (child.isMesh) {
            child.visible = true;
          }
        });
      });
      ridgeBeam.position.y = roofOriginY + roofApex + (1 - p1) * 0.6;
      ridgeBeam.visible = true;

      // LAYER 2: OSB Decking Sheathing (0.20 -> 0.45)
      const p2 = Math.min(1, Math.max(0, (p - 0.20) / 0.25));
      deckingPanels.forEach((panel) => {
        const { targetPos, targetRot, sideSign, flyInDelay } = panel.userData;
        const panelP = Math.min(1, Math.max(0, (p2 - flyInDelay * 0.35) / 0.65));

        if (panelP <= 0) {
          panel.visible = false;
        } else {
          panel.visible = true;
          // Fly down from outer space with tilt into position
          const ease = 1 - Math.pow(1 - panelP, 3);
          const flyHeight = (1 - ease) * 4.5 + explodeOffset * 0.4;
          const flyOut = (1 - ease) * 2.5 * sideSign;

          panel.position.set(
            targetPos.x + flyOut,
            targetPos.y + flyHeight,
            targetPos.z
          );
          panel.rotation.set(
            targetRot.x,
            targetRot.y + (1 - ease) * 0.3 * sideSign,
            targetRot.z + (1 - ease) * 0.2 * sideSign
          );
        }
      });

      // LAYER 3: Synthetic Underlayment Barrier (0.42 -> 0.64)
      const p3 = Math.min(1, Math.max(0, (p - 0.42) / 0.22));
      underlaySheets.forEach((sheet) => {
        const { targetPos, targetRot, sideSign } = sheet.userData;
        if (p3 <= 0) {
          sheet.visible = false;
        } else {
          sheet.visible = true;
          const ease = 1 - Math.pow(1 - p3, 3);
          const flyY = (1 - ease) * 3.2 + explodeOffset * 0.8;
          const flyX = (1 - ease) * 1.8 * sideSign;

          sheet.position.set(targetPos.x + flyX, targetPos.y + flyY, targetPos.z);
          sheet.rotation.copy(targetRot);
          sheet.scale.set(ease, 1, ease);
        }
      });

      // LAYER 4: Heavy-Gauge Metal Drip Edge (0.62 -> 0.76)
      const p4 = Math.min(1, Math.max(0, (p - 0.62) / 0.14));
      dripEdgeParts.forEach((part, idx) => {
        const { targetPos, targetRot, sideSign } = part.userData;
        const partDelay = (idx % 3) * 0.15;
        const partP = Math.min(1, Math.max(0, (p4 - partDelay) / 0.7));

        if (partP <= 0) {
          part.visible = false;
        } else {
          part.visible = true;
          const ease = 1 - Math.pow(1 - partP, 3);
          part.position.set(
            targetPos.x + (1 - ease) * 1.2 * sideSign,
            targetPos.y + (1 - ease) * 2.0 + explodeOffset * 1.1,
            targetPos.z
          );
          part.rotation.copy(targetRot);
        }
      });

      // LAYER 5: Architectural Shingles & Ridge Vent (0.70 -> 1.00)
      const p5 = Math.min(1, Math.max(0, (p - 0.70) / 0.24));
      shingleCourses.forEach((course) => {
        const { targetPos, targetRot, sideSign, delay } = course.userData;
        const courseP = Math.min(1, Math.max(0, (p5 - delay * 0.35) / 0.65));

        if (courseP <= 0) {
          course.visible = false;
        } else {
          course.visible = true;
          const ease = 1 - Math.pow(1 - courseP, 3);
          course.position.set(
            targetPos.x + (1 - ease) * 1.4 * sideSign,
            targetPos.y + (1 - ease) * 2.2 + explodeOffset * 1.4,
            targetPos.z
          );
          course.rotation.copy(targetRot);
        }
      });

      // Ridge Cap Vent
      if (p5 > 0.6) {
        ridgeCapMesh.visible = true;
        const capP = (p5 - 0.6) / 0.4;
        const ease = 1 - Math.pow(1 - capP, 3);
        ridgeCapMesh.position.y = ridgeCapMesh.userData.targetPos.y + (1 - ease) * 1.8 + explodeOffset * 1.8;
      } else {
        ridgeCapMesh.visible = false;
      }

      renderer.render(scene, camera);

      // Signal once on the very first rendered frame that 3D scene & shaders are completely loaded
      if (!initialRenderDoneRef.current) {
        initialRenderDoneRef.current = true;
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('baker-threejs-ready'));
        }
      }
    }

    renderLoop();

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);

      // Dispose geometries & textures
      scene.traverse((obj) => {
        if (obj.isMesh) {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material.dispose();
            }
          }
        }
      });
      woodTex.dispose();
      osbTex.dispose();
      underlayTex.dispose();
      shingleTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [transparent]);

  return (
    <div className="roof-canvas-outer">
      <div
        ref={mountRef}
        className="roof-canvas-mount"
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          touchAction: isOrbitActive ? 'none' : 'pan-y'
        }}
      />

      {/* 360° Orbit Mode Toggle Button */}
      <button
        type="button"
        className={`roof-orbit-toggle ${isOrbitActive ? 'active' : ''}`}
        onClick={() => setIsOrbitActive((prev) => !prev)}
        title={isOrbitActive ? 'Exit 360° orbit and resume webpage scrolling' : 'Enable 360° 1-finger model rotation'}
        aria-label={isOrbitActive ? 'Exit 360 orbit mode' : 'Enable 360 orbit mode'}
      >
        {isOrbitActive ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            <span>Scroll Mode</span>
          </>
        ) : (
          <>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
            </svg>
            <span>360° Orbit</span>
          </>
        )}
      </button>

      {/* Helper hint for mobile users when 1-finger orbit is engaged */}
      {isOrbitActive && (
        <div className="roof-orbit-hint">
          <span>👆 Drag model to inspect • Tap button to resume page scroll</span>
        </div>
      )}
    </div>
  );
}
