<script setup lang="ts">
const { dogs, loading, error, fetchDogs } = useDog()
const dogStore = useDogStore()
onMounted(() => {
  fetchDogs(16)
})
</script>


<template>
  <div class="bg-[#DDE4CB] px-6 py-10">

    <h1 class="text-3xl font-bold text-[#799C27] text-center mb-10">
      🐶 Cãezinhos esperando adoção
    </h1>

    <div v-if="loading" class="text-center">
      Carregando cãezinhos... 🐶
    </div>

    <div v-if="error" class="text-center text-red-500">
      {{ error }}
    </div>

    <div
      v-if="dogs.length"
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
             gap-6 max-w-screen-xl mx-auto"
    >
      <div
        v-for="(dog, index) in dogs"
        :key="index"
        class="bg-white rounded-xl shadow-md overflow-hidden transition"
      >
        <!-- IMAGEM -->
        <img
          :src="dog"
          alt="Dog"
          class="w-full h-56 object-cover transition duration-300"
          :class="dogStore.adoptedDogs.includes(index)
            ? 'grayscale opacity-60'
            : 'hover:scale-105'"
        />

        <!-- TEXTO + BOTÃO -->
        <div class="p-4 text-center">
          <p class="font-medium text-[#4B5E1F]">
            Cãozinho {{ index + 1 }}
          </p>

          <button
            class="mt-3 px-4 py-2 rounded-lg text-sm transition"
            :class="dogStore.adoptedDogs.includes(index)
              ? 'bg-gray-400 text-white cursor-not-allowed'
              : 'bg-[#799C27] text-white hover:bg-[#6b8a22]'"
            :disabled="dogStore.adoptedDogs.includes(index)"
            @click="dogStore.adoptDog(index)"
          >
            {{ dogStore.adoptedDogs.includes(index)
              ? 'Adotado 💚'
              : 'Adotar 🐾' }}
          </button>
        </div>
      </div>
    </div>

  </div>
</template>
