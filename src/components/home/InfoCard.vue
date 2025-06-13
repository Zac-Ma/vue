<template>
  <div class="info-card">
    
    <h2 class="info-title">{{ title }}</h2>
   
    <p class="info-description">
      {{ description }}
    </p>
    
    <div class="info-button-container">
      <button class="info-button" @click="handleClick">了解详情</button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  methods: {
    handleClick() {
      this.$emit('details'); // 触发一个名为 `details` 的事件，可在父组件中捕获
    },
  },
};
</script>

<style scoped>
.info-card {
  width: 800px; 
  margin: 0 auto; 
  padding: 20px;
  display: flex;
  flex-direction: column; 
}

.info-title {
  font-size: 20px;
  text-align: left; 
  margin-bottom: 16px;
}

.info-description {
  font-size: 12px;
  color: #666;
  line-height: 1.6;
  text-align: left; 
}

.info-button-container {
  display: flex;
  justify-content: flex-end; 
}

.info-button {
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 10px 20px;
  cursor: pointer;
}

.info-button:hover {
  background-color: #0056b3;
}
</style>
