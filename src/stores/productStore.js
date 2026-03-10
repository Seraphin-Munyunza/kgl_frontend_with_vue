import { defineStore } from 'pinia'
import axios from 'axios'

export const useProductStore = defineStore('products', {

state: () => ({
  products: [],
  loading: false,
  error: null
}),

actions: {

  // Fetch products from backend
  async fetchProducts() {
    this.loading = true
    try {
      const response = await axios.get('http://localhost:5000/api/products') // your backend endpoint
      this.products = response.data
      this.error = null
    } catch (err) {
      this.error = err
      console.error('Error fetching products:', err)
    } finally {
      this.loading = false
    }
  },

  // Add stock (from procurement)
  async addStock(productName, quantity) {
    try {
      await axios.post('/api/procurement', { productName, quantity })
      const product = this.products.find(p => p.name === productName)
      if (product) product.stock += Number(quantity)
    } catch (err) {
      console.error('Error adding stock:', err)
    }
  },

  // Reduce stock (sales / credit sales)
  async reduceStock(productName, quantity) {
    try {
      await axios.post("http://localhost:5000/api/sales", { productName, quantity })
      const product = this.products.find(p => p.name === productName)
      if (product) product.stock -= Number(quantity)
    } catch (err) {
      console.error('Error reducing stock:', err)
    }
  }

}
})