<template>
  <div class="filters">
    <!-- 状态切换 -->
    <el-button-group>
      <el-button
        type="primary"
        :plain="status !== 'recruiting'"
        @click="$emit('changeStatus', 'recruiting')"
        class="status-button"
      >
        招聘中
      </el-button>
      <el-button
        type="primary"
        :plain="status !== 'closed'"
        @click="$emit('changeStatus', 'closed')"
        class="status-button"
      >
        已结束
      </el-button>
    </el-button-group>

    <!-- 搜索框 -->
    <el-input
      v-model="searchText"
      placeholder="搜索岗位名称"
      class="search-box"
      clearable
    >
      <template #append>
        <el-button icon="el-icon-search" @click="$emit('search', searchText)"></el-button>
      </template>
    </el-input>

    <!-- 发布岗位按钮和一键发布、一键结束按钮 -->
    <div class="action-buttons">
      <!-- 一键发布按钮 -->
      <el-button
        type="text"
        class="quick-post-button"
        @click="$emit('quickPostJob')"
      >
        一键发布
      </el-button>

      <!-- 一键结束按钮 -->
      <el-button
        type="text"
        class="quick-close-button"
        @click="$emit('quickCloseJob')"
      >
        一键结束
      </el-button>

      <!-- 发布岗位按钮 -->
      <el-button
        type="text"
        class="post-button"
        @click="$emit('postJob')"
      >
        发布岗位
      </el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: "JobFilters",
  props: {
    status: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      searchText: "", // 搜索关键字
    };
  },
};
</script>

<style scoped>
.filters {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.status-button {
  height: 36px;
  font-size: 14px;
  border-radius: 6px;
  margin-right: 10px;
}

.search-box {
  flex: 1; /* 搜索框占据剩余空间 */
  max-width: 400px; /* 最大宽度限制 */
  margin-left: 10px; /* 与状态按钮间距 */
  height: 36px;
}

.search-box input {
  height: 36px !important; /* 搜索框高度一致 */
}

/* 动作按钮容器 */
.action-buttons {
  display: flex;
  align-items: center;
  justify-content: flex-end; /* 按钮对齐到右边 */
}

.post-button,
.quick-post-button,
.quick-close-button {
  height: 36px;
  font-size: 14px;
  border: 1px solid #409eff; /* 蓝色外边框 */
  color: #409eff; /* 蓝色文字 */
  background-color: white; /* 白色背景 */
  padding: 0 20px; /* 按钮左右内边距 */
  margin-left: 10px; /* 按钮之间的间距 */
}

/* 一键发布按钮 */
.quick-post-button {
  border-color: #409eff;
  color: #409eff;
  background-color: white;
}

/* 一键结束按钮 */
.quick-close-button {
  border-color: #409eff; /* 蓝色边框 */
  color: #409eff; /* 蓝色文字 */
  background-color: white; /* 白色背景 */
}
</style>
