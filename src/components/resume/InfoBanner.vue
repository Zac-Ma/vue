<template>
  <div class="info-banner">
    <!-- 描述文本 -->
    <p class="info-text">{{ description }}</p>

    <!-- 按钮 -->
    <button class="action-button" @click="handleActionClick">{{ buttonText }}</button>
  </div>
</template>

<script>
export default {
  name: "InfoBanner",
  props: {
    description: {
      type: String,
      required: true,
      default: "这是默认的描述文本。",
    },
    buttonText: {
      type: String,
      required: true,
      default: "操作",
    },
  },
  methods: {
    handleActionClick() {
      // 按钮点击事件
      this.$emit("action-click");
    },
  },
};
</script>

<style scoped>
.info-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #f8fbff; /* 浅蓝背景 */
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); /* 阴影效果 */
  font-family: Arial, sans-serif;
}

.info-text {
  font-size: 14px;
  color: #3c4858; /* 深蓝色字体 */
  line-height: 1.6;
  margin: 0;
  flex: 1;
}

.action-button {
  background-color: #007bff; /* 按钮蓝色 */
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: bold;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.action-button:hover {
  background-color: #0056b3; /* 深蓝色悬停效果 */
}
</style>
