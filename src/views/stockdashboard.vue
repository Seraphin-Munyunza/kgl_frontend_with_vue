<template>
<div class="d-flex" :class="darkMode ? 'bg-dark text-light' : 'bg-light text-dark'">

  <!-- SIDEBAR -->
  <div v-if="role !== 'Director'" class="sidebar p-3 border-end">

    <h5 class="mb-4">Dashboard</h5>

    <ul class="nav flex-column">

      <li class="nav-item mb-2">
        <router-link class="nav-link" to="/sales">Add Sales</router-link>
      </li>

      <li class="nav-item mb-2">
        <router-link class="nav-link" to="/creditsales">Add Credit Sale</router-link>
      </li>

      <!-- Only Manager can see -->
      <li class="nav-item mb-2" v-if="role === 'Manager'">
        <router-link class="nav-link" to="/procurements">Add Procurement</router-link>
      </li>

    </ul>

  </div>

  <!-- MAIN AREA -->
  <div class="flex-grow-1">

    <!-- NAVBAR -->
    <nav class="navbar px-4 border-bottom">

      <div class="container-fluid">

        <span class="navbar-text">
          {{ name }} | {{ role }}
        </span>

        <button
          class="btn btn-outline-success"
          @click="toggleMode"
        >
          {{ darkMode ? 'Light Mode' : 'Dark Mode' }}
        </button>

      </div>

    </nav>

    <!-- HERO SECTION -->
    <div class="p-4 text-center border-bottom">

      <img
        src="../assets/FullLogo_Transparent_NoBuffer.png"
        class="img-fluid mb-3"
        style="max-height:120px"
      />

      <h3>Karibu Grocery Store</h3>
      <p>{{ branch }} Branch</p>

    </div>

    <!-- PRODUCT TABLE -->
    <div class="container mt-4">

      <h4 class="mb-3">Product Dashboard</h4>

      <table class="table table-striped table-bordered">

        <thead class="table-success">

          <tr>
            <th>Product Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Buying Price</th>
            <th>Selling Price</th>
            <th>Supplier</th>
          </tr>

        </thead>

        <tbody>

          <tr v-for="product in products" :key="product.id">

            <td>{{ product.productName }}</td>
            <td>{{ product.category }}</td>
            <td>{{ product.quantity }}</td>
            <td>{{ product.buyingPrice }}</td>
            <td>{{ product.sellingPrice }}</td>
            <td>{{ product.supplier }}</td>

          </tr>

        </tbody>

      </table>

    </div>

  </div>

</div>
</template>

<script>
import { useProductStore } from '../stores/productStore'
import { useUserStore } from '../stores/userStore'
import { onMounted } from 'vue'

export default {
  data() {
    return {
      darkMode: false
    }
  },
  setup() {
    const productStore = useProductStore()
    const userStore = useUserStore()

    // Fetch products
    onMounted(() => {
      productStore.fetchProducts()
    })

    return {
      products: productStore.products,
      loading: productStore.loading,
      error: productStore.error,
      // Pull user info from store
      name: userStore.name,
      role: userStore.role,
      branch: userStore.branch
    }
  },
  methods: {
    toggleMode() {
      this.darkMode = !this.darkMode
    }
  }
}
</script>

<style>

.sidebar{
width:220px;
min-height:100vh;
background:#ffffff;
}

.sidebar .nav-link{
color:#2C2C2C;
font-weight:500;
}

.sidebar .nav-link:hover{
color:#2E7D32;
}

</style>