<template>
  <div>
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column label="创建时间" prop="createTime"></el-table-column>
      <el-table-column label="难题名称" prop="technicalDifficultyName">
        <template slot-scope="scope">
          <a
            href="javascript:void(0)"
            class="link"
            @click="viewDetails(scope.row)"
          >
            {{ scope.row.technicalDifficultyName }}
          </a>
        </template>
      </el-table-column>
      <el-table-column label="主体类型" prop="subjectType"></el-table-column>
      <el-table-column label="主体名称" prop="individualContact"></el-table-column>
      <el-table-column label="状态" prop="recoilState"></el-table-column>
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
  name: "TaskTable",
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
      this.$emit("page-change", page);
    },
    // 查看操作
    handleView(row) {
      this.$emit("editClaim", row);
     
    },
    viewDetails(row){
      this.$router.push({
        name: 'explaination', 
        params: { id: row.technicalDifficultyId }
      })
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
.link {
  color: #409eff;
  text-decoration: none;
}
.link:hover {
  text-decoration: underline;
}
</style>
