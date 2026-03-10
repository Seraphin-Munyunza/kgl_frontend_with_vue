<script setup>
defineProps(["information"])
</script>

<template>
    <div class="skill-card">
          <div class="card-image">
            <img src="./statics/images.jpg" alt="HTML Skill" />
          </div>
          <div class="card-content">
            <h3 >{{ information.name }}</h3>
            <p>
              {{ information.ease }}
            </p>
          </div>
        </div>

</template>

<style scoped>
 * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Segoe UI", Tahoma, sans-serif;
}

:root {
  --bg-colorB:#dde3df;
  --bg-color: whitesmoke;
  --bg-color-2: rgb(218, 215, 215);
  --text-color: #333;
  --text-color-2: #111;
  --text-color-3: #222;
  --link-color: #3a7afe;
  --link-color2: #255eea;
}

.skill-card {
    margin: 30px;
  width: 300px;
  background-color: var(--bg-color-2);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  transition: 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-8px);
}

.card-image {
  
  width: 100%;
  height: 200px;
  overflow: hidden;
  background-color: #eef1f5;
  display: flex;
  align-items: center;
  justify-content: center;
 
  ;
}

.card-image img {
   max-width: 100%;
  height: 100%; 
  /* object-fit: contain; */
  object-fit:cover;
  display: block;
}

.card-content {
  
  padding: 20px;
  text-align: center;
}

.card-content h3 {
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: var(--text-color-2);
}

.card-content p {
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--text-color);
}

</style>