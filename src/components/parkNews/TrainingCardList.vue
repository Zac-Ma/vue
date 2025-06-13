<template>
  <div class="training-card-list">
    <div
      class="training-card"
      v-for="(item, index) in listData"
      :key="index"
      @click="handleClick(item.id)"
    >
      <!-- 左侧蓝色小方块 -->
      <div class="icon"></div>

      <!-- 卡片内容 -->
      <div class="content">
        <div class="header">
          <h3 class="title">{{ item.title }}</h3>
          <span class="timestamp">{{ item.timestamp }}</span>
        </div>
        <p class="register-time">报名时间：{{ item.registerTime }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "TrainingCardList",
  props: {
    listData: {
      type: Array,
      required: true, // 父组件动态传入的列表数据
    },
  },
  methods: {
    handleClick(id) {
      this.$emit("cardClick", id);
    },
  },
};
</script>

<style scoped>
.training-card-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 800px;
}

.training-card {
  display: flex;
  position: relative;
  align-items: flex-start;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); /* 卡片阴影 */
  padding: 20px;
  max-width: 800px;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

/* 悬浮效果 */
.training-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transform: translateY(-2px);
}

/* 左侧蓝色方块 */
.icon {
  position: absolute;
  left: 0;
  top: 20px;
  width: 8px;
  height: 20px;
  background-color: #007bff; /* 蓝色 */
  border-radius: 2px;
}

/* 内容部分 */
.content {
  flex: 1;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.title {
  font-size: 18px;
  color: #333;
  margin: 0;
}

.timestamp {
  font-size: 14px;
  color: #999;
}

/* 报名时间样式 */
.register-time {
  font-size: 14px;
  color: #666;
  margin: 0;
}
</style>
