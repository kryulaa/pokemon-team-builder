import React, { useEffect, useState } from "react";
import screenImg from "./assets/screen.png";
import "./App.css";

export default function App() {
  const [allPokemon, setAllPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [team, setTeam] = useState(JSON.parse(localStorage.getItem("team")) || []);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(0);
  const pageSize = 12; // 4x3 grid

  // Fetch Pokémon list and sprites
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
        const data = await res.json();
        const pokemonWithDetails = await Promise.all(
          data.results.map(async (p) => {
            const pokeRes = await fetch(p.url);
            const pokeData = await pokeRes.json();
            return {
              name: p.name,
              sprite: pokeData.sprites.front_default, // PokeAPI sprite
              types: pokeData.types.map(t => t.type.name),
            };
          })
        );
        setAllPokemon(pokemonWithDetails);
      } catch (err) {
        console.error(err);
      }
    }
    fetchData();
  }, []);

  // Persist team in localStorage
  useEffect(() => {
    localStorage.setItem("team", JSON.stringify(team));
  }, [team]);

  // Add Pokémon to team
  const addToTeam = () => {
    if (!selected) return;
    if (team.find(p => p.name === selected.name)) return;
    if (team.length >= 6) return;
    setTeam([...team, selected]);
  };

  // Remove Pokémon from team
  const removeFromTeam = (name) => {
    setTeam(team.filter(p => p.name !== name));
  };

  // Filter Pokémon
  const filtered = allPokemon.filter(p => {
    const matchesName = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter ? p.types.includes(typeFilter.toLowerCase()) : true;
    return matchesName && matchesType;
  });

  // Pagination
  const maxPage = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div className="app">
      <img src={screenImg} className="pokedex-bg" />

      {/* Pokédex Panel */}
      <div className="pokedex-screen">
        <div className="top-controls">
          {/* Search + Filter */}
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              <option value="">All</option>
              {[
                "normal","fire","water","electric","grass","ice","fighting",
                "poison","ground","flying","psychic","bug","rock","ghost",
                "dragon","dark","steel","fairy"
              ].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button onClick={() => setPage(p => Math.max(0, p - 1))}>◀</button>
            <span>{maxPage === 0 ? "0/0" : `${page + 1}/${maxPage}`}</span>
            <button onClick={() => setPage(p => Math.min(maxPage - 1, p + 1))}>▶</button>
          </div>
        </div>

        {/* Pokémon Grid */}
        <div className="pokemon-grid">
          {paginated.map((p, i) => (
            <div
              key={i}
              className="pokemon-card"
              onClick={() => setSelected(p)}
            >
              <img src={p.sprite} alt={p.name} className="sprite" />
            </div>
          ))}
        </div>
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="detail-panel">
          <img
            src={`https://projectpokemon.org/images/normal-sprite/${selected.name}.gif`}
            alt={selected.name}
            className="detail-sprite"
          />
          <div className="type-badges">
            {selected.types.map((t, i) => (
              <div key={i} className={`type-badge type-${t}`}>
                {t}
              </div>
            ))}
          </div>
          <span>{selected.name}</span>
        </div>
      )}

      {/* Add to Team Button */}
      {selected && (
        <button
          className="add-team-btn"
          onClick={addToTeam}
          disabled={team.length >= 6 || team.find(p => p.name === selected.name)}
          style={{
            backgroundColor:
              team.length >= 6 || team.find(p => p.name === selected.name)
                ? '#555'
                : '#0000ff',
            cursor:
              team.length >= 6 || team.find(p => p.name === selected.name)
                ? 'not-allowed'
                : 'pointer'
          }}
        >
          {team.find(p => p.name === selected.name)
            ? 'Already Added'
            : team.length >= 6
            ? 'Team Full'
            : 'Add to Team'}
        </button>
      )}

      {/* Team Panel */}
      <div className="team-panel">
        <div className="team-slots">
          {Array.from({ length: 6 }).map((_, i) => {
            const poke = team[i];
            return (
              <div
                key={i}
                className={`team-slot ${poke ? "filled" : ""}`}
              >
                {poke ? (
                  <img src={poke.sprite} alt={poke.name} onClick={() => removeFromTeam(poke.name)} />
                ) : <span></span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
