<template>
  <div class="user-company-status">
    <p class="company-status">
      <el-tag 
      :type="companyStatus === '已关联企业' ? 'success' : 'danger'" 
      plain>
      {{ companyStatus }}
    </el-tag>
    </p> 
    <div class="user-actions">
     
      <el-button  type="primary" size="small" @click="$emit('editProfile')">修改简历</el-button>
      <!-- <el-button type="default" size="small" @click="$emit('changePassword')">修改密码</el-button> -->
    </div>
  </div>
</template>

<script>
import Cookies from "js-cookie";
export default {
  name: "UserCompanyStatus",
  props: {
    companyStatus: {
      type: String,
      default: "未关联企业",
    },
  },

  data() {
    return{
      creditCode:Cookies.get('creditCode')
    }
  },
};
</script>

<style scoped>
.user-company-status {
    position: relative;
  text-align: center;
  flex: 1;
}

.company-status {
  margin-bottom: 10px;
}

.user-actions {
  display: flex;
  gap: 0px;
  justify-content: center;
  margin-top: 60px;
}

.el-button {
  border-radius: 6px;
}

.el-tag{
    position: absolute;
    right:-40px;
}
</style>
