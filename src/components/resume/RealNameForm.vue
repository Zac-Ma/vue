<template>
  <div class="form-container">
    <div class="title-container">
      <!-- 蓝色小方块 -->
      <div class="blue-square"></div>
      <h2>实名信息</h2>
    </div>

    <!-- 表单组件 -->
    <el-form :model="form" label-width="120px" class="real-name-form">
      <!-- 第一行：姓名和身份证号 -->
      <div class="row">
        <el-form-item label="真实姓名" class="form-item-half">
          <el-input v-model="form.userName" placeholder="请输入您的真实姓名" class="input-no-border"/>
        </el-form-item>
        <el-form-item label="身份证号" class="form-item-half">
          <el-input v-model="form.idCard" placeholder="请输入身份证号" class="input-no-border"/>
        </el-form-item>
      </div>

      <!-- 第二行：性别和出生年月 -->
      <div class="row">
        <el-form-item label="性别" class="form-item-half">
          <el-select v-model="form.gender" placeholder="请选择性别" class="input-no-border">
            <el-option label="男" value="男" />
            <el-option label="女" value="女" />
          </el-select>
        </el-form-item>
        <el-form-item label="出生年月" class="form-item-half">
          <el-date-picker
            v-model="form.birthDate"
            type="month"
            placeholder="请选择出生年月"
            format="yyyy-MM"
            value-format="yyyy-MM"
            class="input-no-border"
          />
        </el-form-item>
      </div>
    </el-form>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { getPerson } from "@/api/myselfService/getlist"

export default {
  name: 'RealNameForm',
  data() {
    return {
      form: {
        userName: '',  // 真实姓名
        gender: '',    // 性别
        idCard: '',    // 身份证号
        birthDate: ''  // 出生年月
      },
      jobSeekerId: null,
    };
  },
  mounted(){
    const id = Cookies.get('userId')
    getPerson(id)
    .then((res)=>{
      this.jobSeekerId = res.data.jobSeekerId
      this.form = {
        userName: res.data.userName, 
        gender: res.data.sex,    
        idCard: res.data.identityCardNumber,    
        birthDate: res.data.birth
      }
      
    })
    .catch((err)=>{
      console.log("数据请求失败",err);
    })
  },
};
</script>






<style scoped>
.form-container {
  max-width: 800px;
  margin: 20px auto;
  background-color: #fff;
}

.title-container {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
}

.blue-square {
  width: 10px;
  height: 10px;
  background-color: #409eff;
  margin-right: 20px;
}

h2 {
  font-size: 16px;
  color: #333;
}

.el-form-item label {
  color: #333;
  font-size: 16px;
}
.el-form-item{
    margin-bottom: 0
}

.el-input,
.el-select,
.el-date-picker {
  width: 100%;
  font-size: 16px;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #dcdfe6;
  background-color: transparent; /* 去除背景色 */
}

.input-no-border {
  border: none; /* 去除输入框外部边框 */
}

.el-input::placeholder,
.el-select::placeholder,
.el-date-picker::placeholder {
  color: #999;
}

/* 样式：分成两行 */
.row {
  display: flex;
  justify-content: space-between;
}

.form-item-half {
  width: 48%;  /* 每个表单项占据父容器的一半宽度 */
}
</style>
