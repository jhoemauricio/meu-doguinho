import { defineStore } from 'pinia'

export const useDogStore = defineStore('dogStore', {
  state: () => ({
    adoptedDogs: [] as number[]
  }),

  actions: {
    adoptDog(index: number) {
      if (!this.adoptedDogs.includes(index)) {
        this.adoptedDogs.push(index)
      }
    }
  }
})
