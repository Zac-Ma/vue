<template>
  <div class="container">
    <el-table :data="tableData" border style="width: 100%">

      <el-table-column 
      prop="label" 
      label="信息" 
      width="200"
       align="center"
        header-align="center"
      ></el-table-column>

      <el-table-column 
      prop="value" 
      label="详情"
       align="center"
       header-align="center"
      ></el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  name: "InformationTable",
  props: {
    tableData: {
      type: Array,
      required: true
    }
  }
};
</script>

<style scoped>

.container{
  margin-bottom: 80px;
}
</style>