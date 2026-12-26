import React, {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import gsap from 'gsap';
import * as THREE from 'three';

export type BookIntroMode = 'closed' | 'opening' | 'closing';

interface BookIntroProps {
  mode: BookIntroMode;
  onRequestOpen: () => void;
  onOpenComplete: () => void;
  onCloseComplete: () => void;
  onSkip: () => void;
}

// Physical hardcover proportions matched exactly to 1024x1733 front artwork
const COVER_W = 2.72;
const COVER_H = 4.6;
const BOARD_T = 0.075;
const BOOK_DEPTH = 0.62;
const OVERHANG = 0.095;
const PAGE_W = COVER_W - OVERHANG;
const PAGE_H = COVER_H - OVERHANG * 2;
const PAGE_D = BOOK_DEPTH - BOARD_T * 2;

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Builds an ultra-crisp 1024x1733 front cover texture combining the real
 * luminous violet wave & neural constellation artwork from `book-cover-hd.png`
 * with razor-sharp vector typography and straight glowing border edges —
 * zero tilt artifacts, zero glare washout.
 */
function createCrispFrontCoverTexture(
  sourceImg: HTMLImageElement,
  gl: THREE.WebGLRenderer
): THREE.CanvasTexture {
  const W = 1024;
  const H = 1733;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Deep obsidian-to-indigo hardcover base gradient
  const base = ctx.createRadialGradient(220, 180, 40, 512, 860, 1280);
  base.addColorStop(0, '#301466');
  base.addColorStop(0.28, '#170a36');
  base.addColorStop(0.62, '#080414');
  base.addColorStop(1, '#05020c');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  // Soft purple atmospheric highlight near top-left & lower wave
  const waveGlow = ctx.createRadialGradient(540, 1320, 40, 540, 1320, 520);
  waveGlow.addColorStop(0, 'rgba(139, 92, 246, 0.36)');
  waveGlow.addColorStop(0.55, 'rgba(99, 102, 241, 0.14)');
  waveGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = waveGlow;
  ctx.fillRect(0, 820, W, 913);

  // Blend in the real silk wave + neural constellation artwork cleanly from bottom half
  const srcH = sourceImg.naturalHeight || sourceImg.height;
  const srcW = sourceImg.naturalWidth || sourceImg.width;
  if (srcW > 0 && srcH > 0) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.globalCompositeOperation = 'screen';
    // Crop strictly the pure wave + neural constellation band (zero ghost text!)
    const cropY = Math.round(srcH * 0.625);
    const cropH = Math.round(srcH * 0.24);
    ctx.drawImage(
      sourceImg,
      0,
      cropY,
      srcW,
      cropH,
      0,
      1040,
      W,
      460
    );
    ctx.restore();

    // Soft top fade over the wave band so it merges seamlessly into obsidian
    const blend = ctx.createLinearGradient(0, 1020, 0, 1180);
    blend.addColorStop(0, '#070312');
    blend.addColorStop(1, 'rgba(7, 3, 18, 0)');
    ctx.fillStyle = blend;
    ctx.fillRect(0, 1020, W, 160);

    // Subtle bottom fade beneath the wave for crisp footer motto legibility
    const botBlend = ctx.createLinearGradient(0, 1440, 0, 1610);
    botBlend.addColorStop(0, 'rgba(5, 2, 12, 0)');
    botBlend.addColorStop(1, '#05020c');
    ctx.fillStyle = botBlend;
    ctx.fillRect(0, 1440, W, 293);
  }

  // Straight glowing violet inner rim frame (zero black triangle!)
  const rimGrad = ctx.createLinearGradient(0, 0, W, H);
  rimGrad.addColorStop(0, 'rgba(216, 180, 254, 0.92)');
  rimGrad.addColorStop(0.5, 'rgba(139, 92, 246, 0.55)');
  rimGrad.addColorStop(1, 'rgba(167, 139, 250, 0.92)');
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, W - 36, H - 36);

  // Subtle spine hinge crease line on left edge
  const crease = ctx.createLinearGradient(54, 0, 74, 0);
  crease.addColorStop(0, 'rgba(196, 181, 253, 0.35)');
  crease.addColorStop(0.5, 'rgba(0, 0, 0, 0.55)');
  crease.addColorStop(1, 'rgba(167, 139, 250, 0.12)');
  ctx.fillStyle = crease;
  ctx.fillRect(54, 21, 20, H - 42);

  // Helper for crisp tracked text
  const drawTracked = (
    text: string,
    centerX: number,
    y: number,
    tracking: number
  ) => {
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1);
    let x = centerX - totalW / 2;
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, x + widths[idx] / 2, y);
      x += widths[idx] + tracking;
    });
  };

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // — MY PORTFOLIO —
  ctx.fillStyle = '#e4ddff';
  ctx.font = '500 28px "Inter", system-ui, sans-serif';
  drawTracked('MY PORTFOLIO', W / 2 + 12, 260, 10);
  ctx.strokeStyle = 'rgba(216, 180, 254, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(190, 260);
  ctx.lineTo(295, 260);
  ctx.moveTo(753, 260);
  ctx.lineTo(858, 260);
  ctx.stroke();

  // RAZOR-SHARP HERO TITLE: Rajapriya / Shankar
  ctx.font = '600 164px "Georgia", "Times New Roman", serif';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(255, 255, 255, 0.22)';
  ctx.shadowBlur = 18;
  ctx.fillText('Rajapriya', W / 2 + 10, 520);

  const nameGrad = ctx.createLinearGradient(0, 620, 0, 770);
  nameGrad.addColorStop(0, '#c4b5fd');
  nameGrad.addColorStop(0.5, '#a78bfa');
  nameGrad.addColorStop(1, '#7c3aed');
  ctx.fillStyle = nameGrad;
  ctx.shadowColor = 'rgba(139, 92, 246, 0.45)';
  ctx.shadowBlur = 22;
  ctx.fillText('Shankar', W / 2 + 10, 688);
  ctx.shadowBlur = 0;

  // — ✦ — divider
  ctx.strokeStyle = 'rgba(196, 181, 253, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(270, 818);
  ctx.lineTo(476, 818);
  ctx.moveTo(572, 818);
  ctx.lineTo(778, 818);
  ctx.stroke();

  ctx.save();
  ctx.translate(W / 2 + 12, 818);
  ctx.fillStyle = '#c084fc';
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.quadraticCurveTo(5, -5, 28, 0);
  ctx.quadraticCurveTo(5, 5, 0, 28);
  ctx.quadraticCurveTo(-5, 5, -28, 0);
  ctx.quadraticCurveTo(-5, -5, 0, -28);
  ctx.fill();
  ctx.restore();

  // Crisp subtitle lines
  ctx.fillStyle = '#f3efff';
  ctx.font = '600 32px "Inter", system-ui, sans-serif';
  drawTracked('AI & ML ENTHUSIAST', W / 2 + 12, 908, 7);

  ctx.fillStyle = '#c8c2e6';
  ctx.font = '400 34px "Inter", system-ui, sans-serif';
  ctx.fillText('Aspiring AI Engineer', W / 2 + 12, 964);

  // Crisp bright footer motto
  ctx.fillStyle = '#ede9fe';
  ctx.font = '500 28px "Inter", system-ui, sans-serif';
  drawTracked('LEARN  •  BUILD  •  INNOVATE', W / 2 + 12, 1580, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = gl.capabilities.getMaxAnisotropy();
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/** Realistic fine horizontal stacked paper sheet texture */
function createPageEdgeTexture(gl: THREE.WebGLRenderer): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  const baseGrad = ctx.createLinearGradient(0, 0, 256, 0);
  baseGrad.addColorStop(0, '#cfc3e8');
  baseGrad.addColorStop(0.2, '#f4effc');
  baseGrad.addColorStop(0.5, '#fdfbff');
  baseGrad.addColorStop(0.8, '#efe8fa');
  baseGrad.addColorStop(1, '#c0b0e0');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 256, 1024);

  // Fine crisp sheet lines
  for (let y = 0; y < 1024; y += 3) {
    const darkness = 0.08 + ((y * 17) % 10) * 0.015;
    ctx.fillStyle = `rgba(60, 42, 95, ${darkness.toFixed(3)})`;
    ctx.fillRect(0, y, 256, 1);
  }
  // Subtle deckle shadow near spine/edges
  const edgeShade = ctx.createLinearGradient(0, 0, 0, 1024);
  edgeShade.addColorStop(0, 'rgba(20, 10, 40, 0.16)');
  edgeShade.addColorStop(0.05, 'rgba(20, 10, 40, 0)');
  edgeShade.addColorStop(0.95, 'rgba(20, 10, 40, 0)');
  edgeShade.addColorStop(1, 'rgba(20, 10, 40, 0.16)');
  ctx.fillStyle = edgeShade;
  ctx.fillRect(0, 0, 256, 1024);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = gl.capabilities.getMaxAnisotropy();
  return tex;
}

/** Realistic embossed hardcover spine texture with raised ribs & typography */
function createSpineTexture(gl: THREE.WebGLRenderer): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, '#090414');
  grad.addColorStop(0.18, '#170b33');
  grad.addColorStop(0.5, '#211146');
  grad.addColorStop(0.82, '#170b33');
  grad.addColorStop(1, '#090414');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 1536);

  // Subtle linen cloth weave
  ctx.fillStyle = 'rgba(255,255,255,0.02)';
  for (let y = 0; y < 1536; y += 6) {
    ctx.fillRect(0, y, 256, 1);
  }

  // Raised metallic violet-silver spine bands
  [180, 200, 1336, 1356].forEach((y) => {
    const band = ctx.createLinearGradient(0, y, 256, y);
    band.addColorStop(0, 'rgba(139, 92, 246, 0.25)');
    band.addColorStop(0.5, 'rgba(196, 181, 253, 0.92)');
    band.addColorStop(1, 'rgba(139, 92, 246, 0.25)');
    ctx.fillStyle = band;
    ctx.fillRect(0, y, 256, 6);
  });

  // Crisp vertical spine typography
  ctx.save();
  ctx.translate(128, 768);
  ctx.rotate(Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f3efff';
  ctx.font = '600 44px "Georgia", serif';
  ctx.fillText('RAJAPRIYA SHANKAR', -120, 0);
  ctx.fillStyle = '#a78bfa';
  ctx.font = '500 28px system-ui, sans-serif';
  ctx.fillText('✦   MY PORTFOLIO', 330, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = gl.capabilities.getMaxAnisotropy();
  return tex;
}

/** Realistic matching back hardcover texture (looks sharp when rotated 360°) */
function createBackCoverTexture(gl: THREE.WebGLRenderer): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1733;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createRadialGradient(512, 860, 80, 512, 860, 1080);
  bg.addColorStop(0, '#1c0f3c');
  bg.addColorStop(0.55, '#0b0519');
  bg.addColorStop(1, '#04020a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1733);

  // Fine hairline border frame
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.42)';
  ctx.lineWidth = 4;
  ctx.strokeRect(58, 58, 908, 1617);
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 76, 872, 1581);

  // Subtle geometric diamond emblem
  ctx.save();
  ctx.translate(512, 710);
  ctx.fillStyle = '#a78bfa';
  ctx.beginPath();
  ctx.moveTo(0, -48);
  ctx.quadraticCurveTo(8, -8, 48, 0);
  ctx.quadraticCurveTo(8, 8, 0, 48);
  ctx.quadraticCurveTo(-8, 8, -48, 0);
  ctx.quadraticCurveTo(-8, -8, 0, -48);
  ctx.fill();
  ctx.restore();

  // Crisp editorial typography on back cover
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f4f2ff';
  ctx.font = '600 58px "Georgia", serif';
  ctx.fillText('Rajapriya Shankar', 512, 855);

  ctx.fillStyle = '#a78bfa';
  ctx.font = '500 28px system-ui, sans-serif';
  ctx.fillText('AI & ML ENGINEERING PORTFOLIO', 512, 920);

  ctx.strokeStyle = 'rgba(167, 139, 250, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(360, 975);
  ctx.lineTo(664, 975);
  ctx.stroke();

  ctx.fillStyle = 'rgba(214, 206, 240, 0.85)';
  ctx.font = '400 24px system-ui, sans-serif';
  ctx.fillText('Engineering Intelligence. Designing Experiences.', 512, 1035);
  ctx.fillText('Building the Future.', 512, 1075);

  // Footer motto
  ctx.fillStyle = 'rgba(196, 181, 253, 0.72)';
  ctx.font = '500 24px system-ui, sans-serif';
  ctx.fillText('LEARN   •   BUILD   •   INNOVATE', 512, 1560);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = gl.capabilities.getMaxAnisotropy();
  return tex;
}

/** Radiant inner portal glow texture inside the open book */
function createInnerPortalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 384, 20, 256, 384, 460);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.28, '#e9d5ff');
  grad.addColorStop(0.6, '#7c3aed');
  grad.addColorStop(1, '#1e1040');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 768);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const SpaceStars: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const ref = useRef<THREE.Points>(null);
  const count = isMobile ? 80 : 150;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 2] = -3 - Math.random() * 14;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.008;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#ddd6fe"
        transparent
        opacity={0.62}
        depthWrite={false}
      />
    </points>
  );
};

interface RealisticBookSceneProps {
  mode: BookIntroMode;
  isMobile: boolean;
  onRequestOpen: () => void;
  onOpenComplete: () => void;
  onCloseComplete: () => void;
}

const RealisticBookScene: React.FC<RealisticBookSceneProps> = ({
  mode,
  isMobile,
  onRequestOpen,
  onOpenComplete,
  onCloseComplete,
}) => {
  const { gl, camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const bookRef = useRef<THREE.Group>(null);
  const coverPivotRef = useRef<THREE.Group>(null);
  const page1Ref = useRef<THREE.Group>(null);
  const page2Ref = useRef<THREE.Group>(null);
  const page3Ref = useRef<THREE.Group>(null);
  const page4Ref = useRef<THREE.Group>(null);
  const portalMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const innerLightRef = useRef<THREE.PointLight>(null);

  const downPosRef = useRef<{ x: number; y: number } | null>(null);
  const [hovered, setHovered] = useState(false);

  // Load real cover image and compose razor-sharp vector + wave texture
  const rawFrontTex = useLoader(THREE.TextureLoader, '/images/book-cover-hd.png');
  const frontTex = useMemo(
    () => createCrispFrontCoverTexture(rawFrontTex.image as HTMLImageElement, gl),
    [rawFrontTex, gl]
  );
  const pageEdgeTex = useMemo(() => createPageEdgeTexture(gl), [gl]);
  const spineTex = useMemo(() => createSpineTexture(gl), [gl]);
  const backTex = useMemo(() => createBackCoverTexture(gl), [gl]);
  const portalTex = useMemo(() => createInnerPortalTexture(), []);

  useEffect(() => {
    return () => {
      frontTex.dispose();
      pageEdgeTex.dispose();
      spineTex.dispose();
      backTex.dispose();
      portalTex.dispose();
    };
  }, [frontTex, pageEdgeTex, spineTex, backTex, portalTex]);

  // Subtle floating bob when closed & idle (OrbitControls handles 360° drag rotation)
  useFrame(({ clock }) => {
    if (!bookRef.current || mode !== 'closed') return;
    const t = clock.getElapsedTime();
    bookRef.current.position.y = 0.28 + Math.sin(t * 1.1) * 0.08;
    const targetScale = hovered ? (isMobile ? 0.92 : 1.03) : isMobile ? 0.88 : 1.0;
    const s = THREE.MathUtils.lerp(bookRef.current.scale.x, targetScale, 0.08);
    bookRef.current.scale.set(s, s, s);
  });

  // Update cursor hint when hovering book
  useEffect(() => {
    if (mode !== 'closed') return;
    document.body.style.cursor = hovered ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered, mode]);

  // OPENING ANIMATION (closed -> swing front cover -> fan pages -> glow -> dive into portfolio)
  useEffect(() => {
    if (mode !== 'opening' || !bookRef.current || !coverPivotRef.current) return;
    const controls = controlsRef.current;
    if (controls) controls.enabled = false;

    const tl = gsap.timeline({ onComplete: onOpenComplete });

    // Bring camera smoothly back to front-center from ANY 360° orbit angle
    tl.to(
      camera.position,
      {
        x: 0.35,
        y: 0.12,
        z: isMobile ? 12.2 : 10.2,
        duration: 0.65,
        ease: 'power2.inOut',
        onUpdate: () => {
          camera.lookAt(0, 0.1, 0);
        },
      },
      0
    );

    if (controls) {
      tl.to(controls.target, { x: 0, y: 0.1, z: 0, duration: 0.65, ease: 'power2.inOut' }, 0);
    }

    tl.to(bookRef.current.position, { x: 0.52, y: 0.1, z: 0.25, duration: 0.95, ease: 'power3.inOut' }, 0.15)
      .to(bookRef.current.rotation, { x: 0.02, y: 0.12, z: 0, duration: 0.95, ease: 'power3.inOut' }, 0.15)
      .to(
        coverPivotRef.current.rotation,
        { y: -Math.PI * 0.88, duration: 1.35, ease: 'power3.inOut' },
        0.35
      );

    [page1Ref, page2Ref, page3Ref, page4Ref].forEach((ref, idx) => {
      if (!ref.current) return;
      tl.to(
        ref.current.rotation,
        { y: -Math.PI * (0.8 - idx * 0.075), duration: 1.05, ease: 'power2.inOut' },
        0.48 + idx * 0.08
      );
    });

    if (portalMatRef.current) {
      tl.to(portalMatRef.current, { opacity: 1, duration: 0.9, ease: 'power2.out' }, 0.65);
    }
    if (innerLightRef.current) {
      tl.to(innerLightRef.current, { intensity: 6.5, duration: 0.95, ease: 'power2.out' }, 0.65);
    }

    tl.to(
      camera.position,
      {
        x: 0.42,
        y: 0.1,
        z: 2.2,
        duration: 1.25,
        ease: 'power3.inOut',
      },
      1.15
    );

    return () => {
      tl.kill();
    };
  }, [mode, camera, isMobile, onOpenComplete]);

  // CLOSING ANIMATION (portfolio shrinks back into open book -> pages close -> cover shuts)
  useEffect(() => {
    if (mode !== 'closing' || !bookRef.current || !coverPivotRef.current) return;
    const controls = controlsRef.current;
    if (controls) controls.enabled = false;

    camera.position.set(0.42, 0.1, 3.0);
    camera.lookAt(0.25, 0.1, 0);
    bookRef.current.position.set(0.52, 0.1, 0.25);
    bookRef.current.rotation.set(0.02, 0.12, 0);
    coverPivotRef.current.rotation.y = -Math.PI * 0.88;
    [page1Ref, page2Ref, page3Ref, page4Ref].forEach((ref, idx) => {
      if (ref.current) ref.current.rotation.y = -Math.PI * (0.8 - idx * 0.075);
    });
    if (portalMatRef.current) portalMatRef.current.opacity = 1;
    if (innerLightRef.current) innerLightRef.current.intensity = 6;

    const tl = gsap.timeline({
      onComplete: () => {
        if (controls) {
          controls.target.set(0, 0.18, 0);
          controls.enabled = true;
          controls.update();
        }
        onCloseComplete();
      },
    });

    tl.to(
      camera.position,
      {
        x: 0,
        y: 0.18,
        z: isMobile ? 13.4 : 11.2,
        duration: 1.35,
        ease: 'power3.inOut',
        onUpdate: () => camera.lookAt(0, 0.1, 0),
      },
      0.15
    );

    if (portalMatRef.current) {
      tl.to(portalMatRef.current, { opacity: 0.08, duration: 0.85, ease: 'power2.in' }, 0.35);
    }
    if (innerLightRef.current) {
      tl.to(innerLightRef.current, { intensity: 0.3, duration: 0.85, ease: 'power2.in' }, 0.35);
    }

    [page4Ref, page3Ref, page2Ref, page1Ref].forEach((ref, idx) => {
      if (!ref.current) return;
      tl.to(
        ref.current.rotation,
        { y: 0, duration: 0.72, ease: 'power2.inOut' },
        0.48 + idx * 0.06
      );
    });

    tl.to(
      coverPivotRef.current.rotation,
      { y: 0, duration: 1.05, ease: 'power3.inOut' },
      0.62
    )
      .to(bookRef.current.position, { x: 0, y: 0.28, z: 0, duration: 1.0, ease: 'power3.inOut' }, 0.65)
      .to(bookRef.current.rotation, { x: 0.04, y: -0.26, z: 0, duration: 1.0, ease: 'power3.inOut' }, 0.65);

    return () => {
      tl.kill();
    };
  }, [mode, camera, isMobile, onCloseComplete]);

  // Clean click vs 360° drag distinction
  const handlePointerDown = (e: { clientX: number; clientY: number }) => {
    downPosRef.current = { x: e.clientX, y: e.clientY };
  };
  const handlePointerUp = (e: { clientX: number; clientY: number }) => {
    if (!downPosRef.current || mode !== 'closed') return;
    const dist = Math.hypot(
      e.clientX - downPosRef.current.x,
      e.clientY - downPosRef.current.y
    );
    downPosRef.current = null;
    if (dist < 6) onRequestOpen();
  };

  return (
    <>
      <ambientLight intensity={0.95} color="#f5f3ff" />
      <directionalLight position={[5, 6, 7]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-5, 3, -5]} intensity={0.9} color="#ddd6fe" />
      <pointLight position={[-3.5, 2.5, 3]} intensity={1.1} color="#a855f7" distance={15} />
      <pointLight position={[3.5, -2, -2]} intensity={0.85} color="#6366f1" distance={14} />

      {/* Full 360° drag rotation */}
      <OrbitControls
        ref={controlsRef}
        target={[0, 0.18, 0]}
        enableDamping
        dampingFactor={0.065}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={0.18}
        maxPolarAngle={Math.PI - 0.18}
        rotateSpeed={0.85}
      />

      {/* Realistic Multi-Part Hardcover Book (drag to rotate 360°, click to open) */}
      <group
        ref={bookRef}
        position={[0, 0.28, 0]}
        rotation={[0.04, -0.26, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {/* BACK HARDCOVER BOARD */}
        <mesh position={[0, 0, -BOOK_DEPTH / 2 + BOARD_T / 2]}>
          <boxGeometry args={[COVER_W, COVER_H, BOARD_T]} />
          <meshStandardMaterial color="#120926" roughness={0.44} metalness={0.18} />
        </mesh>

        {/* Back Cover Artwork (crisp unlit when rotated 360°) */}
        <mesh
          position={[0, 0, -BOOK_DEPTH / 2 - 0.003]}
          rotation={[0, Math.PI, 0]}
        >
          <planeGeometry args={[COVER_W, COVER_H]} />
          <meshBasicMaterial map={backTex} toneMapped={false} />
        </mesh>

        {/* Inside Back Endpaper */}
        <mesh position={[0, 0, -BOOK_DEPTH / 2 + BOARD_T + 0.002]}>
          <planeGeometry args={[COVER_W - 0.08, COVER_H - 0.1]} />
          <meshStandardMaterial color="#1a0d38" roughness={0.68} />
        </mesh>

        {/* REALISTIC LEFT SPINE WITH EMBOSSED TEXT & RIBS */}
        <mesh
          position={[-COVER_W / 2 - 0.003, 0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
        >
          <planeGeometry args={[BOOK_DEPTH, COVER_H]} />
          <meshStandardMaterial map={spineTex} roughness={0.38} metalness={0.22} />
        </mesh>
        {/* Structural spine slab */}
        <mesh position={[-COVER_W / 2 + BOARD_T * 0.45, 0, 0]}>
          <boxGeometry args={[BOARD_T * 0.9, COVER_H, BOOK_DEPTH]} />
          <meshStandardMaterial color="#140a2c" roughness={0.42} metalness={0.2} />
        </mesh>

        {/* Woven Violet-Silver Headband & Tailband */}
        <mesh position={[-COVER_W / 2 + 0.08, PAGE_H / 2 - 0.015, 0]}>
          <boxGeometry args={[0.14, 0.055, PAGE_D + 0.015]} />
          <meshStandardMaterial color="#7c3aed" roughness={0.65} />
        </mesh>
        <mesh position={[-COVER_W / 2 + 0.08, -PAGE_H / 2 + 0.015, 0]}>
          <boxGeometry args={[0.14, 0.055, PAGE_D + 0.015]} />
          <meshStandardMaterial color="#7c3aed" roughness={0.65} />
        </mesh>

        {/* Silk Satin Ribbon Bookmark peeking neatly beneath the page block */}
        <mesh position={[0.25, -COVER_H / 2 - 0.14, 0.02]} rotation={[0.05, 0, -0.06]}>
          <boxGeometry args={[0.14, 0.36, 0.012]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            emissiveIntensity={0.22}
            roughness={0.38}
            metalness={0.2}
          />
        </mesh>

        {/* THICK RECESSED STACKED PAPER PAGE BLOCK */}
        <mesh position={[-OVERHANG / 2 + 0.01, 0, 0]}>
          <boxGeometry args={[PAGE_W, PAGE_H, PAGE_D]} />
          <meshStandardMaterial
            map={pageEdgeTex}
            roughness={0.78}
            metalness={0.02}
          />
        </mesh>

        {/* Glowing Inner Portal Plane revealed when cover swings open */}
        <mesh position={[-OVERHANG / 2 + 0.015, 0, PAGE_D / 2 + 0.003]}>
          <planeGeometry args={[PAGE_W - 0.06, PAGE_H - 0.08]} />
          <meshBasicMaterial
            ref={portalMatRef}
            map={portalTex}
            transparent
            opacity={0.06}
            toneMapped={false}
          />
        </mesh>

        <pointLight
          ref={innerLightRef}
          position={[0.1, 0, PAGE_D / 2 + 0.4]}
          color="#ddd6fe"
          intensity={0.25}
          distance={9}
        />

        {/* 4 Fanning Ivory Inner Paper Sheets */}
        {[page4Ref, page3Ref, page2Ref, page1Ref].map((pRef, idx) => (
          <group
            key={idx}
            ref={pRef}
            position={[-COVER_W / 2 + BOARD_T, 0, PAGE_D / 2 + idx * 0.005]}
          >
            <mesh position={[PAGE_W / 2, 0, 0]}>
              <planeGeometry args={[PAGE_W - 0.04, PAGE_H - 0.06]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#f7f4ff' : '#ede7fb'}
                roughness={0.82}
                metalness={0.02}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        ))}

        {/* HINGED FRONT HARDCOVER (pivots realistically around left spine) */}
        <group
          ref={coverPivotRef}
          position={[-COVER_W / 2 + BOARD_T * 0.45, 0, BOOK_DEPTH / 2 - BOARD_T / 2]}
        >
          {/* Hardcover board slab */}
          <mesh position={[COVER_W / 2 - BOARD_T * 0.45, 0, 0]}>
            <boxGeometry args={[COVER_W, COVER_H, BOARD_T]} />
            <meshStandardMaterial
              color="#140a2c"
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>

          {/* ULTRA-CRISP FRONT COVER (unlit basic material = ZERO glare dot, 100% sharp text!) */}
          <mesh position={[COVER_W / 2 - BOARD_T * 0.45, 0, BOARD_T / 2 + 0.004]}>
            <planeGeometry args={[COVER_W, COVER_H]} />
            <meshBasicMaterial
              map={frontTex}
              toneMapped={false}
            />
          </mesh>

          {/* Subtle violet metallic edge frame around front cover */}
          <mesh position={[COVER_W - BOARD_T * 0.45 + 0.002, 0, 0]}>
            <boxGeometry args={[0.014, COVER_H, BOARD_T + 0.004]} />
            <meshStandardMaterial
              color="#a78bfa"
              emissive="#6d28d9"
              emissiveIntensity={0.45}
              roughness={0.25}
              metalness={0.7}
            />
          </mesh>

          {/* Inside front hardcover lining */}
          <mesh
            position={[COVER_W / 2 - BOARD_T * 0.45, 0, -BOARD_T / 2 - 0.002]}
            rotation={[0, Math.PI, 0]}
          >
            <planeGeometry args={[COVER_W - 0.08, COVER_H - 0.1]} />
            <meshStandardMaterial color="#1a0d38" roughness={0.68} />
          </mesh>
        </group>
      </group>

      {/* Subtle dark reflective shadow surface beneath the book */}
      <mesh position={[0, -3.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.2, 64]} />
        <meshStandardMaterial
          color="#1b0e38"
          emissive="#4c1d95"
          emissiveIntensity={0.18}
          roughness={0.25}
          metalness={0.65}
          transparent
          opacity={0.35}
        />
      </mesh>
    </>
  );
};

export const BookIntro: React.FC<BookIntroProps> = ({
  mode,
  onRequestOpen,
  onOpenComplete,
  onCloseComplete,
  onSkip,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    setIsMobile(mq.matches);
    const listener = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', listener);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      mq.removeEventListener('change', listener);
    };
  }, []);

  const handleOpenDone = useCallback(() => {
    onOpenComplete();
  }, [onOpenComplete]);

  const handleCloseDone = useCallback(() => {
    onCloseComplete();
  }, [onCloseComplete]);

  // Keyboard support: Enter/Space opens closed book, Escape skips
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mode === 'closed') onSkip();
      if ((e.key === 'Enter' || e.key === ' ') && mode === 'closed') {
        e.preventDefault();
        onRequestOpen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onRequestOpen, onSkip]);

  const cssFallback = (
    <div className="flex h-full w-full items-center justify-center">
      <button
        type="button"
        onClick={onRequestOpen}
        className="h-[390px] w-[230px] overflow-hidden rounded-xl border border-violet-400/50 shadow-[0_0_60px_rgba(139,92,246,0.45)]"
      >
        <img
          src="/images/book-cover-hd.png"
          alt="Rajapriya Shankar Portfolio Book Cover"
          className="h-full w-full object-cover"
        />
      </button>
    </div>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D Portfolio Book"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 68% 64% at 50% 48%, #210e48 0%, #0d0522 48%, #03010a 100%)',
      }}
    >
      {/* Skip Intro Button */}
      {mode === 'closed' && (
        <button
          type="button"
          onClick={onSkip}
          className="pointer-events-auto absolute right-6 top-6 z-30 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-zinc-300 backdrop-blur-md transition-all hover:border-violet-400/70 hover:bg-violet-500/20 hover:text-white"
        >
          Skip Intro
        </button>
      )}

      {/* Soft violet emergence light during opening / closing */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-[950ms] ${
          mode === 'opening' ? 'opacity-90' : mode === 'closing' ? 'opacity-50' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(237,233,254,0.6) 0%, rgba(139,92,246,0.34) 30%, transparent 68%)',
        }}
      />

      {/* Full-Screen 3D Book Canvas */}
      <div className="relative z-10 h-full w-full">
        <SceneErrorBoundary fallback={cssFallback}>
          <Canvas
            camera={{
              position: [0, 0.18, isMobile ? 13.4 : 11.2],
              fov: 38,
            }}
            dpr={[1, 2]}
            gl={{
              antialias: true,
              alpha: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
              powerPreference: 'high-performance',
            }}
          >
            <SpaceStars isMobile={isMobile} />
            <Suspense fallback={null}>
              <RealisticBookScene
                mode={mode}
                isMobile={isMobile}
                onRequestOpen={onRequestOpen}
                onOpenComplete={handleOpenDone}
                onCloseComplete={handleCloseDone}
              />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
      </div>

      {/* Minimal Interactive Hint */}
      <div
        className={`pointer-events-none absolute bottom-7 left-0 right-0 z-30 flex flex-col items-center gap-1.5 px-6 text-center transition-all duration-[400ms] ${
          mode === 'closed' ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.26em] text-violet-100/90">
          Enter My World
        </p>
        <p className="font-mono text-[0.65rem] tracking-[0.16em] text-violet-200/70">
          {isMobile
            ? 'Drag to rotate 360° · Tap the book to open'
            : 'Drag to rotate 360° · Click the book to open'}
        </p>
      </div>
    </div>
  );
};
