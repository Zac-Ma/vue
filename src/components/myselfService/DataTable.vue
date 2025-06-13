<template>
  <div>
    <!-- 表格展示 -->
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column label="创建时间" prop="createTime" width="180"></el-table-column>

      <!-- 数转服务商列 -->
      <el-table-column label="数转服务商" prop="serviceCompanyName">
        <template slot-scope="scope">
         
          <el-link  type="primary" @click.prevent="goToCompanyDetails(scope.row)">
            {{ scope.row.serviceCompanyName }}
          </el-link>
        </template>
      </el-table-column>

      <el-table-column label="项目名称" prop="projectName"></el-table-column>
      <el-table-column label="状态" prop="responseStatus"></el-table-column>
      <el-table-column label="操作" width="180">
        <template slot-scope="scope">
          <el-link  type="primary" @click = "viewDetails(scope.row)">查看</el-link>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      background
      layout="prev, pager, next"
      :total="total"
      :current-page="currentPage"
      :page-size="pageSize"
      @current-change="handlePageChange"
      style="text-align: right; margin-top: 20px;"
    />

    <!-- 行业专利详情 -->
     <DigitalDialog 
     ref="DigitalDialog" />
  </div>
</template>

<script>
import DigitalDialog from "@/components/myselfService/DigitalDialog.vue"
export default {
  components:{
    DigitalDialog
  },
  props: {
    tableData: {
      type: Array,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    currentPage: {
      type: Number,
      default: 1,
    },
    pageSize: {
      type: Number,
      default: 10,
    },
  },
  computed: {
    // 分页数据
    paginatedData() {
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      return this.tableData.slice(start, end);
    }
  },
  methods: {
    // 处理分页
    handlePageChange(page) {
      this.$emit('update:currentPage', page);
    },

    // 跳转到公司详情
    goToCompanyDetails(row) {
      if (row && row.id){
        this.$router.push(`/companyService/serviceDetails/${row.creditCode}`);
      } 
    },

    // 查看详情
    viewDetails(row) {
    this.$refs.DigitalDialog.openDialog(row.id);
    }
  },
};
</script>

<style scoped>
.el-table {
  margin-top: 20px;
}

.el-button {
  background-color: #409eff;
  color: white;
}

.el-button:hover {
  background-color: #66b1ff;
}
</style>
