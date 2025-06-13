<template>
  <div>
    <!-- 搜索框 -->
    <div class="search-box">
      <el-input
        v-model="searchText"
        placeholder="搜索职位名称"
        class="search-input"
        clearable
      >
        <template #append>
          <el-button icon="el-icon-search" @click="handleSearch"></el-button>
        </template>
      </el-input>
    </div>

    <!-- 表格 -->
    <el-table :data="applicants" border stripe class="job-table">
      <el-table-column prop="applyTime" label="应聘时间" width="180" />
      <el-table-column prop="jobName" label="岗位名称" />
      <el-table-column prop="applicant" label="应聘人" />
      <el-table-column prop="gender" label="性别" width="80" />
      <el-table-column prop="age" label="年龄" width="80" />
      <el-table-column prop="education" label="学历" />
      <el-table-column label="操作" width="150">
        <template #default="scope">
          <el-link type="primary" @click="viewResume(scope.row)">查看简历</el-link>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页器 -->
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
  props: {
    applicants: {
      type: Array,
      required: true
    },
    total: {
      type: Number,
      required: true
    },
    currentPage: {
      type: Number,
      required: true
    },
    pageSize: {
      type: Number,
      required: true
    }
  },
  data() {
    return {
      searchText: '', // 用于存储搜索框输入的内容
    };
  },
  computed: {
   
    // 分页后的申请人数据
    paginatedApplicants() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      return this.filteredApplicants.slice(startIndex, endIndex);
    }
  },
  methods: {
    // 触发父组件的搜索方法
    handleSearch() {
      this.$emit('search', this.searchText);  // 触发父组件的 search 事件
    },

    viewResume(row) {
      this.$emit('view-resume', row);  // 触发父组件的 view-resume 事件
    },

    handlePageChange(page) {
      this.$emit('page-change', page);  // 触发父组件的 page-change 事件
    }
  }
};
</script>

<style scoped>
.search-box {
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-input {
  max-width: 400px;
  border: none;
  padding:0;
  box-shadow: none;
}

.job-table {
  margin-top: 20px;
}

.el-table-column .cell {
  text-align: center;
}

/* 分页容器样式，确保分页靠右 */
.pagination-container {
  display: flex;
  justify-content: flex-end; /* 将分页器推到最右侧 */
  margin-top: 20px; /* 分页器与表格的间距 */
}
</style>
