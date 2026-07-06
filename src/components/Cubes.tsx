import { useCallback, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import gsap from 'gsap';
import './Cubes.css';

type CellGap = number | { row?: number; col?: number };

interface CubesProps {
  gridSize?: number;
  gridRows?: number;
  cubeSize?: number;
  cubeEdgeSize?: number;
  maxAngle?: number;
  radius?: number;
  easing?: string;
  duration?: {
    enter: number;
    leave: number;
  };
  cellGap?: CellGap;
  cubeScale?: number;
  borderStyle?: string;
  faceRadius?: string;
  faceColor?: string;
  shadow?: boolean | string;
  autoAnimate?: boolean;
  rippleOnClick?: boolean;
  rippleColor?: string;
  rippleSpeed?: number;
}

type CubesCSSProperties = CSSProperties & {
  '--cube-face-border': string;
  '--cube-face-bg': string;
  '--cube-face-radius': string;
  '--cube-face-shadow': string;
  '--cube-edge-size': string;
  '--cube-grid-columns': number;
  '--cube-grid-rows': number;
  '--cube-scale': number;
};

const Cubes = ({
  gridSize = 10,
  gridRows,
  cubeSize,
  cubeEdgeSize,
  maxAngle = 45,
  radius = 3,
  easing = 'power3.out',
  duration = { enter: 0.3, leave: 0.6 },
  cellGap,
  cubeScale = 1,
  borderStyle = '1px solid #fff',
  faceRadius = '0px',
  faceColor = '#120F17',
  shadow = false,
  autoAnimate = true,
  rippleOnClick = true,
  rippleColor = '#fff',
  rippleSpeed = 2,
}: CubesProps) => {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userActiveRef = useRef(false);
  const simPosRef = useRef({ x: 0, y: 0 });
  const simTargetRef = useRef({ x: 0, y: 0 });
  const simRAFRef = useRef<number | null>(null);
  const rowCount = gridRows ?? gridSize;

  const colGap =
    typeof cellGap === 'number'
      ? `${cellGap}px`
      : cellGap?.col !== undefined
        ? `${cellGap.col}px`
        : '5%';
  const rowGap =
    typeof cellGap === 'number'
      ? `${cellGap}px`
      : cellGap?.row !== undefined
        ? `${cellGap.row}px`
        : '5%';

  const enterDur = duration.enter;
  const leaveDur = duration.leave;

  const tiltAt = useCallback(
    (rowCenter: number, colCenter: number) => {
      if (!sceneRef.current) return;

      sceneRef.current.querySelectorAll<HTMLElement>('.cube').forEach((cube) => {
        const r = Number(cube.dataset.row);
        const c = Number(cube.dataset.col);
        const dist = Math.hypot(r - rowCenter, c - colCenter);

        if (dist <= radius) {
          const pct = 1 - dist / radius;
          const angle = pct * maxAngle;
          gsap.to(cube, {
            duration: enterDur,
            ease: easing,
            overwrite: true,
            rotateX: -angle,
            rotateY: angle,
          });
        } else {
          gsap.to(cube, {
            duration: leaveDur,
            ease: 'power3.out',
            overwrite: true,
            rotateX: 0,
            rotateY: 0,
          });
        }
      });
    },
    [easing, enterDur, leaveDur, maxAngle, radius],
  );

  const onPointerMove = useCallback(
    (event: PointerEvent) => {
      if (!sceneRef.current) return;

      userActiveRef.current = true;
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);

      const rect = sceneRef.current.getBoundingClientRect();
      const cellW = rect.width / gridSize;
      const cellH = rect.height / rowCount;
      const colCenter = (event.clientX - rect.left) / cellW;
      const rowCenter = (event.clientY - rect.top) / cellH;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => tiltAt(rowCenter, colCenter));

      idleTimerRef.current = setTimeout(() => {
        userActiveRef.current = false;
      }, 3000);
    },
    [gridSize, rowCount, tiltAt],
  );

  const resetAll = useCallback(() => {
    if (!sceneRef.current) return;

    sceneRef.current.querySelectorAll<HTMLElement>('.cube').forEach((cube) =>
      gsap.to(cube, {
        duration: leaveDur,
        rotateX: 0,
        rotateY: 0,
        ease: 'power3.out',
      }),
    );
  }, [leaveDur]);

  const onTouchMove = useCallback(
    (event: TouchEvent) => {
      if (!sceneRef.current || !event.touches[0]) return;

      event.preventDefault();
      userActiveRef.current = true;
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);

      const rect = sceneRef.current.getBoundingClientRect();
      const cellW = rect.width / gridSize;
      const cellH = rect.height / rowCount;
      const touch = event.touches[0];
      const colCenter = (touch.clientX - rect.left) / cellW;
      const rowCenter = (touch.clientY - rect.top) / cellH;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => tiltAt(rowCenter, colCenter));

      idleTimerRef.current = setTimeout(() => {
        userActiveRef.current = false;
      }, 3000);
    },
    [gridSize, rowCount, tiltAt],
  );

  const onTouchStart = useCallback(() => {
    userActiveRef.current = true;
  }, []);

  const onTouchEnd = useCallback(() => {
    resetAll();
  }, [resetAll]);

  const onClick = useCallback(
    (event: MouseEvent) => {
      if (!rippleOnClick || !sceneRef.current) return;

      const rect = sceneRef.current.getBoundingClientRect();
      const cellW = rect.width / gridSize;
      const cellH = rect.height / rowCount;
      const colHit = Math.floor((event.clientX - rect.left) / cellW);
      const rowHit = Math.floor((event.clientY - rect.top) / cellH);
      const baseRingDelay = 0.15;
      const baseAnimDur = 0.3;
      const baseHold = 0.6;
      const spreadDelay = baseRingDelay / rippleSpeed;
      const animDuration = baseAnimDur / rippleSpeed;
      const holdTime = baseHold / rippleSpeed;
      const rings: Record<number, HTMLElement[]> = {};

      sceneRef.current.querySelectorAll<HTMLElement>('.cube').forEach((cube) => {
        const r = Number(cube.dataset.row);
        const c = Number(cube.dataset.col);
        const dist = Math.hypot(r - rowHit, c - colHit);
        const ring = Math.round(dist);
        rings[ring] ||= [];
        rings[ring].push(cube);
      });

      Object.keys(rings)
        .map(Number)
        .sort((a, b) => a - b)
        .forEach((ring) => {
          const delay = ring * spreadDelay;
          const faces = rings[ring].flatMap((cube) =>
            Array.from(cube.querySelectorAll<HTMLElement>('.cube-face')),
          );

          gsap.to(faces, {
            backgroundColor: rippleColor,
            duration: animDuration,
            delay,
            ease: 'power3.out',
          });
          gsap.to(faces, {
            backgroundColor: (_index, target) => (target as HTMLElement).dataset.baseColor || faceColor,
            duration: animDuration,
            delay: delay + animDuration + holdTime,
            ease: 'power3.out',
          });
        });
    },
    [faceColor, gridSize, rippleColor, rippleOnClick, rippleSpeed, rowCount],
  );

  useEffect(() => {
    if (!autoAnimate || !sceneRef.current) return undefined;

    simPosRef.current = {
      x: Math.random() * gridSize,
      y: Math.random() * rowCount,
    };
    simTargetRef.current = {
      x: Math.random() * gridSize,
      y: Math.random() * rowCount,
    };

    const speed = 0.02;
    const loop = () => {
      if (!userActiveRef.current) {
        const pos = simPosRef.current;
        const tgt = simTargetRef.current;
        pos.x += (tgt.x - pos.x) * speed;
        pos.y += (tgt.y - pos.y) * speed;
        tiltAt(pos.y, pos.x);

        if (Math.hypot(pos.x - tgt.x, pos.y - tgt.y) < 0.1) {
          simTargetRef.current = {
            x: Math.random() * gridSize,
            y: Math.random() * rowCount,
          };
        }
      }
      simRAFRef.current = requestAnimationFrame(loop);
    };

    simRAFRef.current = requestAnimationFrame(loop);

    return () => {
      if (simRAFRef.current !== null) {
        cancelAnimationFrame(simRAFRef.current);
      }
    };
  }, [autoAnimate, gridSize, rowCount, tiltAt]);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return undefined;

    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', resetAll);
    el.addEventListener('click', onClick);
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', resetAll);
      el.removeEventListener('click', onClick);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);

      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [onClick, onPointerMove, onTouchEnd, onTouchMove, onTouchStart, resetAll]);

  const cells = Array.from({ length: gridSize });
  const rows = Array.from({ length: rowCount });
  const sceneStyle: CSSProperties = {
    gridTemplateColumns: cubeSize ? `repeat(${gridSize}, ${cubeSize}px)` : `repeat(${gridSize}, 1fr)`,
    gridTemplateRows: cubeSize ? `repeat(${rowCount}, ${cubeSize}px)` : `repeat(${rowCount}, 1fr)`,
    columnGap: colGap,
    rowGap: rowGap,
  };
  const wrapperStyle: CubesCSSProperties = {
    '--cube-face-border': borderStyle,
    '--cube-face-bg': faceColor,
    '--cube-face-radius': faceRadius,
    '--cube-face-shadow': shadow === true ? '0 18px 30px rgba(15, 23, 42, 0.2)' : shadow || 'none',
    '--cube-edge-size': cubeEdgeSize ? `${cubeEdgeSize}px` : 'calc(100% * var(--cube-scale))',
    '--cube-grid-columns': gridSize,
    '--cube-grid-rows': rowCount,
    '--cube-scale': cubeScale,
    ...(cubeSize
      ? {
          width: `${gridSize * cubeSize}px`,
          height: `${rowCount * cubeSize}px`,
        }
      : {}),
  };

  return (
    <div className="cubes-animation" style={wrapperStyle}>
      <div ref={sceneRef} className="cubes-animation--scene" style={sceneStyle}>
        {rows.map((_, r) =>
          cells.map((__, c) => (
            <div key={`${r}-${c}`} className="cube" data-row={r} data-col={c}>
              <div className="cube-face cube-face--top" data-base-color={faceColor} />
              <div className="cube-face cube-face--bottom" data-base-color={faceColor} />
              <div className="cube-face cube-face--left" data-base-color={faceColor} />
              <div className="cube-face cube-face--right" data-base-color={faceColor} />
              <div className="cube-face cube-face--front" data-base-color={faceColor} />
              <div className="cube-face cube-face--back" data-base-color={faceColor} />
            </div>
          )),
        )}
      </div>
    </div>
  );
};

export default Cubes;
