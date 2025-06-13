<template>
  <div class="info-card-list">
    <div
      class="info-card"
      v-for="(item, index) in listData"
      :key="index"
       @click="handleClick(item.id)"
    >
      <!-- 左侧蓝色图标（在卡片外边框上） -->
      <div class="icon"></div>

      <!-- 内容部分 -->
      <div class="content">
        <div class="header">
          <h3 class="title">{{ item.title }}</h3>
          <span class="timestamp">{{ item.timestamp }}</span>
        </div>
        <p class="description" v-html="item.description" ></p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "InfoCardList",
  props: {
    listData: {
      type: Array,
      required: true, // 列表数据，动态传入
    },
  },
  methods: {
    handleClick(id) {
      // 通知父组件，传递当前点击的卡片数据
      this.$emit("cardClick", id);
    },
  },
};


</script>

<style scoped>
.info-card-list {
  display: flex;
  flex-direction: column;
  width: 800px;
  gap: 10px;
}

/* 卡片样式 */
.info-card {
  display: flex;
  position: relative;
  align-items: flex-start;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  max-width: 800px;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

/* 悬浮效果 */
.info-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  transform: translateY(-2px);
}

/* 左侧图标 */
.icon {
  position: absolute;
  left: 0;
  top: 30%;
  transform: translateY(-50%);
  width: 8px;
  height: 20px;
  background-color: #007bff;
}

/* 内容样式 */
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

/* 描述内容，最多两行，溢出显示省略号 */
.description {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2; /* 显示两行 */
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
