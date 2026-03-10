import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    role: '',
    branch: ''
  }),
  actions: {
    setUser(name, role, branch) {
      this.name = name
      this.role = role
      this.branch = branch
    },
    logout() {
      this.name = ''
      this.role = ''
      this.branch = ''
    }
  }
})