<template>
  <div class="notification-bar-container">
    <div class="notification-bar">
      <!-- 左侧标签 -->
      <div class="notification-tag">
        {{ tag }}
      </div>
      <!-- 中间标题 -->
      <div class="notification-title">
        {{ title }}
      </div>
      <!-- 右侧链接 -->
      <a class="notification-more" @click.prevent="handleMoreClick">{{ moreText }}</a>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    tag: {
      type: String,
      default: "通知公告", 
    },
    title: {
      type: String,
      default: "关于2024年度人事考试报名缴费的通知", 
    },
    moreText: {
      type: String,
      default: "更多",
    },
  },
  methods: {
    handleMoreClick() {
      this.$emit("more-click"); 
    },
  },
};
</script>

<style scoped>
.notification-bar-container {
  width: 800px; 
  margin: 110px auto 20px; 
}

.notification-bar {
  display: flex;
  align-items: center;
  background-color: #f9f9f9; 
  padding: 0px 16px 0px 0;
  border-radius: 4px; 
  font-family: Arial, sans-serif;
  height: 40px;
}

.notification-tag {
  background-color: #007bff; 
  color: #fff; 
  font-size: 14px;
  font-weight: bold;
  padding: 10px 12px;
  border-radius: 2px;
  margin-right: 16px;
}

.notification-title {
  flex: 1; 
  font-size: 14px;
  color: #333; 
  white-space: nowrap; 
  overflow: hidden; 
  text-overflow: ellipsis;
}

.notification-more {
  color: #007bff;
  font-size: 14px;
  text-decoration: none; 
  cursor: pointer;
}

.notification-more:hover {
  text-decoration: underline; 
}
</style>
