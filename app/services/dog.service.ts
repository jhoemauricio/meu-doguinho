// services/dogService.ts
export const dogService = {
  async getRandomDog() {
    return await $fetch<{ message: string; status: string }>(
      'https://dog.ceo/api/breeds/image/random'
    )
  },

  async getRandomDogs(qty = 12) {
    return await $fetch<{ message: string[]; status: string }>(
      `https://dog.ceo/api/breeds/image/random/${qty}`
    )
  }
}
