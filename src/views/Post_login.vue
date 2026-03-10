<template>
  <div class="container vh-100 d-flex justify-content-center align-items-center" style="background-color: var(--color-bg);">
    <div class="card p-4 shadow" style="width: 400px; background-color: var(--color-card); border-radius: 15px;">
      
      <!-- Role & Branch Info -->
      <div class="mb-3 text-center">
        <p style="color: var(--color-text); margin: 0;">
          <strong>Role:</strong> {{ role || 'Not selected' }}
        </p>
        <p v-if="branch" style="color: var(--color-text); margin: 0;">
          <strong>Branch:</strong> {{ branch }}
        </p>
      </div>

      <!-- Heading -->
      <h3 class="text-center mb-4" style="color: var(--color-text);">Login</h3>

      <!-- Name Field -->
      <div class="mb-3">
        <label for="name" class="form-label" style="color: var(--color-text);">Name</label>
        <input type="text" id="name" class="form-control" v-model="name" placeholder="Enter your name">
      </div>

      <!-- Password Field -->
      <div class="mb-3">
        <label for="password" class="form-label" style="color: var(--color-text);">Password</label>
        <input type="password" id="password" class="form-control" v-model="password" placeholder="Enter your password">
      </div>

      <!-- Login Button -->
      <button
        class="btn w-100"
        :class="isLoginDisabled ? 'btn-secondary' : 'btn-primary'"
        :disabled="isLoginDisabled"
        @click="login"
      >
        Login
      </button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: '',
      password: '',
      role: '',
      branch: ''
    }
  },
  computed: {
    // Disable button if either field is empty
    isLoginDisabled() {
      return !(this.name && this.password)
    }
  },
  mounted() {
    // Get role & branch from previous page
    this.role = this.$route.query.role || ''
    this.branch = this.$route.query.branch || ''
  },
  methods: {
    login() {
      if(this.isLoginDisabled) return;
      alert(`Logging in as ${this.name} (${this.role}${this.branch ? ', ' + this.branch : ''})`);
      // Here you can call your authentication API
      this.$router.push('/products')
    }
//     login(){
//    this.$router.push('/products')
// }
  }
}

</script>

<style>
.btn-primary {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}
.btn-primary:hover {
  background-color: var(--color-button-hover);
  border-color: var(--color-button-hover);
}

.btn-secondary {
  background-color: var(--color-secondary);
  border-color: var(--color-secondary);
  color: #fff;
  opacity: 0.7;
}

/* Form focus */
.form-control:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 0.2rem rgba(46, 125, 50, 0.25);
}
</style>