import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { LINES, MAPS, PROJECTS } from '../data/network';

// O trem segue o relógio, mesmo se o navegador perder quadros.
gsap.ticker.lagSmoothing(0);

const NARROW = '(max-width: 640px)';
const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW).matches);
  useEffect(() => {
    const query = window.matchMedia(NARROW);
    const update = () => setNarrow(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return narrow;
}

// Distância, ao longo do traçado, do ponto mais próximo da estação.
function distanceTo(path, [x, y]) {
  const total = path.getTotalLength();
  let best = 0;
  let nearest = Infinity;
  for (let at = 0; at <= total; at += 2) {
    const p = path.getPointAtLength(at);
    const gap = Math.hypot(p.x - x, p.y - y);
    if (gap < nearest) {
      nearest = gap;
      best = at;
    }
  }
  return best;
}

function placeTrain(train, path, at) {
  const total = path.getTotalLength();
  const p = path.getPointAtLength(at);
  const a = path.getPointAtLength(Math.max(0, at - 1));
  const b = path.getPointAtLength(Math.min(total, at + 1));
  const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  train.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${angle})`);
}

function NetworkMap({ selected, line, onSelect, onLine }) {
  const narrow = useNarrow();
  const map = narrow ? MAPS.narrow : MAPS.wide;
  const paths = useRef({});
  const train = useRef(null);
  const ride = useRef({ line: null, at: 0 });

  // Trocar de mapa muda os traçados: o trem recomeça do início da linha.
  useEffect(() => {
    ride.current = { line: null, at: 0 };
  }, [map]);

  useEffect(() => {
    const path = paths.current[line];
    const state = ride.current;
    const target = distanceTo(path, map.stations[selected]);
    const move = () => placeTrain(train.current, path, state.at);

    if (state.line !== line) {
      state.line = line;
      state.at = map.radius * 4.6; // logo depois do rótulo da linha
    }
    if (prefersStill()) {
      state.at = target;
      move();
      return undefined;
    }
    move();
    const tween = gsap.to(state, { at: target, duration: 1.1, ease: 'power2.inOut', onUpdate: move });
    return () => tween.kill();
  }, [selected, line, map]);

  const { stroke, radius, font, labelHeight } = map;

  return (
    <svg className="map" viewBox={map.box.join(' ')} role="group" aria-label="Mapa dos projetos">
      {Object.entries(map.lines).map(([id, { d }]) => (
        <path
          key={id}
          ref={(node) => { paths.current[id] = node; }}
          d={d}
          fill="none"
          stroke={LINES[id].color}
          strokeWidth={stroke}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}

      {Object.entries(map.lines).map(([id, { label: [x, y, w] }]) => (
        <g
          key={id}
          className="map-line"
          role="button"
          tabIndex={0}
          aria-label={`Linha ${LINES[id].name}`}
          aria-pressed={line === id}
          onClick={() => onLine(id)}
          onKeyDown={(e) => activate(e, () => onLine(id))}
        >
          <rect x={x} y={y - 7} width={w} height={labelHeight + 14} fill="transparent" />
          <rect className="map-focus" x={x} y={y} width={w} height={labelHeight} fill={LINES[id].color} />
          <text x={x + w / 2} y={y + labelHeight / 2 + font * 0.3} textAnchor="middle" fontSize={font * 0.88} fill={LINES[id].ink}>
            {LINES[id].name}
          </text>
        </g>
      ))}

      {PROJECTS.map((project) => {
        const [x, y, dx, dy, anchor] = map.stations[project.id];
        const active = project.id === selected;
        const extra = project.lines.length > 1 ? radius * 0.45 : 0;
        return (
          <g
            key={project.id}
            className="map-station"
            role="button"
            tabIndex={0}
            aria-label={`${project.name}, linha ${project.lines.map((l) => LINES[l].name).join(' e ')}`}
            aria-pressed={active}
            onClick={() => onSelect(project.id)}
            onKeyDown={(e) => activate(e, () => onSelect(project.id))}
          >
            <circle cx={x} cy={y} r={radius * 2.2} fill="transparent" />
            <rect
              className="map-focus"
              x={x - radius - extra}
              y={y - radius}
              width={(radius + extra) * 2}
              height={radius * 2}
              rx={radius}
              fill="#ffffff"
              stroke="#111d2b"
              strokeWidth={radius * 0.42}
            />
            <text x={x + dx} y={y + dy} textAnchor={anchor} fontSize={font} className={active ? 'is-active' : undefined}>
              {project.name}
            </text>
          </g>
        );
      })}

      <g ref={train} className="map-train" aria-hidden="true">
        <rect x={-radius * 1.7} y={-radius * 0.78} width={radius * 3.4} height={radius * 1.56} rx={radius * 0.5} fill="#111d2b" />
        {[-1.15, -0.3, 0.55].map((at) => (
          <rect key={at} x={radius * at} y={-radius * 0.34} width={radius * 0.6} height={radius * 0.68} rx={radius * 0.12} fill="#ffe08a" />
        ))}
      </g>
    </svg>
  );
}

function activate(event, action) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    action();
  }
}

export default NetworkMap;
