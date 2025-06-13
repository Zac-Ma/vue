<template>
  <div>
    <!-- 表格内容 -->
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column label="开始时间" prop="startTime"></el-table-column>
      <el-table-column label="统计周期" prop="fillFrequency"></el-table-column>
      <el-table-column label="填报项目" prop="dataFillName"></el-table-column>
      <el-table-column label="填报人" prop="department"></el-table-column>
      <el-table-column label="填报时间" prop="endTime"></el-table-column>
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
  props: {
    tableData: {
      type: Array,
      required: true
    },
    totalItems: {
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
    },
  },
  data() {
    return {
    
    };
  },
  methods: {
    // 分页变化时触发事件
    pageChange(page) {
      this.$emit('pagechange2', page);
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
