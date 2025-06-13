<template>
  <div class="application-form">
    <!-- 标题 -->
    <div class="form-title">
      <span class="blue-square"></span>
      <h3>申请信息</h3>
    </div>

    <!-- 表单内容 -->
    <form @submit.prevent="handleSubmit">

      <!-- 企业名称和统一信用代码 -->
      <div class="form-group">
        <label>企业名称：</label>
        <select v-model="formData.companyName" class="input-select">
          <option v-for="company in companies" :key="company" :value="company">
            {{ company }}
          </option>
        </select>
        <label class="right-label">统一信用代码：</label>
        <input
          type="text"
          class="input"
          v-model="formData.creditCode"
          disabled 
        />
      </div>

      <!-- 联系人和联系方式 -->
      <div class="form-group">
        <label>联系人：</label>
        <input
          type="text"
          class="input"
          placeholder="请输入联系人姓名"
          v-model="formData.contact"
        />
        <label class="right-label">联系电话：</label>
        <input
          type="text"
          class="input"
          placeholder="请输入联系人电话"
          v-model="formData.hotline"
        />
      </div>

      <div class="form-group">
        <label>合作方式：</label>
        <select v-model="formData.cooperationWay" class="input-select">
            <option value="咨询顾问">咨询顾问</option>
            <option value="项目合作">项目合作</option>
            <option value="联合开发">联合开发</option>
            <option value="股权合作">股权合作</option>
            <option value="其他方式">其他方式</option>
       
        </select>
        <label class="right-label">合作周期：</label>
        <div class="input-container">
        <input
            type="number"
            class="input"
            placeholder="请输入合作时长"
            v-model="formData.cooperationPeriod"
        />
        <span style ="font-size :14px">月</span>
        </div>
      </div>

      <!-- 合作内容 -->
      <div class="form-group">
        <label>合作内容：</label>
        <textarea
          class="textarea"
          placeholder="例如：合作研发物联网通用链接芯片"
          v-model="formData.cooperationContent"
        ></textarea>
      </div>

      <!-- 合作报酬 -->
      <div class="form-group">
        <label>合作报酬：</label>
        <textarea
          class="textarea"
          placeholder="例如：一次性支付200万专利许可费用，每年再付50万共5年"
          v-model="formData.cooperationReward"
        ></textarea>
      </div>

      <!-- 按钮 -->
      <div class="form-actions">
        <button type="button" class="button secondary" @click="handleBack">
          返回
        </button>
        <button type="submit" class="button primary">
          立刻提交
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import {getExpertCoperation} from "@/api/job/jobsearch";
export default {
  name: "ApplicationForm",
  props: {
  patentData: {
    type: Object,
    required: true  
  }
},
  data() {
    return {
      companies: [Cookies.get('companyName')],  // 示例公司列表
      formData: {
        companyName: Cookies.get('companyName'),  
        creditCode: Cookies.get('creditCode'),
        contactName: "",
        contactPhone: "",
        cooperationContent: "",
        cooperationReward: "",
      },
    };
  },
  methods: {
    handleSubmit() {
      const params = { 
        expertId:this.patentData.id,
        expertName:this.patentData.name, 
        ...this.formData 
    };
    console.log(params)
      getExpertCoperation(params)
      .then(res =>{
        if(res.code === 200){
           this.$message.success("操作成功");
        }else{
          Message.error(res.message || "保存失败！");
        }
      })
     
    },
    handleBack() {
      this.$router.go(-1);  // 返回上一页
    },
  },
};
</script>

<style scoped>
.application-form {
  font-family: Arial, sans-serif;
  width: 800px;
  margin: 20px auto;
  padding: 20px;
  background-color: #fff;
}

/* 标题样式 */
.form-title {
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

h3 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

/* 表单组样式 */
.form-group {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

label {
  font-size: 14px;
  color: #333;
  margin-right: 10px;
  font-weight: 300
}

.right-label {
  margin-left: 30px;
}

.input,
.textarea,
.input-select {
  flex: 1;
  padding: 8px;
  font-size: 14px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-right: 10px;
}

.textarea {
  height: 80px;
  resize: none;
}

/* 按钮样式 */
.form-actions {
  display: flex;
  justify-content: center; /* 居中按钮 */
  gap: 20px; /* 按钮之间的间距 */
  width: auto; /* 自动宽度 */
  margin: 10px auto;
}


.button {
    width: 180px;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

.button.primary {
  background-color: #007bff;
  color: #fff;
}

.button.primary:hover {
  background-color: #0056b3;
}

.button.secondary {
  background-color: #fff;
  color: #007bff;
  border: 1px solid #007bff
}


</style>
