<template>
  <div class="image-container">
    <div class="background-image" :style="{ backgroundImage: 'url(' + imageUrl + ')' }">
      <div class="content">
        <p class="description">{{ description }}</p>
        <button class="detail-btn" @click="goToDetail">了解详情</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ImageCard',
  props: {
    imageUrl: {
      type: String,
      required: true  
    },
    description: {
      type: String,
      required: true  
    }
  },
  methods:{
    goToDetail() {
      this.$router.push("/getProduct") 
    }
  }
};
</script>

<style scoped>
.image-container {
  width: 100%;
  height: 500px;
}

.background-image {
  background-size: cover;
  background-position: center;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  color: white; 
}

.content {
  background-color: rgba(0, 0, 0, 0.5); 
  padding: 10px;
  display: flex;  
  justify-content: space-between;  
  align-items: center;  
  max-width: 800px;
  border-radius: 8px;
  width: 100%;  
  margin-top: 400px;
}

.description {
  font-size: 14px;
  margin-right: 20px; 
  flex-grow: 1; 
}

.detail-btn {
  background-color: #007bff;
  color: white;
  padding: 8px 16px;
  font-size: 14px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  white-space: nowrap;
}

.detail-btn:hover {
  background-color: #0056b3;
}
</style>
