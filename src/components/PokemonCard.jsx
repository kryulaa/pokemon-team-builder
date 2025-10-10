import { useContext } from "react";
import { TeamContext } from "../contexts/TeamContext";

export default function PokemonCard({ pokemon }) {
  const { team, addToTeam } = useContext(TeamContext);
  const isInTeam = team.find((p) => p.name === pokemon.name);
  const isTeamFull = team.length >= 6;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        border: "1px solid #ccc",
        padding: "4px",
        borderRadius: "6px",
        fontSize: "12px",
      }}
    >
      <img src={pokemon.sprite} alt={pokemon.name} width={30} height={30} />
      <span style={{ textTransform: "capitalize", fontWeight: "bold" }}>
        {pokemon.name}
      </span>
      <button onClick={() => addToTeam(pokemon)} disabled={isInTeam || isTeamFull}>
        {isInTeam ? "In Team" : "Add"}
      </button>
    </div>
  );
}
