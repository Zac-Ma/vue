<template>
  <div class="toggle-switch">
    <el-button-group>
      <!-- 遍历 tabs 数组动态生成按钮 -->
      <el-button
        v-for="tab in tabs"
        :key="tab.value"
        type="primary"
        :plain="activeTab !== tab.value"
        @click="selectTab(tab.value)"
        class="status-button"
      >
        {{ tab.label }}
      </el-button>
    </el-button-group>
  </div>
</template>

<script>
export default {
  name: "TabSwitch",
  props: {
    // 默认选中的标签
    defaultTab: {
      type: String,
      default: "",
    },
    // 标签数组，动态传递
    tabs: {
      type: Array,
      required: true,
      validator(value) {
        // 验证每个对象必须包含 value 和 label
        return value.every(tab => tab.value && tab.label);
      },
    },
  },
  data() {
    return {
      activeTab: this.defaultTab || (this.tabs.length ? this.tabs[0].value : ""), // 当前选中标签
    };
  },
  watch: {
    // 父组件更新 defaultTab 时，同步更新 activeTab
    defaultTab(newVal) {
      this.activeTab = newVal;
    },
  },
  methods: {
    // 切换标签
    selectTab(tabValue) {
      this.activeTab = tabValue; // 更新当前选中
      this.$emit("tabChange", tabValue); // 通知父组件
    },
  },
};
</script>

<style scoped>
.toggle-switch {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.status-button {
  width: 84px;
  height: 36px;
  font-size: 14px;
  border-radius: 6px;
  margin-right: 10px; /* 按钮间距 */
}

.status-button:not(.el-button--primary) {
  border-color: #409eff;
  color: #409eff;
  background-color: white;
}
</style>
