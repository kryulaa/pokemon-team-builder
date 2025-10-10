import { useContext } from "react";
import { TeamContext } from "../contexts/TeamContext";

export default function TeamView() {
  const { team, removeFromTeam } = useContext(TeamContext);

  return (
    <div className="team-slots">
      {Array.from({ length: 6 }).map((_, i) => {
        const poke = team[i];
        return (
          <div key={i} className="team-slot">
            {poke ? (
              <>
                <img src={poke.sprite} alt={poke.name} width={50} height={50} />
                <span>{poke.name}</span>
                <button onClick={() => removeFromTeam(poke.name)}>X</button>
              </>
            ) : (
              <span>Empty</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
