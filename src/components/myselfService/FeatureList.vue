<template>
  <div class="feature-list">
    <div
      class="feature-item"
      v-for="(feature, index) in features"
      :key="index"
      @click="$emit('featureClick', feature.name)"
    >
      <div class="icon" :style="{ backgroundColor: feature.color }">
        <img :src="feature.icon" alt="功能图标" />
      </div>
      <div class="feature-content">
        <div class="feature-name">{{ feature.name }}</div>
        <div class="feature-description">{{ feature.description }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FeatureList',
  props: {
    features: {
      type: Array,
      required: true,
    },
  },
};
</script>


<style scoped>
.feature-list {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 10px;
}

.feature-item {
  display: flex;
  align-items: center; 
  text-align: left;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  width: 300px; 
  padding: 10px;
  border-radius: 8px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.icon {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px; 
}

.icon img {
  width: 100%; 
  height: 100%;
}

.feature-content {
  flex: 1; 
}

.feature-name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.feature-description {
  font-size: 14px;
  color: #888;
}
</style>
