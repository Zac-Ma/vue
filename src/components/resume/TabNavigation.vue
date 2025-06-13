<template>
  <div class="tab-navigation">
    <div
      v-for="(tab, index) in tabs"
      :key="index"
      class="tab-item"
      @click="handleTabClick(index)"
    >
      <!-- 动态渲染选项卡的内容 -->
      <span :class="{ active: activeIndex === index }">{{ tab }}</span>
      <!-- 激活选项卡下方的动态下划线 -->
      <div v-if="activeIndex === index" class="active-line"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: "TabNavigation",
  props: {
    tabs: {
      type: Array,
      required: true, // 接受选项卡内容数组
    },
    defaultActive: {
      type: Number,
      default: 0, // 默认激活的选项卡索引
    },
  },
  data() {
    return {
      activeIndex: this.defaultActive, // 当前激活的选项卡索引
    };
  },
  methods: {
    handleTabClick(index) {
      this.activeIndex = index; // 更新当前激活的选项卡索引
      this.$emit("tab-change", index); // 向父组件传递选项卡的索引
    },
  },
};
</script>

<style scoped>
.tab-navigation {
  display: flex;
  align-items: flex-start;
  gap: 20px; /* 选项卡之间的间距 */
}

.tab-item {
  position: relative;
  cursor: pointer;
  padding: 10px 0;
}

.tab-item span {
  font-size: 16px;
  color: #666;
  transition: color 0.3s ease;
}

.tab-item span.active {
  color: #007bff; /* 激活选项卡的文字颜色 */
  font-weight: bold;
}

.active-line {
  position: absolute;
  bottom: -2px;
  left: 0;
  height: 2px;
  width: 100%;
  background-color: #007bff; /* 下划线颜色 */
  border-radius: 2px;
  transition: all 0.3s ease; /* 添加切换动画 */
}
</style>
