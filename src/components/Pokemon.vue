<template>
  <div class="pokemon">
    <img :src="urlImagen" alt="Pokemon" class="imagen-pokemon">
    <p class="nombre-pokemon">{{ nombreMostrado }}</p>
  </div>
</template>

<script>
export default {
  name: 'Pokemon',
  props: {
    pokemon: {
      type: Object,
      default: null,
      validator: (value) => {
        if (value === null) return true;
        return value.hasOwnProperty('imagen') && value.hasOwnProperty('nombre');
      }
    }
  },
  computed: {
    urlImagen() {
      if (this.pokemon && this.pokemon.imagen) {
        return this.pokemon.imagen;
      }
      return 'https://dummyimage.com/250x250';
    },
    nombreMostrado() {
      if (this.pokemon && this.pokemon.nombre) {
        return this.pokemon.nombre.toUpperCase();
      }
      return 'XXXXXXXXXX';
    }
  }
}
</script>

<style scoped>
.pokemon {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 10px;
}

.imagen-pokemon {
  width: 250px;
  height: 250px;
  border: 2px solid #ccc;
  border-radius: 8px;
}

.nombre-pokemon {
  margin-top: 10px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
}
</style>
