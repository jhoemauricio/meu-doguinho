<script setup lang="ts">
const { dogImage, loading, error, fetchDog } = useDog()

onMounted(() => {
  fetchDog()
})

</script>

<template>
  
<div class="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
  <h1 class="text-3xl font-bold text-[#799C27] text-center">
    🐶 Um cãozinho pode não falar, mas diz tudo com o olhar
  </h1>

  <div v-if="loading">Carregando dog... 🐶</div>
  <div v-if="error" class="text-red-500">{{ error }}</div>

  <img
    v-if="dogImage"
    :src="dogImage"
    alt="Dog"
    class="w-80 md:w-96 rounded-xl shadow-lg"
  />
</div>


</template>

<style lang="scss" scoped>

</style>