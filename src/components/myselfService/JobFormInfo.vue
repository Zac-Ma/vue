<template>
  <div class="form-container">
    <!-- 表单部分 -->
    <el-form :model="formData" ref="formData" label-width="120px" class="job-form">
      <!-- 职位介绍部分 -->
      <el-form-item label="职位介绍">
        <el-input type="textarea" v-model="formData.jobDescription" placeholder="请输入职位介绍"></el-input>
      </el-form-item>

      <!-- 企业介绍部分 -->
      <el-form-item label="企业介绍">
        <el-input type="textarea" v-model="formData.companyDescription" placeholder="请输入企业介绍"></el-input>
      </el-form-item>

      <!-- 操作按钮 -->
      <el-form-item>
        <el-button @click="handleBack" style="margin-right: 20px">返回</el-button>
        <el-button type="primary" @click="handleSubmit">保存提交</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
export default {
  props: {
    description: {
      type: String,
      required: true
    },
    companyIntroduction: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      formData: {
        description: this.description, // 从父组件传递过来的数据
        companyIntroduction: this.companyIntroduction, // 从父组件传递过来的数据
        jobDescription: this.description, // 将 jobDescription 绑定到 formData
        companyDescription: this.companyIntroduction // 将 companyDescription 绑定到 formData
      }
    };
  },
  methods: {
    handleBack() {
      this.$emit('back'); // 向父组件发送返回事件
    },
    handleSubmit() {
      this.$emit('submit', this.formData); // 向父组件发送提交事件，并传递表单数据
    }
  }
};
</script>


<style scoped>
.form-container {
  max-width: 800px;
  margin: 0 auto;
}

.el-form-item {
  margin-bottom: 20px;
}
</style>
