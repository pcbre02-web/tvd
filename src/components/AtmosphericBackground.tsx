import React from 'react';

const EMBERS = [
  { left: '8%', size: 3, duration: '15s', delay: '0s', color: '#990000' },
  { left: '16%', size: 2, duration: '19s', delay: '3s', color: '#c5a059' },
  { left: '27%', size: 2.5, duration: '14s', delay: '7s', color: '#990000' },
  { left: '39%', size: 2, duration: '21s', delay: '2s', color: '#c5a059' },
  { left: '52%', size: 3, duration: '17s', delay: '5s', color: '#990000' },
  { left: '64%', size: 2, duration: '16s', delay: '9s', color: '#c5a059' },
  { left: '76%', size: 2.5, duration: '20s', delay: '1s', color: '#990000' },
  { left: '88%', size: 2, duration: '18s', delay: '6s', color: '#c5a059' },
  { left: '94%', size: 3, duration: '15s', delay: '11s', color: '#990000' }
];

export const AtmosphericBackground: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle radial nocturnal vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(102, 0, 0, 0.14) 0%, rgba(10, 10, 12, 0.94) 55%, #0a0a0c 100%)'
        }}
      />

      {/* Drifting gothic mist layers */}
      <div
        className="animate-mist absolute -inset-x-24 top-1/4 h-96 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(197, 160, 89, 0.05) 0%, rgba(102, 0, 0, 0.06) 45%, transparent 75%)'
        }}
      />
      <div
        className="animate-mist absolute -inset-x-24 bottom-0 h-80 rounded-full blur-3xl"
        style={{
          animationDelay: '-9s',
          background:
            'radial-gradient(ellipse at center, rgba(153, 0, 0, 0.08) 0%, transparent 70%)'
        }}
      />

      {/* Floating embers */}
      {EMBERS.map((ember, index) => (
        <span
          key={index}
          className="animate-ember absolute -bottom-4 rounded-full"
          style={
            {
              left: ember.left,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              backgroundColor: ember.color,
              boxShadow: `0 0 6px ${ember.color}`,
              '--ember-duration': ember.duration,
              '--ember-delay': ember.delay
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
