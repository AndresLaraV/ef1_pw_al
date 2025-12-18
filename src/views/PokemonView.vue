<template>
  <div class="pokemon-view">
    <h1>Juego Casino</h1>
    <div v-if="!juegoTerminado">
      <Contadores :puntaje="puntaje" :intentos="intentos" />
      <div class="contenedor-pokemones">
        <Pokemon :pokemon="pokemones[0]" />
        <Pokemon :pokemon="pokemones[1]" />
        <Pokemon :pokemon="pokemones[2]" />
      </div>
      <div class="contenedor-boton">
        <button @click="jugar()" class="boton-jugar">JUGAR</button>
      </div>
    </div>
  
    <div v-if="juegoTerminado" class="mensaje-final">
      <p :class="claseMensaje">{{ mensajeFinal }}</p>
      <button @click="nuevoJuego()" class="boton-nuevo">Nuevo Juego</button>
    </div>
  </div>
</template>

<script>
import Contadores from '../components/Contadores.vue';
import Pokemon from '../components/Pokemon.vue';
import { obtenerPokemonAleatorioFacade } from '../clients/pokemonAPI.js';

export default {
  name: 'PokemonView',
  components: {
    Contadores,
    Pokemon
  },
  data() {
    return {
      puntaje: 0,
      intentos: 0,
      pokemones: [null, null, null],
      juegoTerminado: false,
      mensajeFinal: null,
      esGanador: false
    };
  },
  computed: {
    claseMensaje() {
      return this.esGanador ? 'mensaje-ganador' : 'mensaje-perdedor';
    }
  },
  methods: {
    async jugar() {
      console.log('Se está jugando...');
      
      // Verificar si ya se alcanzaron los 5 intentos
      if (this.intentos >= 5) {
        console.log('Máximo de intentos alcanzado');
        return;
      }
      
      // Obtener 3 Pokémon aleatorios
      console.log('Obteniendo 3 Pokémon aleatorios...');
      const pokemon1 = await obtenerPokemonAleatorioFacade();
      const pokemon2 = await obtenerPokemonAleatorioFacade();
      const pokemon3 = await obtenerPokemonAleatorioFacade();
      
      this.pokemones = [pokemon1, pokemon2, pokemon3];
      console.log('Pokémon obtenidos:', this.pokemones);
      
      // Incrementar intentos
      this.intentos++;
      console.log(`Intento número: ${this.intentos}`);
      
      // Calcular puntaje
      const puntosGanados = this.calcularPuntaje();
      this.puntaje += puntosGanados;
      console.log(`Puntos ganados: ${puntosGanados}, Puntaje total: ${this.puntaje}`);
      
      // Verificar condiciones de fin de juego
      this.verificarFinDeJuego();
    },
    
    calcularPuntaje() {
      const ids = this.pokemones.map(p => p.id);
      console.log('IDs de Pokémon:', ids);
      
      // Contar cuántos Pokémon son iguales
      const id1 = ids[0];
      const id2 = ids[1];
      const id3 = ids[2];
      
      // 3 imágenes iguales: 5 puntos
      if (id1 === id2 && id2 === id3) {
        console.log('¡3 Pokémon iguales! +5 puntos');
        return 5;
      }
      
      // 2 imágenes iguales: 2 puntos
      if (id1 === id2 || id1 === id3 || id2 === id3) {
        console.log('2 Pokémon iguales. +2 puntos');
        return 2;
      }
      
      // 0 imágenes iguales: 0 puntos
      console.log('No hay Pokémon iguales. +0 puntos');
      return 0;
    },
    
    verificarFinDeJuego() {
      // Verificar si ganó (10 o más puntos)
      if (this.puntaje >= 10) {
        console.log('¡El jugador ha ganado!');
        this.esGanador = true;
        this.mensajeFinal = `Puntaje :  ${this.puntaje}.  Felicitaciones has ganado un premio de $10.000,00`;
        this.juegoTerminado = true;
        return;
      }
      
      // Verificar si se agotaron los intentos
      if (this.intentos >= 5) {
        this.esGanador = false;
        this.mensajeFinal = 'Has utilizado tus 5 intentos. El juego ha terminado, intentalo nuevamente';
        this.juegoTerminado = true;
        return;
      }
    },
    
    nuevoJuego() {
      this.puntaje = 0;
      this.intentos = 0;
      this.pokemones = [null, null, null];
      this.juegoTerminado = false;
      this.mensajeFinal = null;
      this.esGanador = false;
      console.log('Juego reiniciado');
    }
  }
}
</script>

<style scoped>
.pokemon-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  min-height: 100vh;
}

h1 {
  color: #2c3e50;
  margin-bottom: 30px;
}

.contenedor-pokemones {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin: 30px 0;
}

.contenedor-boton {
  display: flex;
  justify-content: center;
  margin: 20px 0;
}

.boton-jugar,
.boton-nuevo {
  background-color: #e9eeec;
  color: black;
  border: none;
  padding: 15px 40px;
  font-size: 20px;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
}

.boton-jugar:hover,
.boton-nuevo:hover {
  background-color: #369970;
}

.mensaje-final {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  margin-top: 50px;
}

.mensaje-final p {
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  max-width: 600px;
  line-height: 1.5;
}

.mensaje-ganador {
  color: blue;
}

.mensaje-perdedor {
  color: red;
}
</style>
