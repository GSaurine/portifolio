import React, { useEffect, useState } from 'react';
import { HIDDEN_REPOS } from '../data/network';

// Repositórios públicos que ainda não têm estação no mapa.
function Repositories() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    const request = new AbortController();
    fetch('https://api.github.com/users/GSaurine/repos?sort=pushed&per_page=100', { signal: request.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub respondeu ${response.status}`);
        return response.json();
      })
      .then((data) => setRepos(data.filter((repo) => !repo.fork && !HIDDEN_REPOS.includes(repo.name))))
      .catch((error) => {
        if (error.name !== 'AbortError') console.error('Erro ao buscar repositórios:', error);
      });
    return () => request.abort();
  }, []);

  if (repos.length === 0) return null;

  return (
    <div className="repos">
      <h3>Outros repositórios</h3>
      <ul>
        {repos.map((repo) => (
          <li key={repo.id}>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">{repo.name}</a>
            {repo.language && <span>{repo.language}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Repositories;
