<template>
    <div>
      <!-- 搜索框 -->
      <div class="search-box">
        <el-input
          v-model="searchForm.jobTitle"
          placeholder="岗位名称"
          class="search-input"
          clearable
        ></el-input>
  
        <el-input
          v-model="searchForm.jobType"
          placeholder="求职类型"
          class="search-input"
          clearable
        ></el-input>
  
        <el-input
          v-model="searchForm.education"
          placeholder="学历"
          class="search-input"
          clearable
        ></el-input>
  
        <el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>
  
      <!-- 表格 -->
      <el-table :data="applicants" border stripe class="job-table">
        <el-table-column prop="applyTime" label="期望岗位" width="100" />
        <el-table-column prop="jobName" label="求职类型"  width="120"/>
        <el-table-column prop="applicant" label="姓名" />
        <el-table-column prop="gender" label="性别" width="80" />
        <el-table-column prop="age" label="年龄" width="80" />
        <el-table-column prop="education" label="学历" />
        <el-table-column prop="education" label="期望薪资范围" width="120"/>
        <el-table-column label="操作" width="120">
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
        searchForm: {
          jobTitle: '',
          jobType: '',
          education: ''
        }
      };
    },
    methods: {
      handleSearch() {
        this.$emit('search', { ...this.searchForm });
      },
      handleReset() {
        this.searchForm = {
          jobTitle: '',
          jobType: '',
          education: ''
        };
        this.$emit('search', { ...this.searchForm });
      },
      viewResume(row) {
        this.$emit('view-resume', row);
      },
      handlePageChange(page) {
        this.$emit('page-change', page);
      }
    }
  };
  </script>
  
  <style scoped>
 .search-box {
  margin-bottom: 20px;
  display: flex;
  flex-wrap: nowrap;
  gap: 10px;
  align-items: center;
}

.search-input ::v-deep .el-input__inner {
  box-shadow: none;
  border: 1px solid #dcdfe6;
}
  .search-input {
    width: 200px;
    box-shadow: none;
    border: none;
    background: transparent;
  }
  
  .job-table {
    margin-top: 20px;
  }
  
  .el-table-column .cell {
    text-align: center;
  }
  
  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }
  </style>
  
  