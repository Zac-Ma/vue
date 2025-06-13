<template>
  <div>
    <!-- 表格部分 -->
    <el-table
      :data="patentData"
      style="width: 100%; border: 1px solid #dcdfe6;"
      v-loading="loading"
      border
    >
      <el-table-column label="创建时间" prop="createTime"></el-table-column>
      <el-table-column label="合作方式" prop="cooperationType"></el-table-column>
      <el-table-column label="专利名称" prop="patentName">
        <template slot-scope="scope">
          <a href="javascript:void(0)" @click="viewPatentDetails(scope.row)" class="link">
            {{ scope.row.patentName }}
          </a>
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="status"></el-table-column>
      <el-table-column label="操作">
        <template slot-scope="scope">
          <a href="javascript:void(0)" @click="viewDetails(scope.row)" class="link">查看</a>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页部分 -->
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
  name: "PatentTable",
  props: {
    patentData: {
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
  computed: {
    // 当前页数据
    currentPageData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = this.currentPage * this.pageSize;
      return this.patentData.slice(startIndex, endIndex);
    },
  },
  data() {
    return {
      loading: false, // 加载状态
    };
  },
  methods: {
    handlePageChange(page) {
      this.$emit("pageChange", page); // 通知父组件当前页变化
    },
    viewPatentDetails(row) {
      this.$emit("viewPatentDetails", row); // 通知父组件查看专利详情
    },
    viewDetails(row) {
      this.$emit("viewDetails", row); // 通知父组件查看详情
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

.link {
  color: #409EFF; /* 蓝色文字 */
  text-decoration: none; /* 移除下划线 */
}

.link:hover {
  text-decoration: underline; /* 鼠标悬停显示下划线 */
}
</style>
