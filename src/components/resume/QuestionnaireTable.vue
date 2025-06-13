<template>
  <div class="table-container">
    <el-table
      :data="data"
      border
      style="width: 100%; text-align: center;"
    >
      <!-- 问卷名称 -->
      <el-table-column
        prop="name"
        label="问卷名称"
        align="center"
      >
      </el-table-column>

      <!-- 结束时间 -->
      <el-table-column
        prop="endDate"
        label="结束时间"
        align="center"
      >
      </el-table-column>

      <!-- 联系人 -->
      <el-table-column
        prop="contactPerson"
        label="联系人"
        align="center"
      >
        <template #default="scope">
          <span>{{ scope.row.contactPerson || '—' }}</span>
        </template>
      </el-table-column>

      <!-- 联系方式 -->
      <el-table-column
        prop="contactPhone"
        label="联系方式"
        align="center"
      >
      </el-table-column>

      <!-- 得分 -->
      <el-table-column
        prop="score"
        label="得分"
        align="center"
      >
        <template #default="scope">
          <span v-if="scope.row.score !== null">
            <span>{{ scope.row.score }}</span>
            <i
              class="el-icon-warning"
              style="color: #f90; cursor: pointer; margin-left: 5px;"
              @click="openScoreDialog(scope.row)"
            ></i>
          </span>
          <span v-else>—</span>
        </template>
      </el-table-column>

      <!-- 操作 -->
      <el-table-column
        label="操作"
        align="center"
      >
        <template #default="scope">
          <el-button type="text" @click="$emit('onAction', scope.row.id)">
            开始测评
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 自定义得分说明弹出框 -->
    <el-dialog
      title="得分说明"
      :visible.sync="scoreDialogVisible"
      width="500px"
      class="score-dialog"
    >
      <div v-if="selectedRow">
        <ul>
            <li>一级（20-40分）：</li>
          <li>开展了基础业务流程梳理和数据规范化管理，并进行了信息技术简单应用。</li>
          <li>二级（40-60分）：</li>
          <li>利用信息技术手段或管理工具实现了单一业务数字化管理</li>
          <li>三级（60-80分）：</li>
          <li>应用信息系统及数字化技术进行数据分析，实现全部主营业务数字化管控。</li>
          <li>四级（80分以上）：</li>
          <li>利用全业务链数据集成分析，实现数据驱动的业务协同与智能决策。</li>
        </ul>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="scoreDialogVisible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "QuestionnaireTable",
  props: {
    data: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      scoreDialogVisible: false, // 控制得分弹出框显示
      selectedRow: null, // 当前点击的行
    };
  },
  methods: {
    openScoreDialog(row) {
      this.selectedRow = row; // 保存当前行数据
      this.scoreDialogVisible = true; // 打开弹出框
    },
  },
};
</script>

<style scoped>
.table-container {
  margin: 20px;
}

.el-table .cell {
  text-align: center; /* 表格内容居中 */
}

.el-icon-warning {
  font-size: 16px; /* 黄色问号图标大小 */
}

.score-dialog {
  text-align: left;
  font-size: 14px;
}

.dialog-footer {
  text-align: right;
}
</style>
