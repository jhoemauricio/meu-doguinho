// composables/useDog.ts
import { dogService } from '~/services/dog.service'

export const useDog = () => {
  // 🔹 Banner (1 dog)
  const dogImage = ref<string | null>(null)

  // 🔹 Lista
  const dogs = ref<string[]>([])

  // 🔹 Estados globais
  const loading = ref(false)
  const error = ref<string | null>(null)

  // 🐶 Buscar 1 dog (banner)
  const fetchDog = async () => {
    loading.value = true
    error.value = null

    try {
      const res = await dogService.getRandomDog()
      dogImage.value = res.message
    } catch (e) {
      error.value = 'Erro ao buscar o doguinho 😢'
    } finally {
      loading.value = false
    }
  }

  // 🐕🐕🐕 Buscar vários dogs
  const fetchDogs = async (qty = 12) => {
    loading.value = true
    error.value = null

    try {
      const res = await dogService.getRandomDogs(qty)
      dogs.value = res.message
    } catch (e) {
      error.value = 'Erro ao buscar os cãezinhos 😢'
    } finally {
      loading.value = false
    }
  }

  return {
    // banner
    dogImage,
    fetchDog,

    // listagem
    dogs,
    fetchDogs,

    // estados
    loading,
    error
  }
}
