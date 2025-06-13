

<template>
  <div>
    <!-- 表格 -->
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column label="创建时间" prop="createTime"></el-table-column>
      <el-table-column label="主体类型" prop="themeType"></el-table-column>
      <el-table-column label="主体名称" prop="intentTrain"></el-table-column>
      <el-table-column label="状态" prop="responseStatus"></el-table-column>
      <el-table-column label="操作">
        <template slot-scope="scope">
          <el-button @click="handleView(scope.row)" type="text">查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      background
      :page-size="pageSize"
      :total="totalItems"
      :current-page="currentPage"
      layout="prev, pager, next"
      @current-change="pageChange"
    ></el-pagination>
  </div>
</template>

<script>
export default {
  name: "TrainingTable",  // 组件名称改为培训表格
  props: {
    tableData: {
      type: Array,
      required: true,
    },
    totalItems: {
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
  methods: {
    // 分页切换
    pageChange(page) {
      this.$emit("pageChange", page);
    },
    // 查看操作
    handleView(row) {
      console.log("查看", row);
      // 在这里你可以处理查看操作，比如跳转到详情页
    },
  },
};
</script>

<style scoped>
.el-table {
  margin-top: 20px;
}

.el-pagination {
  margin-top: 20px;
  text-align: right;
}
</style>
