import { useState } from "react";
import useFetch from "../hooks/useFetch";
import PokemonCard from "./PokemonCard";

export default function Pokedex() {
  const { data: allPokemon, loading } = useFetch(
    "https://pokeapi.co/api/v2/pokemon?limit=151"
  );
  const [search, setSearch] = useState("");

  const filtered = allPokemon.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.types?.some((t) => t.includes(search.toLowerCase()))
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: "4px", marginBottom: "6px" }}
      />
      {loading ? (
        <p>Loading Pokémon...</p>
      ) : filtered.length === 0 ? (
        <p>No Pokémon found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {filtered.map((p) => (
            <PokemonCard key={p.name} pokemon={p} />
          ))}
        </div>
      )}
    </div>
  );
}
