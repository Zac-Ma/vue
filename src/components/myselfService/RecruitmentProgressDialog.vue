<template>
  <el-dialog
    title="招聘进度管理"
    :visible.sync="dialogVisible"
    width="400px"
  >
    <el-form :model="form" label-width="120px">
      <!-- 计划招工 -->
      <el-form-item label="计划招工">
        <el-input-number 
          v-model="form.planHiring" 
          :min="0" 
          label="计划招工数量" 
          :step="1"
          :precision="0"
        />
      </el-form-item>

      <!-- 已招聘人数 -->
      <el-form-item label="已招聘人数">
        <el-input-number 
          v-model="form.hiredPeople" 
          :min="0" 
          label="已招聘人数"
          :step="1"
          :precision="0"
        />
      </el-form-item>

      <el-form-item>
        <span style="color: red; font-size: 12px;">
          注意：设置已招聘人数 > 计划招工，则岗位代表招聘结束，将不再网站对外展示
        </span>
      </el-form-item>
    </el-form>

    <div slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">关闭</el-button>
      <el-button type="primary" @click="saveData">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  props: {
    alreadyNum: {
      type: String,
      required: true
    },
    needSum: {
      type: String,
      required: true
    },
  },
  data() {
    return {
      dialogVisible: false,  // 控制弹窗显示与隐藏
      form: {
        planHiring: 0,  // 默认计划招工数量
        hiredPeople: 0,  // 默认已招聘人数
      },
    };
  },
  watch: {
    // 监听父组件传递的数据变化
    alreadyNum(newVal) {
      this.form.planHiring = Number(newVal);  // 转换为数字并更新表单数据
    },
    needSum(newVal) {
      this.form.hiredPeople = Number(newVal);  // 转换为数字并更新表单数据
    },
  },
  methods: {
    closeDialog() {
      this.dialogVisible = false;  // 关闭弹窗
      this.$emit("close");  // 触发父组件的关闭事件
    },
    saveData() {
      // 如果已招聘人数超过计划招工，弹出提示
      if (this.form.hiredPeople > this.form.planHiring) {
        this.$message.error('已招聘人数不能大于计划招工数量！');
        return;
      }
      this.$emit("save", this.form);  // 触发父组件的保存事件，传递表单数据
      this.dialogVisible = false;  // 关闭弹窗
    },
  },
  created() {
    // 确保传递的值被正确初始化
    this.form.planHiring = Number(this.alreadyNum);
    this.form.hiredPeople = Number(this.needSum);
  }
};
</script>

<style scoped>
.dialog-footer {
  display: flex;
  justify-content: flex-end;
}
</style>
