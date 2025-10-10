import { useState, useEffect } from "react";

export default function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(url);
        const json = await res.json();

        const results = await Promise.all(
          json.results.map(async (p) => {
            const pokeRes = await fetch(p.url);
            const pokeData = await pokeRes.json();
            return {
              name: p.name,
              sprite: pokeData.sprites.front_default,
              types: pokeData.types.map((t) => t.type.name),
            };
          })
        );

        setData(results);
        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    }

    fetchData();
  }, [url]);

  return { data, loading };
}
