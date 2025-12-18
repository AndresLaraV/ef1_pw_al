import axios from 'axios';

 async function consumirPokemonAPI(idPokemon) {
  const url = `https://pokeapi.co/api/v2/pokemon/${idPokemon}`;
  console.log(`Consumiendo API: ${url}`);
  
  const response = await axios.get(url).then(r => r.data);
  console.log('Respuesta API:', response);
  
  return {
    id: response.id,
    nombre: response.name,
    imagen: response.sprites.other['official-artwork'].front_default
  };
}

export async function obtenerPokemonFacade(idPokemon) {
    console.log(`Pokémon con ID: ${idPokemon}`);
    const pokemon = await consumirPokemonAPI(idPokemon);
    console.log('Respuesta final:', pokemon);
    return pokemon;
}


export async function obtenerPokemonAleatorioFacade() {
  const pokemonIds = [1, 5, 25, 50, 100]; 
  const idAleatorio = pokemonIds[Math.floor(Math.random() * pokemonIds.length)];
  console.log(`Seleccionando Pokémon: ${idAleatorio}`);
  return await obtenerPokemonFacade(idAleatorio);
}
