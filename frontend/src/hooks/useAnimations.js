import { useEffect, useRef, useState } from 'react';

// ============================================
// HOOK - Intersection Observer pour animations
// Détecte quand un élément entre dans le viewport
// ============================================

export const useScrollAnimation = (options = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Une fois visible, reste visible (pas de re-animation)
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px 0px -50px 0px',
        ...options
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.threshold, options.rootMargin]);

  return [ref, isVisible];
};

// ============================================
// HOOK - Animation de compteur
// Anime un nombre de 0 à la valeur cible
// ============================================

export const useCountUp = (end, duration = 2000, startOnView = true) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.5 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (startOnView && !isVisible) return;
    if (hasAnimated) return;

    setHasAnimated(true);
    
    const startTime = Date.now();
    const endValue = typeof end === 'string' ? parseFloat(end.replace(/[^0-9.]/g, '')) : end;
    
    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      setCount(Math.floor(easeOut * endValue));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration, isVisible, startOnView, hasAnimated]);

  return [ref, count];
};

// ============================================
// COMPOSANT - Wrapper pour animations au scroll
// ============================================

export const AnimateOnScroll = ({ 
  children, 
  animation = 'slide-up', 
  delay = 0,
  className = '' 
}) => {
  const [ref, isVisible] = useScrollAnimation();
  
  const delayClass = delay > 0 ? `stagger-${Math.min(delay, 6)}` : '';
  
  return (
    <div 
      ref={ref} 
      className={`${animation} ${isVisible ? 'visible' : ''} ${delayClass} ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================
// COMPOSANT - Compteur animé amélioré
// ============================================

export const AnimatedNumber = ({ 
  value, 
  suffix = '', 
  prefix = '',
  duration = 2000,
  className = '' 
}) => {
  const [ref, count] = useCountUp(value, duration);
  
  return (
    <span ref={ref} className={`counter-value ${className}`}>
      {prefix}{count.toLocaleString('fr-FR')}{suffix}
    </span>
  );
};

export default useScrollAnimation;
