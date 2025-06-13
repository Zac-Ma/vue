<template>
  <div>
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column prop="ctime" label="创建时间" width="100"></el-table-column>
      <el-table-column prop="productName" label="产品名称" width="100">
        <template slot-scope="scope">
          <router-link 
          :to="{ path: '/companyService/details', query: { id: scope.row.productId } }"  
          style="color: #409eff">
          {{ scope.row.productName }}
        </router-link>
        </template>
      </el-table-column>
      <el-table-column prop="bankName" label="所属银行" width="80"></el-table-column>
      <el-table-column prop="reqAmount"  label="贷款金额" width="90" :formatter="formatAmount"></el-table-column>
      <el-table-column prop="reqTerm" label="贷款期限" width="90" :formatter="formatTerm"></el-table-column>
      <el-table-column prop="guarantyMode" label="担保方式" width="100" :formatter="formatGuarantyMode"></el-table-column>
      <el-table-column prop="orderStatus" label="状态" width="100"></el-table-column>
      <el-table-column label="操作" width="100">
        <template slot-scope="scope">
          <el-button type="text" @click="handleView(scope.row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
    background
    layout="prev, pager, next"
    :total="total"
    style="text-align: right;
    margin-top: 20px;">
     </el-pagination>

      <LoanDialog 
     ref="LoanDialog" />
  </div>
</template>

<script>
import LoanDialog from "@/components/myselfService/LoanDialog.vue"
export default {
    components:{
        LoanDialog
    },

  props: {
    tableData: {
      type: Array,
      required: true
    },
    total: {
      type: Number,
      required: true
    },
    pageSize: {
      type: Number,
      default: 10
    }
  },
  data() {
    return {
      currentPage: 1
    };
  },
  methods: {
    formatAmount(row, column,cellValue) {
      return cellValue ? `${cellValue} 万元` : '';
    },

    formatTerm(row, column,cellValue) {
      return cellValue ? `${cellValue} 个月` : '';
    },

    // 格式化担保方式，1=信用，2=抵押
    formatGuarantyMode(row, column, cellValue) {
      if (cellValue === 1) {
        return "信用";
      } else if (cellValue === 2) {
        return "抵押";
      } else {
        return "其他";
      }
    },

    handlePageChange(page) {
      this.$emit("page-change", page);
    },
    handleView(row) {
        this.$refs.LoanDialog.openDialog(row.id);
    }
  }
};
</script>

<style scoped>
a {
  text-decoration: none;
}
</style>
