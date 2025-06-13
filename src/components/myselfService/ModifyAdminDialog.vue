<template>
  <el-dialog
    title="修改管理员"
    :visible.sync="visible"
    width="600px"
    @close="resetDialog"
  >
    <!-- 显示管理员信息 -->
    <el-form :model="adminData" label-width="80px">
      <el-form-item label="账号">
        <el-input v-model="adminData.account" disabled />
      </el-form-item>
      <el-form-item label="姓名">
        <el-input v-model="adminData.name" disabled />
      </el-form-item>
      <el-form-item label="手机号">
        <el-input v-model="adminData.phone" disabled />
      </el-form-item>
    </el-form>

    <!-- 角色选择 -->
    <el-form :model="adminData" label-width="80px">
      <el-form-item label="设置角色">
        <el-select v-model="adminData.role" placeholder="请选择角色">
          <el-option
            v-for="role in roles"
            :key="role.value"
            :label="role.label"
            :value="role.value"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>

    <!-- 角色权限说明 -->
    <div class="role-description">
      <p>企业主管：<span>不可使用账号管理模块</span></p>
      <p>企业人事：<span>可以使用岗位管理 / 应聘记录 / 数据填报</span></p>
      <p>企业行政：<span>可以使用数据填报 / 合作对接 / 企业难题</span></p>
    </div>

    <!-- 底部按钮 -->
    <div slot="footer" class="dialog-footer">
      <el-button @click="closeDialog" class="cancel-button">关闭</el-button>
      <el-button
        type="primary"
        @click="saveAdmin"
        :disabled="!isSaveEnabled"
        class="save-button"
      >
        保存
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: "ModifyAdminDialog",
  props: {
    visible: {
      type: Boolean,
      required: true,
    },
    admin: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      adminData: {
        account: "", // 账号
        name: "", // 姓名
        phone: "", // 手机号
        role: "", // 角色
        
      },
       roles: [
        { value: "2", label: "企业主管" },
        { value: "3", label: "企业人事" },
        { value: "4", label: "企业行政" },
      ],
    };
  },
  computed: {
    isSaveEnabled() {
      return this.adminData.role; // 保存按钮只有选择角色后才可用
    },
  },
  watch: {
    // 当父组件传入的 admin 数据变化时，更新弹窗数据
    admin: {
      immediate: true,
      handler(newAdmin) {
        this.adminData = { ...newAdmin };
      },
    },
  },
  methods: {
    saveAdmin() {
      const updatedAdmin = this.adminData ;

      // 模拟保存操作或调用接口
      this.$emit("saveAdmin", updatedAdmin);
      this.closeDialog();
    },
    closeDialog() {
      this.$emit("update:visible", false);
    },
    resetDialog() {
      this.adminData = {
        account: "",
        name: "",
        phone: "",
        role: "",
      };
    },
  },
};
</script>

<style scoped>
.search-input {
  max-width: 400px;
  border: none;
  padding:0;
  box-shadow: none;
}
.role-description {
  font-size: 12px;
  color: red;
  margin-top: 20px;
  line-height: 1.6;
}

.role-description span {
  font-weight: bold;
}

.dialog-footer {
  text-align: right;
}

.cancel-button {
  color: #409eff;
  background-color: #f5f7fa;
  border: 1px solid #dcdfe6;
}

.cancel-button:hover {
  background-color: #409eff;
  color: white;
}

.save-button {
  background-color: #409eff;
  color: white;
}

.save-button:disabled {
  background-color: #c0c4cc;
  cursor: not-allowed;
}
</style>
