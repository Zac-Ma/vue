<template>
  <el-dialog
    title="新增管理员"
    :visible.sync="visible"
    width="600px"
    @close="resetDialog"
  >
    <!-- 搜索框 -->
    <div class="search-section">
      <el-input
        v-model="searchInput"
        placeholder="请输入账号/手机号进行查找"
        class="search-input"
        clearable
      />
      <el-button type="primary" @click="searchAdmin" class="search-button">
        搜索
      </el-button>
    </div>

    <!-- 搜索结果 -->
    <el-form v-if="searchResult" :model="searchResult" label-width="80px">
      <el-form-item label="账号">
        <el-input v-model="searchResult.account" disabled />
      </el-form-item>
      <el-form-item label="姓名">
        <el-input v-model="searchResult.name" disabled />
      </el-form-item>
      <el-form-item label="手机号">
        <el-input v-model="searchResult.phone" disabled />
      </el-form-item>
    </el-form>

    <!-- 角色选择 -->
    <el-form :model="roleForm" label-width="80px">
      <el-form-item label="设置角色">
        <el-select v-model="roleForm.role" placeholder="请选择角色">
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

    <!-- 底部操作按钮 -->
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
import { 
 newManager,
 modifyManager
 } from "@/api/myselfService/getlist";
export default {
  name: "AddAdminDialog",
  props: {
    visible: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      searchInput: "", // 搜索输入框内容
      searchResult: null, // 搜索结果
      userId: "",
      roles: [
        { value: "2", label: "企业主管" },
        { value: "3", label: "企业人事" },
        { value: "4", label: "企业行政" },
      ],
      roleForm: {
        role: "", // 选中的角色
      },
    };
  },
  computed: {
    isSaveEnabled() {
      return this.searchResult && this.roleForm.role; // 保存按钮启用条件
    },
  },
  methods: {
    // 搜索管理员
    searchAdmin() {
      if (!this.searchInput) {
        this.$message.warning("请输入搜索内容");
        return;
      }
    //手机号搜索用户
    newManager(this.searchInput)
    .then((result) =>{
        this.userId = result.rows[0].userId
        this.searchResult = {
          account: result.rows[0].userName,
          name:result.rows[0].userName,
          phone: result.rows[0].phone,
        };

    })
    },

    // 保存管理员
    saveAdmin() {
      if (!this.isSaveEnabled) return;

      const newAdmin = {
        userId : this.userId,
        companyRole: this.roleForm.role,
      };

      modifyManager(newAdmin)
      .then((res) =>{
        if(res.code == 200){
            this.$message.success("管理员信息已保存");
        }
        else{
          Message.error(res.message || "保存失败！");
        }

      })
      .catch((err) =>{
        console.log("数据请求失败",err)
      })

      // 传递到父组件处理逻辑
      this.$emit("saveAdmin", newAdmin);

      // 显示保存成功提示
      

      // 重置弹窗
    //   this.resetDialog();
      this.closeDialog();
    },

    // 重置弹窗数据
    resetDialog() {
      this.searchInput = "";
      this.searchResult = null;
      this.roleForm.role = "";
    },

    // 关闭弹窗
    closeDialog() {
      this.$emit("update:visible", false); // 同步关闭弹窗
    },
  },
};
</script>

<style scoped>
.search-section {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}
.search-input {
  max-width: 400px;
  border: none;
  padding:0;
  box-shadow: none;
}


.search-input {
  flex: 1;
  margin-right: 10px;
}

.search-button {
  height: 36px;
  font-size: 14px;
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
