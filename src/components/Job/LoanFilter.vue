<template>
  <div class="filter-container">
    <!-- 遍历 filters，每个元素对应一个筛选维度 -->
    <div class="filter-section" v-for="(filter, index) in filters" :key="index">
      <div class="filter-row">
        <!-- 左侧标题 -->
        <div class="filter-title">{{ filter.title }}</div>

        <!-- 一级筛选选项 -->
        <div class="filter-options">
          <button
            v-for="option in filter.values"
            :key="option.value ? option.value.toString() : option.toString()"
            class="filter-button"
            :class="{ active: selectedFilters[filter.key] === (option.value || option) }"
            @click="handleOptionClick(filter.key, option.value || option)"
          >
            <!-- 选项文字 -->
            {{ option.label || option }}

            <!-- 只有当该选项有子选项时显示箭头 -->
            <span
              v-if="hasChildren(filter.key, option.label || option)"
              class="arrow-icon"
              :class="{
                'arrow-up': isExpanded(filter.key, option.label || option)
              }"
            ></span>
          </button>
        </div>
      </div>

      <!-- 二级筛选选项（当该维度存在 children 并且选中了某个有子选项的值时） -->
      <div class="filter-row sub-row" v-if="showChildren(filter.key)">
        <div class="filter-options">
          <button
            v-for="subOption in getChildren(filter.key)"
            :key="subOption"
            class="filter-button"
            :class="{ active: selectedSubFilters[filter.key] === subOption }"
            @click="applySubFilter(filter.key, subOption)"
          >
            {{ subOption }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoanFilter",
  props: {
    filters: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      selectedFilters: {},
      selectedSubFilters: {}
    };
  },
  watch: {
    filters: {
      handler(newFilters) {
        this.resetFilters();
      },
      deep: true
    }
  },
  methods: {
    resetFilters() {
      this.selectedFilters = {};
      this.selectedSubFilters = {};
    },
    // 安全地查找筛选器
    safeFindFilter(filters, key) {
      if (!Array.isArray(filters)) {
        console.error('filters prop is not an array');
        return null;
      }
      return filters.find((f) => f.key === key);
    },
    applyFilter(key, value) {
      const foundFilter = this.safeFindFilter(this.filters, key);
      if (!foundFilter) {
        console.error(`Filter with key ${key} not found`);
        return;
      }
      
      const isSameValue = this.selectedFilters[key] === value;
      // 更新一级筛选
      this.$set(this.selectedFilters, key, isSameValue ? undefined : value);

      // 清理二级筛选
      if (foundFilter.children) {
        this.$delete(this.selectedSubFilters, key);
      }

      this.emitFilters();
    },
    applySubFilter(key, value) {
      if (this.selectedSubFilters[key] === value) {
        this.$delete(this.selectedSubFilters, key);
      } else {
        this.$set(this.selectedSubFilters, key, value);
      }
      this.emitFilters();
    },
    emitFilters() {
      this.$emit("filter-change", {
        ...this.selectedFilters,
        ...this.selectedSubFilters
      });
    },
    hasChildren(filterKey, option) {
      const foundFilter = this.safeFindFilter(this.filters, filterKey);
      if (!foundFilter || !foundFilter.children) return false;
      const childList = foundFilter.children[option];
      return Array.isArray(childList) && childList.length > 0;
    },
    showChildren(filterKey) {
      const foundFilter = this.safeFindFilter(this.filters, filterKey);
      if (!foundFilter || !foundFilter.children) return false;

      const selectedValue = this.selectedFilters[filterKey];
      return (
        !!selectedValue &&
        Array.isArray(foundFilter.children[selectedValue]) &&
        foundFilter.children[selectedValue].length > 0
      );
    },
    getChildren(filterKey) {
      const foundFilter = this.safeFindFilter(this.filters, filterKey);
      if (!foundFilter || !foundFilter.children) return [];
      const selectedValue = this.selectedFilters[filterKey];
      return foundFilter.children[selectedValue] || [];
    },
    isExpanded(filterKey, option) {
      return (
        this.selectedFilters[filterKey] === option && 
        this.showChildren(filterKey)
      );
    },
    // 处理点击事件，触发request-sub-banks事件
    handleOptionClick(key, value) {
      // 检查是否是“不限机构”选项
      if (key === 'institutionType') {
        // 触发request-sub-banks事件，传递key和value
        this.$emit('request-sub-banks', { key, value });
      }
      // 继续执行原有的applyFilter方法
      this.applyFilter(key, value);
    }
  }
};
</script>



<style scoped>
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

/* 每个筛选维度的区域 */
.filter-section {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

/* 每行筛选 */
.filter-row {
  display: flex;
  align-items: center;
  gap: 20px; /* 标题与选项的间距 */
}

/* 子选项所在行，缩进 */
.sub-row {
  margin-left: 85px;
}

/* 标题样式 */
.filter-title {
  font-size: 14px;
  color: #fff;
  white-space: nowrap; /* 防止标题换行 */
  background-color: rgb(108, 136, 178);
  padding: 8px;
  border-radius: 3px;
  flex-shrink: 0; /* 防止被过度压缩 */
}

/* 筛选按钮容器 */
.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

/* 筛选按钮样式 */
.filter-button {
  padding: 8px 16px;
  font-size: 14px;
  color: #555; /* 默认字体颜色 */
  border: none;
  background-color: transparent;
  cursor: pointer;
  transition: color 0.3s ease;
  position: relative; 
}

/* 鼠标悬浮时 */
.filter-button:hover {
  color: #007bff;
}

/* 选中状态 */
.filter-button.active {
  color: #007bff;
  font-weight: 600;
}

/* 下拉箭头：纯 CSS 画一个向下三角形 */
.arrow-icon {
  display: inline-block;
  width: 0;
  height: 0;
  margin-left: 4px;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 4px solid #999; /* 改颜色即可换箭头颜色 */

  /* 加过渡，让箭头旋转时有动画 */
  transition: transform 0.2s ease-in-out;
}

/* 当处于展开状态时，旋转箭头 180 度（向上） */
.arrow-up {
  transform: rotate(180deg);
}
</style>
