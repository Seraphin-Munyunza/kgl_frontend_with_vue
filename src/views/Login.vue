<template>
  <div class="container vh-100 d-flex justify-content-center align-items-center" style="background-color: var(--color-bg);">
    <div class="card p-4 shadow" style="width: 400px; background-color: var(--color-card); border-radius: 15px;">
      <!-- Logo -->
      <div class="text-center mb-4">
        <img src="../assets/FullLogo_Transparent_NoBuffer.png" alt="Kgl_logo" class="img-fluid rounded mb-2" style="max-height: 100px;">
        <h3 style="color: var(--color-text);">Welcome to Karibu Groceries Limited</h3>
      </div>

      <!-- Role Selection -->
      <div class="mb-3">
        <label for="role" class="form-label" style="color: var(--color-text);">Role</label>
        <select
          id="role"
          class="form-select"
          v-model="role"
          @change="onRoleChange"
          style="border-color: var(--color-primary);"
        >
          <option value="" disabled>Select role</option>
          <option value="Director">Director</option>
          <option value="Manager">Manager</option>
          <option value="Sale Agent">Sale Agent</option>
        </select>
      </div>

      <!-- Branch Selection -->
      <div class="mb-3">
        <label for="branch" class="form-label" style="color: var(--color-text);">Branch</label>
        <select
          id="branch"
          class="form-select"
          v-model="branch"
          :disabled="isBranchDisabled"
          @change="onBranchChange"
          style="border-color: var(--color-primary);"
        >
          <option value="" disabled>Select branch</option>
          <option value="Manganjo">Manganjo</option>
          <option value="Matuga">Matuga</option>
        </select>
      </div>

      <!-- Next Button -->
      <button
        class="btn w-100"
        :class="{'btn-primary': !isNextDisabled, 'btn-secondary': isNextDisabled}"
        :disabled="isNextDisabled"
        @click="goNext"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      role: "",
      branch: "",
      isBranchDisabled: true,
      isNextDisabled: true,
    };
  },
  methods: {
    onRoleChange() {
      if (this.role === "Director") {
        this.isBranchDisabled = true;
        this.branch = "";
        this.isNextDisabled = false;
      } else if (this.role === "Manager" || this.role === "Sale Agent") {
        this.isBranchDisabled = false;
        this.isNextDisabled = true;
      } else {
        this.isBranchDisabled = true;
        this.isNextDisabled = true;
      }
    },
    onBranchChange() {
      this.isNextDisabled = this.branch === "";
    },
    goNext() {
    // Pass role & branch via query params
    this.$router.push({ 
      name: 'Login', 
      query: { role: this.role, branch: this.branch } 
    });
  }
  },
};
</script>

<style>
/* Button colors */
.btn-primary {
  background-color: var(--color-primary);
  border-color: var(--color-primary);
  color: #fff;
}
.btn-primary:hover {
  background-color: var(--color-button-hover);
  border-color: var(--color-button-hover);
}

/* Disabled button */
.btn-secondary {
  background-color: var(--color-secondary);
  border-color: var(--color-secondary);
  color: #fff;
  opacity: 0.7;
}

/* Form focus */
.form-select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 0.2rem rgba(46, 125, 50, 0.25);
}

/* Text color */
h3, label {
  color: var(--color-text);
}

/* Card shadow */
.card {
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
</style>