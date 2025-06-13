<template>
  <div class="carousel-container">
    <el-carousel :interval="interval" type="card" height="300px" :autoplay="true">
      <el-carousel-item v-for="(image, index) in images" :key="index">
        <img :src="image.src" :alt="image.alt" class="carousel-image" />
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script>
export default {
  name: "CardCarousel",
  props: {
    images: {
      type: Array,
      required: true, 
    },
    interval: {
      type: Number,
      default: 3000, 
    },
  },
};
</script>

<style scoped>

.carousel-container {
  width: 100%; 
  max-width: 800px; 
  margin: 0 auto; 
}


.carousel-image {
  width: 100%; 
  height: 100%; 
  object-fit: cover;
  border-radius: 8px; 
}
</style>
