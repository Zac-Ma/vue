<template>
  <div class="expert-info-table">
    <!-- 标题 -->
    <div class="table-title">
      <span class="blue-square"></span>
      <h3 class="title">专家信息</h3>
    </div>

    <!-- 专家信息表格 -->
    <table class="info-table">
      <tbody>
        <tr>
          <th>专家姓名</th>
          <td>{{ expertData.name }}</td>
          <th>专家年龄</th>
          <td>{{ expertData.age }}</td>
        </tr>
        <tr>
          <th>技术职称</th>
          <td>{{ expertData.title }}</td>
          <th>职称类别</th>
          <td>{{ expertData.rank }}</td>
        </tr>
        <tr>
          <th>毕业院校</th>
          <td>{{ expertData.university }}</td>
          <th>学历信息</th>
          <td>{{ expertData.education }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "ExpertInfoTable",
  props: {
    expertData: {
      type: Object,
      required: true,
      default: () => ({
        name: "",
        age: "",
        title: "",
        rank: "",
        university: "",
        education: "",
      }),
    },
  },
};
</script>

<style scoped>
.expert-info-table {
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
  width: 25%;
  font-weight: 300;
}

.info-table td {
  padding: 10px;
  border: 1px solid #eaeaea;
  vertical-align: middle;
  text-align: center;
  width: 25%;
}
</style>
