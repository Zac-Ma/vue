<template>
  <div class="challenge-info-table">
    <!-- 标题部分 -->
    <div class="table-header">
      <div class="indicator"></div>
      <span>{{ title }}</span>
    </div>

    <!-- 表格内容 -->
    <table class="info-table">
      <tbody>
        <tr>
          <td class="cell-grey">难题名称</td>
          <td class="cell-white">{{ data.name }}</td>
          <td class="cell-grey">悬赏金额</td>
          <td class="cell-white">{{ data.rewardAmount }}</td>
        </tr>
        <tr>
          <td class="cell-grey">所属领域</td>
          <td class="cell-white">{{ data.field }}</td>
          <td class="cell-grey">截止日期</td>
          <td class="cell-white">{{ data.deadline }}</td>
        </tr>
        <tr>
          <td class="cell-grey">合作方式</td>
          <td class="cell-white">{{ data.collaborationMethod }}</td>
          <td class="cell-grey">统一信用代码</td>
          <td class="cell-white">{{ data.creditCode }}</td>
        </tr>
        <tr>
          <td class="cell-grey">企业名称</td>
          <td class="cell-white">{{ data.companyName }}</td>
          <td class="cell-grey">联系人</td>
          <td class="cell-white">{{ data.contactPerson }}</td>
        </tr>
        <tr>
          <td class="cell-grey">联系电话</td>
          <td class="cell-white" colspan="3">{{ data.contactPhone }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "ChallengeInfoTable",
  props: {
    title: {
      type: String,
      default: "难题信息", // 表格标题
    },
    data: {
      type: Object,
      required: true, // 表格数据
    },
  },
};
</script>

<style scoped>
.challenge-info-table {
  font-family: Arial, sans-serif;
  margin: 20px 0;
  color: #333;
}

/* 标题部分 */
.table-header {
  display: flex;
  align-items: center;
  font-size: 18px;
  margin-bottom: 16px;
}

.table-header .indicator {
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
  color: #333;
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
