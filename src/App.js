import React, { useState } from 'react';
import '@fontsource-variable/overpass/wght.css';
import './App.css';
import NetworkMap from './components/NetworkMap';
import Station from './components/Station';
import Repositories from './components/Repositories';
import { LINES, PROJECTS } from './data/network';

const EMAIL = 'gabrielsaurineteixeira@gmail.com';
const GITHUB = 'https://github.com/GSaurine';
const LINKEDIN = 'https://www.linkedin.com/in/gabriel-saurine-37b950279/';

const TECH = [
  ['mobile', 'Flutter, Dart'],
  ['web', 'React, SvelteKit, JavaScript, TypeScript'],
  ['backend', 'Node.js, Python, C# e .NET, Laravel, MySQL, MariaDB, Docker'],
  ['desktop', 'C# com WPF, Electron'],
];

const stopsOf = (line) => PROJECTS.filter((project) => project.lines.includes(line));

function App() {
  const [{ selected, line }, setTrip] = useState({ selected: 'futstats', line: 'mobile' });
  const project = PROJECTS.find((item) => item.id === selected);
  const stops = stopsOf(line);
  const position = stops.indexOf(project);

  // Numa estação de duas linhas, continua na linha atual sempre que possível.
  const select = (id) => setTrip((trip) => {
    const { lines } = PROJECTS.find((item) => item.id === id);
    return { selected: id, line: lines.includes(trip.line) ? trip.line : lines[0] };
  });

  const chooseLine = (id) => setTrip({ selected: stopsOf(id)[0].id, line: id });

  const goTo = (id, onLine) => {
    setTrip({ selected: id, line: onLine });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('mapa').scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className="hero">
        <svg className="river" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90C260 30 420 160 700 120S1120 -30 1440 20V220H0Z" />
        </svg>
        <header className="wrap top">
          <a className="brand" href="#inicio">Gabriel Saurine</a>
          <nav aria-label="Principal">
            <a href="#paradas">Projetos</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
          </nav>
        </header>
        <main className="wrap hero-grid" id="inicio">
          <div className="intro">
            <h1>Escolha uma linha e embarque</h1>
            <p>
              Sou desenvolvedor back-end e mobile no Porto e estudo Engenharia Informática no ISLA Gaia.
              Este é o mapa do que já construí.
            </p>
            <div className="actions">
              <a className="button" href="#paradas">Ver projetos</a>
              <a className="link" href="#contato">Falar comigo</a>
            </div>
          </div>
          <div id="mapa">
            <NetworkMap selected={selected} line={line} onSelect={select} onLine={chooseLine} />
          </div>
        </main>
      </div>

      <Station
        project={project}
        line={line}
        previous={stops[position - 1]}
        next={stops[position + 1]}
        onSelect={select}
      />

      <section className="wrap section" id="paradas">
        <h2>Paradas de cada linha</h2>
        <div className="lines">
          {Object.entries(LINES).map(([id, { name, color, ink }]) => (
            <div key={id} style={{ '--line': color }}>
              <h3 style={{ background: color, color: ink }}>{name}</h3>
              <ol>
                {stopsOf(id).map((stop) => (
                  <li key={stop.id}>
                    <button type="button" onClick={() => goTo(stop.id, id)}>{stop.name}</button>
                    <span>{stop.stack.slice(0, 3).join(', ')}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <Repositories />
      </section>

      <section className="about" id="sobre">
        <div className="wrap about-grid">
          <img src={`${process.env.PUBLIC_URL}/gabriel.jpg`} alt="Gabriel Saurine sorrindo, com o mar ao fundo" width="460" height="460" loading="lazy" />
          <div>
            <h2>Quem conduz</h2>
            <p>
              Sou o Gabriel. Trabalho principalmente com back-end e mobile, e também tenho experiência com
              machine learning. Gosto de soluções práticas, APIs limpas e aplicações que resolvem um problema real.
            </p>
            <dl>
              {TECH.map(([id, items]) => (
                <div key={id}>
                  <dt style={{ background: LINES[id].color, color: LINES[id].ink }}>{LINES[id].name}</dt>
                  <dd>{items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <footer className="contact" id="contato">
        <div className="wrap">
          <h2>Próxima parada: o seu projeto</h2>
          <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="contact-row">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span>© {new Date().getFullYear()} Gabriel Saurine</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
