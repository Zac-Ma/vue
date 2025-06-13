<template>
  <div class="recruitment-info">
    <!-- Display recruitment numbers -->
    <div class="info-item" v-for="(item, index) in recruitmentData" :key="index">
      <div class="info-title">{{ item.title }}</div>
      <div class="info-value">{{ item.value }}</div>
    </div>

    <!-- Apply button -->
    <div class="apply-button-container">
      <button class="apply-button" @click="handleApply">立即应聘</button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    recruitmentData: {
      type: Array,
      default: () => [
        { title: "计划招工", value: 5 },
        { title: "应聘人数", value: 8 },
        { title: "已招人数", value: 1 },
        { title: "还需招工", value: 4 },
      ],
    },
  },
  methods: {
    handleApply() {
      // Handle the apply action
      this.$emit("apply");
    },
  },
};
</script>

<style scoped>
.recruitment-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f6f9fc; 
  padding: 20px;
}

.info-item {
  text-align: center;
  margin-right: 20px; 
  flex: 1;
}

.info-title {
  font-size: 14px;
  color: #9aa1b2; 
  margin-bottom: 5px;
}

.info-value {
  font-size: 18px;
  font-weight: bold;
  color: #007bff; 
}

.apply-button-container {
  text-align: center;
  flex-shrink: 0; 
}

.apply-button {
  padding: 10px 20px;
  font-size: 16px;
  font-weight: bold;
  color: white;
  background-color: #007bff; 
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.apply-button:hover {
  background-color: #0056b3;
  transform: translateY(-2px);
  }
</style>
