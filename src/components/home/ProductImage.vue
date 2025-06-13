<template>
  <div class="product-image">
    <el-carousel
      height="200px"
      :interval="3000"
      arrow="always"
      indicator-position="outside"
    >
      <el-carousel-item v-for="(image, index) in images" :key="index">
        <img :src="image" alt="Product Image" class="carousel-image" />
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script>
export default {
  name: "ProductImage",
  props: {
    images: {
      type: Array,
      required: true, // 接收图片数组
    },
  },
};
</script>

<style scoped>
.product-image {
  width: 300px;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 5px;
}
</style>
