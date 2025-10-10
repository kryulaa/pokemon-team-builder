import { createContext, useState, useEffect } from "react";

export const TeamContext = createContext();

export function TeamProvider({ children }) {
  const [team, setTeam] = useState(() => {
    return JSON.parse(localStorage.getItem("team")) || [];
  });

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

  return (
    <TeamContext.Provider value={{ team, addToTeam, removeFromTeam }}>
      {children}
    </TeamContext.Provider>
  );
}
