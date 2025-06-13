<template>
  <div class="filter-container">
    <!-- 每个筛选部分 -->
    <div class="filter-section" v-for="(filter, index) in filters" :key="index">
      <div class="filter-row">
        <!-- 左侧标题 -->
        <div class="filter-title">{{ filter.title }}</div>

        <!-- 筛选选项 -->
        <div class="filter-options">
          <button
            v-for="option in filter.values"
            :key="option"
            class="filter-button"
            :class="{ active: selectedFilters[filter.key] === option }"
            @click="applyFilter(filter.key, option)"
          >
            {{ option }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "JobFilter",
  props: {
    filters: {
      type: Array,
      default: () => [
        { title: "岗位类型", key: "jobType", values: ["全职", "兼职", "短工"] },
        { title: "学历要求", key: "educational", values: ["小学/初中", "高中/技校", "大专", "本科", "研究生及以上"] },
        { title: "薪资范围", key: "salary", values: ["3000以下", "3000-6000", "6000-9000", "9000以上"] },
      ],
    },
  },
  data() {
    return {
      selectedFilters: {}, // 存储每个分类选中的值
    };
  },
  methods: {
    applyFilter(key, value) {
      // 如果已经选中，清空选中状态
      if (this.selectedFilters[key] === value) {
        this.$delete(this.selectedFilters, key); // 删除当前选中项
      } else {
        // 设置选中值
        this.$set(this.selectedFilters, key, value);
      }

      // 触发父组件事件，传递当前选中状态
      this.$emit("filter-change", { ...this.selectedFilters });
    },
  },
};
</script>

<style scoped>
/* 整体容器样式 */
.filter-container {
  display: flex;
  flex-direction: column;
  gap: 15px;
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  width: 800px;
  margin: 0 auto; /* 居中 */
}

/* 每行筛选样式 */
.filter-row {
  display: flex;
  align-items: center;
  gap: 20px; /* 标题与选项的间距 */
  background-color: #fff;
  border-radius: 8px;
}

/* 标题样式 */
.filter-title {
  font-size: 14px;
  color: #fff;
  white-space: nowrap; /* 防止标题换行 */
  background-color: rgb(108, 136, 178); 
  padding: 8px;
  border-radius: 3px;
}

/* 筛选按钮样式 */
.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.filter-button {
  padding: 8px 16px;
  font-size: 14px;
  color: #555; /* 默认字体颜色 */
  border: none;
  background-color: transparent;
  cursor: pointer;
  transition: color 0.3s ease;
}

.filter-button:hover {
  color: #007bff; /* 鼠标悬浮时字体颜色 */
}

.filter-button.active {
  color: #007bff; /* 选中字体颜色 */
}
</style>
