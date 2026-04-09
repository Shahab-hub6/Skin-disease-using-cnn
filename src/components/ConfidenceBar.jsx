import { useEffect, useState, useRef } from 'react';

export default function ConfidenceBar({ label, percentage, color, delay = 0, size = 'normal' }) {
  const [displayPercentage, setDisplayPercentage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      const duration = 1500;
      const steps = 60;
      const increment = percentage / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= percentage) {
          setDisplayPercentage(percentage);
          clearInterval(interval);
        } else {
          setDisplayPercentage(Math.round(current * 10) / 10);
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, percentage, delay]);

  const barHeight = size === 'large' ? 'h-5' : size === 'small' ? 'h-2' : 'h-3';
  const textSize = size === 'large' ? 'text-base' : size === 'small' ? 'text-xs' : 'text-sm';

  const getBarColor = () => {
    if (color) return color;
    if (percentage >= 70) return 'bg-gradient-to-r from-success to-emerald-400';
    if (percentage >= 40) return 'bg-gradient-to-r from-yellow-400 to-amber-400';
    return 'bg-gradient-to-r from-orange-400 to-red-400';
  };

  return (
    <div ref={barRef} className="w-full">
      <div className={`flex items-center justify-between mb-1.5 ${textSize}`}>
        <span className="font-medium text-gray-700">{label}</span>
        <span className="font-bold text-gray-900">{displayPercentage.toFixed(1)}%</span>
      </div>
      <div className={`${barHeight} bg-gray-100 rounded-full overflow-hidden`}>
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${getBarColor()}`}
          style={{
            width: isVisible ? `${percentage}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}
