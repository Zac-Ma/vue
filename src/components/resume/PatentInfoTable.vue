<template>
  <div class="patent-info-table">
    <!-- 标题 -->
    <div class="table-title">
      <span class="blue-square"></span>
      <h3 class="title">专利信息</h3>
    </div>

    <!-- 专利信息表格 -->
    <table class="info-table">
      <thead>
        <tr>
          <th>专利名称</th>
          <td colspan="3">{{ patentData.patentName }}</td>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>申请（专利权）人</th>
          <td>{{ patentData.applicant }}</td>
          <th>发明人</th>
          <td>{{ patentData.inventor }}</td>
        </tr>
        <tr>
          <th>申请日</th>
          <td>{{ patentData.applicationDate }}</td>
          <th>预估到期</th>
          <td>{{ patentData.expiryDate }}</td>
        </tr>
        <tr>
          <th>申请号</th>
          <td>{{ patentData.applicationNumber }}</td>
          <th>申请公布号</th>
          <td>{{ patentData.publicationNumber }}</td>
        </tr>
        <tr>
          <th>授权公告号</th>
          <td>{{ patentData.authorizationNumber }}</td>
          <th>优先权号</th>
          <td>{{ patentData.priorityNumber || '—' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "PatentInfoTable",
  props: {
    patentData: {
      type: Object,
      required: true,
      default: () => ({
        patentName: "",
        applicant: "",
        inventor: "",
        applicationDate: "",
        expiryDate: "",
        applicationNumber: "",
        publicationNumber: "",
        authorizationNumber: "",
        priorityNumber: "",
      }),
    },
  },
};
</script>

<style scoped>
/* 容器样式 */
.patent-info-table {
  font-family: Arial, sans-serif;
  margin: 20px auto;
  width: 800px;
  background-color: #fff;
  padding: 20px;
}

/* 标题样式 */
.table-title {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.blue-square {
  width: 8px;
  height: 8px;
  background-color: #007bff;
  margin-right: 8px;
  border-radius: 2px;
}

.title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

/* 表格样式 */
.info-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #333;
}

.info-table th {
  background-color: #f5f5f5;
  text-align: center;
  padding: 10px;
  border: 1px solid #eaeaea;
  font-weight: 300;
}

.info-table td {
  padding: 10px;
  border: 1px solid #eaeaea;
  vertical-align: middle;
   text-align: center;
   font-weight: 300;
}

.info-table tbody tr:nth-child(odd) td {
  background-color: #fafafa;
}
</style>
