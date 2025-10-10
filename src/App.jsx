import React, { useEffect, useState } from "react";
import screenImg from "./assets/screen.png";
import "./App.css";

// Type colors
const TYPE_COLORS = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export default function App() {
  const [allPokemon, setAllPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [team, setTeam] = useState(
    JSON.parse(localStorage.getItem("team")) || []
  );

  // Fetch Pokémon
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
              sprite: pokeData.sprites.front_default,
              types: pokeData.types.map((t) => t.type.name),
            };
          })
        );

        setAllPokemon(pokemonWithDetails);
      } catch (err) {
        console.error("Error fetching Pokémon:", err);
      }
    }

    fetchData();
  }, []);

  // Persist team
  useEffect(() => {
    localStorage.setItem("team", JSON.stringify(team));
  }, [team]);

  const addToTeam = (pokemon) => {
    if (team.length < 6 && !team.find((p) => p.name === pokemon.name)) {
      setTeam([...team, pokemon]);
    }
  };

  const removeFromTeam = (name) => {
    setTeam(team.filter((p) => p.name !== name));
  };

  // Filtering
  const filtered = allPokemon.filter((p) => {
    const matchesName = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter
      ? p.types.includes(typeFilter.toLowerCase())
      : true;
    return matchesName && matchesType;
  });

  return (
    <div className="app">
      {/* Background stretched full screen */}
      <img src={screenImg} className="pokedex-bg" alt="Pokedex Screen" />

      {/* --- Pokédex Panel --- */}
      <div className="pokedex-screen">
        {/* Search + Type Filter */}
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="search"
          />
          <select
            id="type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="">All</option>
            {Object.keys(TYPE_COLORS).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Pokémon List */}
        <div className="pokemon-list">
          {allPokemon.length === 0 ? (
            <p style={{ fontSize: "8px" }}>Loading Pokémon...</p>
          ) : filtered.length === 0 ? (
            <p style={{ fontSize: "8px" }}>No Pokémon found</p>
          ) : (
            filtered.map((p, i) => (
              <div
                key={i}
                className="poke-row"
                onClick={() => addToTeam(p)}
              >
                <div className="poke-info">
                  <img src={p.sprite} alt={p.name} />
                  <span>{p.name}</span>
                </div>
                <span
                  className="type-badge"
                  style={{ background: TYPE_COLORS[p.types[0]] }}
                >
                  {p.types[0]}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* --- Team Panel --- */}
      <div className="team-panel">
  <div className="team-slots">
    {Array.from({ length: 6 }).map((_, i) => {
      const poke = team[i];
      return (
        <div key={i} className={`team-slot ${poke ? "filled" : ""}`}>
          {poke ? (
            <img
              src={poke.sprite}
              alt={poke.name}
              onClick={() => removeFromTeam(poke.name)} // ✅ click image removes
              style={{ cursor: "pointer" }}
            />
          ) : (
            <span>Empty</span>
          )}
        </div>
      );
    })}
  </div>
</div>

    </div>
  );
}
