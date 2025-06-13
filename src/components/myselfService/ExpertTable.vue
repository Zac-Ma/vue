<template>
  <div>
    <el-table
      :data="tableData"
      style="width: 100%; border: 1px solid #dcdfe6;"
      v-loading="loading"
      border
    >
      <el-table-column label="创建时间" prop="createTime"></el-table-column>
      <el-table-column label="合作方式" prop="cooperationType"></el-table-column>
      <el-table-column label="专家姓名" prop="expertName">
        <template slot-scope="scope">
          <router-link
            :to="`/jobs/IndustryExpert/details/${scope.row.id}`"
            style="color: #409EFF; text-decoration: none;"
          >
            {{ scope.row.expertName }}
          </router-link>
        </template>
      </el-table-column>
      <el-table-column label="学历" prop="degree"></el-table-column>
      <el-table-column label="技术职称" prop="techTitle"></el-table-column>
      <el-table-column label="状态" prop="status"></el-table-column>
      
      <el-table-column label="操作">
        <template slot-scope="scope">
          <a
            href="javascript:void(0)"
            @click="viewDetails(scope.row)"  
            style="color: #409EFF; text-decoration: none;"
          >
            查看
          </a>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <el-pagination
      background
      layout="prev, pager, next"
      :total="totalDataCount"
      :current-page="currentPage"
      :page-size="pageSize"
      @current-change="handlePageChange"
      style="margin-top: 20px; text-align: right;"
    />
  </div>
</template>

<script>
export default {
  name: "ExpertTable",
  props: {
    tableData: {
      type: Array,
      required: true,
    },
    totalDataCount: {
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
      loading: false, // 加载状态
    };
  },
  computed: {
    // 当前页数据
    currentPageData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = this.currentPage * this.pageSize;
      return this.tableData.slice(startIndex, endIndex);
    },
  },
  methods: {
    // 分页变化时通知父组件
    handlePageChange(page) {
      this.$emit("pageChange", page); 
    },
    // 查看详情
    viewDetails(row) {
      this.$emit("viewDetails", row); 
    },
  },
};
</script>

<style scoped>
.el-table {
  margin-top: 20px;
  border: 1px solid #dcdfe6; /* 表格边框 */
}

.el-pagination {
  text-align: right; /* 分页居右 */
}
</style>
