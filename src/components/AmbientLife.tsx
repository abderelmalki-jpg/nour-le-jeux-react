import React from 'react';
import './AmbientLife.css';
import { hasAnyLife, hasOutdoorLife } from '../utils/ambience';

const LEAVES = [
  { left: '12%', duration: '19s', delay: '-3s', swayDuration: '2.6s' },
  { left: '38%', duration: '24s', delay: '-11s', swayDuration: '3.1s' },
  { left: '57%', duration: '17s', delay: '-7s', swayDuration: '2.3s' },
  { left: '74%', duration: '22s', delay: '-16s', swayDuration: '2.9s' },
  { left: '88%', duration: '20s', delay: '-9s', swayDuration: '3.4s' }
];

const MOTES = [
  { left: '8%', top: '30%', duration: '7s', delay: '-1s' },
  { left: '19%', top: '58%', duration: '9s', delay: '-4s' },
  { left: '31%', top: '22%', duration: '8s', delay: '-2s' },
  { left: '44%', top: '66%', duration: '10s', delay: '-6s' },
  { left: '53%', top: '35%', duration: '7.5s', delay: '-3s' },
  { left: '64%', top: '18%', duration: '9.5s', delay: '-5s' },
  { left: '72%', top: '52%', duration: '8.5s', delay: '-7s' },
  { left: '81%', top: '40%', duration: '11s', delay: '-2.5s' },
  { left: '90%', top: '70%', duration: '7s', delay: '-4.5s' },
  { left: '26%', top: '78%', duration: '12s', delay: '-8s' }
];

export const AmbientLife: React.FC<{ theme?: string }> = ({ theme }) => {
  if (!hasAnyLife(theme)) return null;
  const outdoor = hasOutdoorLife(theme);

  return (
    <div className="amb-layer" aria-hidden="true">
      {outdoor && (
        <>
          <div className="amb-cloud amb-cloud-1" />
          <div className="amb-cloud amb-cloud-2" />
          <div className="amb-cloud amb-cloud-3" />
          <div className="amb-bird amb-bird-1" />
          <div className="amb-bird amb-bird-2" />
          {LEAVES.map((leaf, i) => (
            <div
              key={`leaf-${i}`}
              className="amb-leaf"
              style={{ left: leaf.left, animationDuration: leaf.duration, animationDelay: leaf.delay }}
            >
              <div className="amb-leaf-inner" style={{ animationDuration: leaf.swayDuration }} />
            </div>
          ))}
        </>
      )}
      {MOTES.map((mote, i) => (
        <span
          key={`mote-${i}`}
          className="amb-mote"
          style={{ left: mote.left, top: mote.top, animationDuration: mote.duration, animationDelay: mote.delay }}
        />
      ))}
    </div>
  );
};
