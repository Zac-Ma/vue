<template>
  <div>
    <!-- JobTable 显示岗位信息 -->
    <el-table :data="jobs" border stripe class="job-table" :loading="loading">
      <el-table-column prop="createTime" label="创建时间" width="150" />
      <el-table-column prop="jobName" label="岗位名称" />
      <el-table-column prop="salary" label="月薪范围" width="150" />
      <el-table-column prop="progress" label="招聘进度" width="100" />
      <el-table-column prop="operator" label="操作人" width="100" />
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <template v-if="scope.row.state === 2">
            <el-link type="primary" @click="$emit('recruit', scope.row)">再次招聘</el-link> |
            <el-link type="danger" @click="$emit('delete', scope.row)">删除</el-link>
          </template>
          <template v-else>
          <el-link type="primary" @click="$emit('edit', scope.row)">修改</el-link> |
          <el-link type="primary" @click="$emit('progress', scope.row)">进度</el-link> |
          <el-link type="danger" @click="$emit('delete', scope.row)">删除</el-link>
          </template>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination-container">
      <el-pagination
        background
        layout="prev, pager, next"
        :total="total"
        :current-page="currentPage"
        :page-size="pageSize"
        @current-change="handlePageChange"  
      />
    </div>
  </div>
</template>

<script>
export default {
  name: "JobTable",
  props: {
    jobs: {
      type: Array,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    currentPage: {
      type: Number,
      required: true,
    },
    pageSize: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      loading: false,  // 控制加载状态
    };
  },
  computed: {
    // 计算分页后的数据
    paginatedJobs() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      return this.jobs.slice(startIndex, endIndex);
    },
  },
  methods: {
    // 处理页码变化
    handlePageChange(page) {
      this.$emit('current-change', page); // 触发父组件的页码变化事件
    },

    // 显示加载状态
    showLoading() {
      this.loading = true;
    },

    // 隐藏加载状态
    hideLoading() {
      this.loading = false;
    },
  },
};
</script>

<style scoped>
.job-table {
  margin-top: 20px;
}

/* 分页器容器 */
.pagination-container {
  display: flex;
  justify-content: flex-end; /* 将分页器推到最右侧 */
  margin-top: 20px; /* 分页器与表格的间距 */
}
</style>
