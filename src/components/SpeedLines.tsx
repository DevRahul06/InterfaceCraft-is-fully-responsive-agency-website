const lines = [
  { top: "14%", width: 340, delay: 0, duration: 5.2 },
  { top: "28%", width: 220, delay: 1.4, duration: 4.4 },
  { top: "46%", width: 420, delay: 0.7, duration: 6 },
  { top: "62%", width: 260, delay: 2.2, duration: 4.8 },
  { top: "78%", width: 360, delay: 1.1, duration: 5.6 },
];

/** Diagonal light streaks that sweep across the hero, echoing motion and speed. */
export const SpeedLines = () => (
  <div className="speed-lines" aria-hidden="true">
    {lines.map((line, index) => (
      <span
        key={index}
        style={{
          top: line.top,
          width: line.width,
          animationDelay: `${line.delay}s`,
          animationDuration: `${line.duration}s`,
        }}
      />
    ))}
  </div>
);
