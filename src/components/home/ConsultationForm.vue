<template>
  <div class="consultation-form">
    <!-- 标题 -->
    <div class="header">
      <div class="title-icon"></div>
      <h2>咨询信息</h2>
    </div>

    <!-- 表单部分 -->
    <el-form :model="formData" :rules="rules" ref="consultationForm" label-width="120px">
      <!-- 意向机构 -->
      <el-form-item label="意向机构：">
        <el-checkbox-group v-model="formData.intentTrain">
          <el-checkbox
            v-for="(item, index) in institutions"
            :key="index"
            :label="item"
            >{{ item }}</el-checkbox
          >
        </el-checkbox-group>
      </el-form-item>

      <!-- 主体类型 -->
      <el-form-item label="主体类型：">
        <el-radio-group v-model="formData.themeType">
          <el-radio label="企业">企业</el-radio>
          <el-radio label="个人">个人</el-radio>
        </el-radio-group>
      </el-form-item>

      <!-- 主体名称 & 计划培训人数 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="主体名称：" prop="themeName">
            <el-input v-model="formData.themeName" placeholder="请输入单位名称"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="计划培训人数：" prop="planTrainNum">
            <el-input v-model="formData.planTrainNum" placeholder="请输入团队人数"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 负责人 & 联系电话 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="负责人：" prop="contact">
            <el-input v-model="formData.contact" placeholder="请输入负责人姓名"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="联系电话：" prop="hotline">
            <el-input v-model="formData.hotline" placeholder="请输入负责人电话"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 培训需求 -->
      <el-form-item label="培训需求：" prop="trainNeed">
        <el-input
          v-model="formData.trainNeed"
          type="textarea"
          rows="4"
          placeholder="例如：一次新支付200万专利许可费用，每年再付50万共5年"
        ></el-input>
      </el-form-item>

      <!-- 按钮 -->
      <div class="form-actions">
        <el-button @click="handleReset" style="width:150px">返回</el-button>
        <el-button type="primary" @click="handleSubmit" style="width:150px">立刻提交</el-button>
      </div>
    </el-form>
  </div>
</template>

<script>
import Cookies from "js-cookie";
export default {
  name: "ConsultationForm",
  props: {
    // 意向机构数据从父组件传递
    institutions: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      // 表单数据
      formData: {
        intentTrain: [],
        themeType: "",
        themeName: "",
        planTrainNum: "",
        contact: "",
        hotline: "",
        trainNeed: "",
        createBy:Cookies.get('userName'),
      },
      // 表单验证规则
      rules: {
        themeName: [{ required: true, message: "请输入单位名称", trigger: "blur" }],
        planTrainNum: [{ required: true, message: "请输入计划培训人数", trigger: "blur" }],
        contact: [{ required: true, message: "请输入负责人姓名", trigger: "blur" }],
        hotline: [
          { required: true, message: "请输入联系电话", trigger: "blur" },
          { pattern: /^[0-9]{11}$/, message: "请输入有效的手机号", trigger: "blur" },
        ],
        trainNeed: [{ required: true, message: "请输入培训需求", trigger: "blur" }],
      },
    };
  },
  methods: {
    handleSubmit() {
      // 提交表单
      this.$refs.consultationForm.validate((valid) => {
        if (valid) {
          // 通知父组件提交成功，并传递表单数据
          this.$emit("submit", this.formData);
        } else {
          this.$message.error("请填写完整表单内容！");
        }
      });
    },
    handleReset() {
      this.$router.go(-1);
    },
  },
};
</script>

<style scoped>
.consultation-form {
  max-width: 800px;
  margin: 30px auto;
}

.header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.title-icon {
  width: 8px;
  height: 10px;
  background-color: #007bff;
  margin-right: 20px;
}

h2 {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.form-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 50px;
}

.el-form-item {
  margin-bottom: 15px;
}
</style>
