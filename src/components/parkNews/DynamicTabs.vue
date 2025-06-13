<template>
  <div class="tab-navigation">
    <!-- 左侧选项卡 -->
    <div class="tab-list">
      <div
        v-for="(tab, index) in tabs"
        :key="index"
        class="tab-item"
        @click="handleTabClick(index)"
      >
        <span :class="{ active: activeIndex === index }">{{ tab }}</span>
        <div v-if="activeIndex === index" class="active-line"></div>
      </div>
    </div>

    <!-- 右侧内容 -->
    <div class="tab-extra-info">
      <span class="info-text">{{ extraInfo }}</span>
      <slot name="extra-info"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "DynamicTabs",
  props: {
    tabs: {
      type: Array,
      required: true, // 动态传递的选项卡名称数组
    },
    extraInfo: {
      default: "", // 默认的额外信息文本
    },
  },
  data() {
    return {
      activeIndex: 0, // 当前激活的选项卡索引
    };
  },
  methods: {
    handleTabClick(index) {
      this.activeIndex = index;
      this.$emit("tab-change", index); // 通知父组件选中的选项卡索引
    },
  },
};
</script>

<style scoped>
.tab-navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #ffffff;
  padding: 10px 30px;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  width: 800px;
  height: 60px;
  margin-top: -45px;
}

.tab-list {
  display: flex;
  gap: 20px;
}

.tab-item {
  position: relative;
  cursor: pointer;
}

.tab-item span {
  font-size: 16px;
  color: #666666;
  transition: color 0.3s;
}

.tab-item span.active {
  color: #007bff; /* 选中时的蓝色 */
  font-weight: bold;
}

.active-line {
  position: absolute;
  bottom: -18px;
  left: 0;
  height: 2px;
  width: 100%;
  background-color: #007bff; /* 下划线的颜色 */
  border-radius: 2px;
}

.tab-extra-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.info-text {
  font-size: 14px;
  color: #999999;
}
</style>
