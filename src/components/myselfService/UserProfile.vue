<template>
  <el-card class="user-profile-card">
    <div class="user-info-container">
      <!-- 用户信息模块 -->
      <UserInfo :userName="userName" :gender="gender" :age="age" :phone="phone" />

      <!-- 用户积分模块 -->
      <UserPoints :points="points" :todayPoints="todayPoints" />

      <!-- 实名认证模块 -->
      <UserVerification
        :realNameStatus="realNameStatus"
        :isRealNameVerified="isRealNameVerified"
        @verify="onVerifyRealName"
      />

      <!-- 未关联企业和按钮模块 -->
      <UserCompanyStatus
        :companyStatus="companyStatus"
        @editProfile="onEditProfile"
        @changePassword="onChangePassword"
      />

      <!-- 修改密码 -->
    <ChangePasswordDialog
      :visible.sync="dialogShow"
      :phone="phonePassword"
      :userId="userId"
      @submit="handleFormSubmit"
      @fetchPhone="fetchPhoneNumber"
    />

    </div>
  </el-card>
</template>

<script>
import { 
 getPhoneNumber
 } from "@/api/myselfService/getlist";
 import Cookies from "js-cookie";
import UserInfo from "@/components/myselfService/UserInfo.vue";
import UserPoints from "@/components/myselfService/UserPoints.vue";
import UserVerification from "@/components/myselfService/UserVerification.vue";
import UserCompanyStatus from "@/components/myselfService/UserCompanyStatus.vue";
import ChangePasswordDialog from '@/components/myselfService/ChangePasswordDialog.vue';

export default {
  name: "UserProfile",
  components: {
    UserInfo,
    UserPoints,
    UserVerification,
    UserCompanyStatus,
    ChangePasswordDialog
  },
  props: {
    userName: {
      type: String,
      default: "张俊",
    },
    gender: {
      type: String,
      default: "男",
    },
    age: {
      type: Number,
      default: 32,
    },
    phone: {
      type: String,
      default: "137******98",
    },
    points: {
      type: Number,
      default: 98,
    },
    todayPoints: {
      type: Number,
      default: 1,
    },
    realNameStatus: {
      type: String,
      default: "未实名",
    },
    isRealNameVerified: {
      type: Boolean,
      default: false,
    },
    companyStatus: {
      type: String,
      default: "未关联企业",
    },
  },

  data(){
       return{
        dialogShow:false,
        phonePassword:"",
        userId:"",
       }
    },


  methods: {
    onEditProfile() {
      this.$router.push("/resume/modify")
    },
    onChangePassword() {
     this.dialogShow = true;
     this.fetchPhone()
    },
    onVerifyRealName() {
      console.log("实名认证");
    },

    fetchPhoneNumber(){

    },

    //修改密码
    handleFormSubmit(form) {
      console.log("接收到的表单数据:", form);
    },

    //获取手机号码
   async fetchPhone(){
       const id = Cookies.get('userId')
       getPhoneNumber(id)
       .then(res => {
        this.phonePassword = res.rows[0].phone
        this.userId = res.rows[0].userId
      })
      .catch( res => {
        console.error("获取手机号失败:", res.message);
        this.phone = ""; // 获取失败时清空手机号
      })
    },


  },
};
</script>

<style scoped>

.user-profile-card {
  padding: 20px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  max-width: 800px;
  margin: -80px auto 5px;
}


.user-info-container {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap; 
  gap: 0px;
  
}


.user-info-container > *:nth-child(1)
{
    border-right: 1px solid #ddd;
    padding-right: 10px;
}


@media (max-width: 768px) {
  /* 中屏幕调整为一行2个 */
  .user-info-container > * {
    flex: 1 1 calc(50% - 20px);
  }
}

@media (max-width: 480px) {
  /* 小屏幕调整为一行1个 */
  .user-info-container > * {
    flex: 1 1 100%;
  }
}
</style>
