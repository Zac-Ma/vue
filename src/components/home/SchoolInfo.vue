<template>
  <div class="school-info-list">
    <!-- 动态生成每个信息块 -->
    <div
      v-for="(item, index) in schoolList"
      :key="index"
      class="school-info"
    >
      <!-- 标题部分 -->
      <div class="header">
        <div class="title">
          <div class="title-icon"></div>
          <h2>{{ item.schoolTitle }}</h2>
        </div>
        <el-button
          type="primary"
          size="medium"
          class="inquiry-button"
          @click="handleInquiry(item.schoolTitle)"
        >
          培训咨询
        </el-button>
      </div>

      <!-- 表格部分 -->
      <el-table :data="item.tableData" border style="width: 100%" :show-header="false">
        <el-table-column
          prop="label"
          width="200"
          class-name="table-label"
        ></el-table-column>
        <el-table-column prop="value" class-name="table-value"></el-table-column>
      </el-table>

      <!-- 描述部分 -->
      <div class="description">
        <p>{{ item.description }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SchoolInfoList",
  props: {
    // 列表数据，每一项表示一个学校
    schoolList: {
      type: Array,
      required: true,
    },
  },
  methods: {
    handleInquiry() {
      this.$router.push("/consult");
    },
  },
};
</script>

<style scoped>
.school-info-list {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

.school-info {
  background-color: #fff;
  border: 1px solid #eaeaea;
  border-radius: 10px;
  margin-bottom: 20px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.title {
  display: flex;
  align-items: center;
}

.title-icon {
  width: 8px;
  height: 14px;
  background-color: #007bff;
  border-radius: 2px;
  margin-right: 20px;
}

h2 {
  font-size: 22px;
  font-weight: bold;
  margin: 0;
  color: #333;
}

.inquiry-button {
  margin-left: auto;
}

.el-table {
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 20px;
}

.table-label {
  font-weight: bold;
  background-color: #f9f9f9;
  text-align: center;
}

.table-value {
  color: #666;
  text-align: center;
}

.description {
  font-size: 16px;
  color: #444;
  line-height: 1.8;
  text-align: justify;
}
</style>
