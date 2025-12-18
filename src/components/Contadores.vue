<template>
  <div class="contadores">
    <div class="contador">
      <label>Puntaje:</label>
      <span class="valor">{{ puntaje }}</span>
    </div>
    <div class="contador">
      <label>Intentos:</label>
      <span class="valor">{{ intentos }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Contadores',
  props: {
    puntaje: {
      type: Number,
      default: 0,
      validator: (value) => value >= 0
    },
    intentos: {
      type: Number,
      default: 0,
      validator: (value) => value >= 0
    }
  }
}
</script>

<style scoped>
.contadores {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin: 20px 0;
}

.contador {
  display: flex;
  align-items: center;
  gap: 10px;
}

.contador label {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.contador .valor {
  font-size: 24px;
  font-weight: bold;
  color: #2c3e50;
  min-width: 30px;
  text-align: center;
}
</style>
