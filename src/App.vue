<template>
  <PokemonView />
</template>

<script>
import PokemonView from '@/views/PokemonView.vue'

export default {
  name: 'App',
  components: {
    PokemonView
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

body {
  margin: 0;
  padding: 0;
}
</style>
