import React from 'react';
import { LINES } from '../data/network';

// Painel da estação: mostra o projeto escolhido no mapa.
function Station({ project, line, previous, next, onSelect }) {
  const { color, ink, name } = LINES[line];
  return (
    <section className="station" aria-label="Projeto selecionado">
      <div className="wrap station-grid">
        <div aria-live="polite">
          <span className="line-tag" style={{ background: color, color: ink }}>Linha {name}</span>
          <h2>{project.name}</h2>
          <p>{project.text}</p>
        </div>
        <div className="station-side">
          <p className="stack">{project.stack.join(', ')}</p>
          <div className="actions">
            {project.site && (
              <a className="button light" href={project.site} target="_blank" rel="noopener noreferrer">Abrir o site</a>
            )}
            {project.code ? (
              <a className={project.site ? 'link' : 'button light'} href={project.code} target="_blank" rel="noopener noreferrer">
                Ver o código
              </a>
            ) : (
              <span className="private">Código privado</span>
            )}
          </div>
          <div className="stops">
            <button type="button" disabled={!previous} onClick={() => onSelect(previous.id)}>
              <small>Parada anterior</small>
              {previous ? previous.name : 'Início da linha'}
            </button>
            <button type="button" disabled={!next} onClick={() => onSelect(next.id)}>
              <small>Próxima parada</small>
              {next ? next.name : 'Fim da linha'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Station;
