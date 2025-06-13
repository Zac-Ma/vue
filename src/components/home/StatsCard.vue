<template>
  <div class="stats-card">
    <div class="stat-item" v-for="(stat, index) in stats" :key="index">
      <p class="stat-title">{{ stat.title }}</p>
      <p class="stat-value">{{ stat.value }}</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    stats: {
      type: Array,
      required: true,
      default: () => [
        { title: "工业总产值", value: "182.51亿元" },
        { title: "高新技术企业", value: "22家" },
        { title: "专利申请量", value: "1300+" },
        { title: "规划面积", value: "3平方公里" },
      ],
    },
  },
};
</script>

<style scoped>
.stats-card {
  width: 800px; 
  margin: 0 auto; 
  display: flex;
  justify-content: space-between; 
  align-items: center; 
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

 
  position: absolute; 
  top: 230px; 
  left: 50%; 
  transform: translateX(-50%); 
  z-index: 10; 
}

.stat-item {
  text-align: center; 
  flex: 1; 
}

.stat-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 8px; 
}

.stat-value {
  font-size: 24px;
  color: #333;
}
</style>
