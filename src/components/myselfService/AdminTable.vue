<template>
  <div>
    <!-- 标题部分 -->
    <div class="table-header">
      <p>账号角色分为：企业主管；企业人事；企业行政</p>
      <el-button
        class="publish-button"
        type="text"
        @click="addAdmin"
      >
        新增管理员
      </el-button>
    </div>

    <!-- 表格 -->
    <el-table
      :data="tableData"
      style="width: 100%;"
      border
      v-loading="loading"
    >
      <el-table-column label="账号" prop="account"></el-table-column>
      <el-table-column label="姓名" prop="name"></el-table-column>
      <el-table-column label="手机号" prop="phone"></el-table-column>
      <el-table-column label="角色" prop="role"></el-table-column>
      <el-table-column label="操作">
        <template slot-scope="scope">
          <a href="javascript:void(0)" @click="editAdmin(scope.row)" class="link">
            修改
          </a>
          <span> | </span>
          <a
            href="javascript:void(0)"
            @click="deleteAdmin(scope.row)"
            class="delete-link"
          >
            删除
          </a>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      style="margin-top: 20px; text-align: right;"
      background
      layout="prev, pager, next"
      :total="totalCount"
      :current-page="currentPage"
      :page-size="pageSize"
      @current-change="handlePageChange"
    />
  </div>
</template>

<script>
export default {
  name: "AdminTable",
  props: {
    tableData: {
      type: Array,
      required: true,
    },
    totalCount: {
      type: Number,
      required: true,
    },
    pageSize: {
      type: Number,
      default: 10, // 每页显示条数
    },
  },
  data() {
    return {
      currentPage: 1, // 当前页码
      loading: false, // 加载状态
    };
  },
  methods: {
    // 分页切换
    handlePageChange(page) {
      this.currentPage = page;
      this.$emit("pageChange", { page, pageSize: this.pageSize }); // 传递分页参数
    },
    // 新增管理员
    addAdmin() {
      this.$emit("addAdmin");
    },
    // 修改管理员
    editAdmin(row) {
      this.$emit("editAdmin", row);
    },
    // 删除管理员
    deleteAdmin(row) {
      this.$emit("deleteAdmin", row);
    },
  },
};
</script>

<style scoped>
.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-size:14px;
}

.publish-button {
  height: 36px;
  line-height: 36px;
  font-size: 14px;
  color: #409eff; /* 蓝色文字 */
  background-color: white; /* 白色背景 */
  border: 1px solid #409eff; /* 蓝色边框 */
  padding: 0 15px;
  border-radius: 4px;
  cursor: pointer;
}

.publish-button:hover {
  color: #66b1ff;
  border-color: #66b1ff; /* 浅蓝边框 */
  background-color: #f5f7fa; /* 浅灰背景 */
}

.link {
  color: #409eff;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
}

.delete-link {
  color: red;
  text-decoration: none;
}

.delete-link:hover {
  text-decoration: underline;
}
.search-input .el-input__inner {
  border: none !important; 
}
</style>
