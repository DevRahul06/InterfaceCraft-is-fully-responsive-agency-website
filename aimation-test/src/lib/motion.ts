export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeInOut = [0.65, 0, 0.35, 1] as const;
export const softSpring = { stiffness: 120, damping: 20, mass: 0.8 };
export const snappySpring = { stiffness: 300, damping: 28 };
export const reveal = { hidden: { opacity: 0, y: 36, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.85, ease: easeOutExpo } } };
export const viewport = { once: true, amount: 0.2 } as const;
