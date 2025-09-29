import { useEffect, useState } from "react";

function App() {
  const [pokemones, setPokemones] = useState([]);

  useEffect(() => {
    const getPokemones = async () => {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000&offset=0");
      const listapokemones = await res.json();
      const { results } = listapokemones;

      
      const newPokemones = await Promise.all(
        results.map(async (pokemon) => {
          const res = await fetch(pokemon.url);
          
          const poke = await res.json();

          return {
            name: poke.name,
            id: poke.id,
            img: poke.sprites.other.dream_world.front_default, 
            types: poke.types.map((tipo) => tipo.type.name)
          };
        })
      );


    setPokemones(newPokemones);
    };

    getPokemones();
  }, []);

  return (
    <>
      <h1>Pokemones</h1>
      {
      pokemones.map((pokemon) => (
        <div key={pokemon.id}>
          <h2>{pokemon.name}</h2>
          <img src={pokemon.img} alt={pokemon.name} width={100} />
          <p>Tipo: {pokemon.types.join(", ")}</p>
        </div>
      ))
      }
    </>
  );
}

export default App;
