<template>
  <el-dialog
    :visible.sync="dialogVisible"
    width="700px"
    class="custom-dialog"
    :close-on-click-modal="false"
    :show-close="false"
  >
    <!-- 标题 -->
    <div class="dialog-title">记录信息</div>

    <!-- 显示记录详情 -->
    <div class="dialog-content">
      <table class="info-table">
        <tbody>
          <tr>
            <th class="fixed-width">名称</th>
            <td colspan="3">{{ recordData.companyName || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">类型</th>
            <td>{{ recordData.creditCode || '-' }}</td>
            <th class="fixed-width">诉求类型</th>
            <td>{{ recordData.requestType || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">姓名</th>
            <td>{{ recordData.contact || '-' }}</td>
            <th class="fixed-width">联系电话</th>
            <td>{{ recordData.hotline || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">困难描述</th>
            <td colspan="3">{{ recordData.problemDescription || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">期望目标</th>
            <td colspan="3">{{ recordData.expectedGoal || '-' }}</td>
          </tr>
          <tr>
            <th class="fixed-width">处理状态</th>
            <td>{{ recordData.responseStatus || '-' }}</td>
            <th class="fixed-width">回复内容</th>
            <td>{{ recordData.responseContent || '-' }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 底部按钮 -->
    <div slot="footer" class="dialog-footer">
      <el-button class="close-btn" @click="closeDialog">关闭</el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  props: {
    recordData: {
      type: Object,
      required: true,
    },
    value: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dialogVisible: this.value,  // 控制弹框的显示
    };
  },
  watch: {
    value(val) {
      this.dialogVisible = val;
    },
  },
  methods: {
    // 关闭弹框
    closeDialog() {
      this.dialogVisible = false;
      this.$emit('input', this.dialogVisible);  // 更新父组件的 v-model
    },
  },
};
</script>

<style scoped>
/* 自定义弹框样式 */
.custom-dialog {
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

/* 标题样式 */
.dialog-title {
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 15px;
  color: #333;
}

/* 表格样式 */
.info-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #333;
}

.info-table th,
.info-table td {
  padding: 12px;
  border: 1px solid #eaeaea;
  text-align: center;
}

.fixed-width {
  width: 25%;
  background-color: #f8f8f8;
  font-weight: 500;
}

.info-table td[colspan="3"] {
  text-align: left;
}

/* 加载中提示 */
.loading-text {
  text-align: center;
  font-size: 16px;
  padding: 20px;
  color: #666;
}

/* 底部按钮 */
.dialog-footer {
  text-align: center;
  padding: 15px 0;
}

.close-btn {
  background-color: #007bff;
  color: white;
  border-radius: 5px;
  font-size: 16px;
  padding: 10px 20px;
  border: none;
  transition: background-color 0.3s ease;
}

.close-btn:hover {
  background-color: #0056b3;
}
</style>
