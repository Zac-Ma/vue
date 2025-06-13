<template>
  <div class="logo-grid-container">
    <div class="logo-grid">
      <div
        v-for="(logo, index) in logos"
        :key="index"
        class="logo-item"
      >
        <img :src="logo.imageUrl" :alt="logo.altText" class="logo-image" />
        <!-- <p v-if="logo.caption" class="logo-caption">{{ logo.caption }}</p> -->
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LogoGrid",
  props: {
    logos: {
      type: Array,
      required: true, 
      
    },
    gap: {
      type: String,
      default: "20px", 
    },
  },
};
</script>

<style scoped>

.logo-grid-container {
  width: 800px;
  margin: 0 auto; 
  padding: 20px 0; 
}


.logo-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr); 
  gap: var(--gap, 20px); 
}

/* 单个 logo 项 */
.logo-item {
  background: #fff; 
  border-radius: 8px; 
  padding: 10px; 
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); 
  text-align: center; 
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.logo-item:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); 
}

/* 图片样式 */
.logo-image {
  width: 100%; 
  height: auto; 
  max-width: 120px; 
  margin-bottom: 10px; 
}


.logo-caption {
  font-size: 14px; 
  color: #333;
  margin: 0;
}
</style>
