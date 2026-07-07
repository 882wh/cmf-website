import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: 'left' | 'center' | 'right';
  tag?: keyof JSX.IntrinsicElements;
  wordLines?: boolean;
  onLetterAnimationComplete?: () => void;
}

const SplitText = ({
  text,
  className = '',
  delay = 50,
  duration = 1.25,
  ease = 'power3.out',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'center',
  tag = 'p',
  wordLines = false,
  onLetterAnimationComplete,
}: SplitTextProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const letters = useMemo(
    () => {
      if (wordLines) {
        return text.split(' ').map((word, wordIndex) => (
          <span className="split-word block whitespace-nowrap" key={`${word}-${wordIndex}`}>
            {word.split('').map((char, charIndex) => (
              <span className="split-char inline-block" key={`${word}-${wordIndex}-${char}-${charIndex}`}>
                {char}
              </span>
            ))}
          </span>
        ));
      }

      const words = text.split(' ');

      return words.map((word, wordIndex) => (
        <span className="split-word inline-block whitespace-nowrap" key={`${word}-${wordIndex}`}>
          {word.split('').map((char, charIndex) => (
            <span className="split-char inline-block" key={`${word}-${wordIndex}-${char}-${charIndex}`}>
              {char}
            </span>
          ))}
          {wordIndex < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
        </span>
      ));
    },
    [text, wordLines],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const targets = el.querySelectorAll('.split-char');
    const startPct = (1 - threshold) * 100;
    const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
    const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
    const marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px';
    const sign =
      marginValue === 0
        ? ''
        : marginValue < 0
          ? `-=${Math.abs(marginValue)}${marginUnit}`
          : `+=${marginValue}${marginUnit}`;
    const start = `top ${startPct}%${sign}`;

    const tween = gsap.fromTo(
      targets,
      { ...from },
      {
        ...to,
        duration,
        ease,
        stagger: delay / 1000,
        paused: true,
        onComplete: onLetterAnimationComplete,
      },
    );

    const trigger = ScrollTrigger.create({
      trigger: el,
      start,
      onEnter: () => tween.restart(),
      onEnterBack: () => tween.restart(),
      onLeave: () => tween.reverse(),
      onLeaveBack: () => tween.reverse(),
    });

    return () => {
      trigger.kill();
      tween.kill();
    };
  }, [delay, duration, ease, from, onLetterAnimationComplete, rootMargin, threshold, to]);

  const Tag = tag;

  return (
    <Tag
      ref={ref as never}
      className={`split-parent inline-block overflow-hidden whitespace-normal break-words ${className}`}
      style={{ textAlign, willChange: 'transform, opacity' }}
    >
      {letters}
    </Tag>
  );
};

export default SplitText;
