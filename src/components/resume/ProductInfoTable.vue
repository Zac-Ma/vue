<template>
  <div class="product-info-table">
    <!-- 标题部分 -->
    <div class="header">
      <div class="indicator"></div>
      <span>{{ title }}</span>
    </div>
    <!-- 表格部分 -->
    <table class="info-table">
      <tbody>
        <!-- 渲染表格行 -->
        <tr v-for="(row, index) in tableData" :key="index">
          <td class="cell-grey">{{ row.label1 }}</td>
          <td class="cell-white">{{ row.value1 }}</td>
          <td class="cell-grey">{{ row.label2 }}</td>
          <td class="cell-white">{{ row.value2 }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "ProductInfoTable",
  props: {
    // 接收表格标题
    title: {
      type: String,
      required: true,
      default: "产品信息",
    },
    // 接收表格数据
    tableData: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
};
</script>

<style scoped>
/* 容器样式 */
.product-info-table {
  font-family: Arial, sans-serif;
  margin: 20px auto;
  width: 800px;
}

/* 标题样式 */
.header {
  display: flex;
  align-items: center;
  font-size: 16px;
  margin-bottom: 16px;
  color: #333;
}

.header .indicator {
  width: 10px;
  height: 10px;
  background-color: #007bff;
  margin-right: 20px;
}

/* 表格样式 */
.info-table {
  width: 100%;
  border-collapse: collapse;
  text-align: center;
  font-size: 14px;
}

.info-table td {
  border: 1px solid #eee;
  padding: 12px 8px;
}

/* 浅灰色单元格 */
.cell-grey {
  background-color: #f8f8f8;
  width: 20%;
}

/* 白色单元格 */
.cell-white {
  background-color: #fff;
  width: 30%;
}
</style>
