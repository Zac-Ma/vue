<template>
  <div class="requirement-info">
    <!-- 标题部分 -->
    <div class="title">
      <div class="icon"></div>
      <span>需求信息</span>
    </div>

    <!-- 表单部分 -->
    <el-form
      :model="form"
      :rules="rules"
      ref="requirementForm"
      label-width="120px"
      class="requirement-form"
    >
      <!-- 第一行 -->
      <div class="form-row">
        <el-form-item label="企业名称" prop="companyName" class="form-item">
          <el-select v-model="form.companyName" placeholder="请选择企业">
            <el-option
              v-for="company in companies"
              :key="company.value"
              :label="company.label"
              :value="company.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="统一信用代码" prop="creditCode" class="form-item">
          <el-input v-model="form.creditCode" disabled />
        </el-form-item>
      </div>

      <!-- 第二行 -->
      <div class="form-row">
        <el-form-item label="联系人" prop="contact" class="form-item">
          <el-input v-model="form.contact" placeholder="请输入联系人姓名" />
        </el-form-item>
        <el-form-item label="联系电话" prop="contactPhone" class="form-item">
          <el-input v-model="form.contactPhone" placeholder="请输入联系人电话" />
        </el-form-item>
      </div>

      <!-- 第三行 -->
      <div class="form-row">
        <el-form-item label="所属行业" prop="industry" class="form-item">
          <el-select v-model="form.industry" placeholder="请选择所属行业">
            <el-option label="农、林、牧、渔业" value="agriculture" />
            <el-option label="工业" value="industry" />
            <el-option label="服务业" value="services" />
          </el-select>
        </el-form-item>
        <el-form-item label="项目名称" prop="projectName" class="form-item">
          <el-input v-model="form.projectName" placeholder="请输入项目名称" />
        </el-form-item>
      </div>

      <!-- 数字化需求 -->
      <el-form-item label="数字化需求" prop="digitalDemand" class="textarea-item">
        <el-input
          type="textarea"
          v-model="form.digitalDemand"
          placeholder="请输入具体需求描述"
          class="custom-textarea"
        />
      </el-form-item>

      <!-- 智能化需求 -->
      <el-form-item label="智能化需求" prop="intelligentDemand" class="textarea-item">
        <el-input
          type="textarea"
          v-model="form.intelligentDemand"
          placeholder="请输入具体需求描述"
          class="custom-textarea"
        />
      </el-form-item>

      <!-- 绿色化需求 -->
      <el-form-item label="绿色化需求" prop="greenDemand" class="textarea-item">
        <el-input
          type="textarea"
          v-model="form.greenDemand"
          placeholder="请输入具体需求描述"
          class="custom-textarea"
        />
      </el-form-item>

      <!-- 融资需求 -->
      <el-form-item label="融资需求" prop="financingDemand" class="textarea-item">
        <el-input
          type="textarea"
          v-model="form.financingDemand"
          placeholder="请输入具体需求描述"
          class="custom-textarea"
        />
      </el-form-item>

      <!-- 按钮部分 -->
      <el-form-item>
        <div class="form-actions">
          <el-button style="width: 150px;" @click="$emit('back')">返回</el-button>
          <el-button style="width: 150px;" type="primary" @click="handleSubmit">立刻提交</el-button>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { providerSubmit } from '@/api/job/jobsearch';
export default {
  name: "RequirementForm",
  props: {
    companies: {
      type: Array,
      required: true,
    },
    defaultCreditCode: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      form: {
        companyName: "",
        creditCode: this.defaultCreditCode,
        contact: "",
        contactPhone: "",
        industry: "",
        projectName: "",
        digitalDemand: "",
        intelligentDemand: "",
        greenDemand: "",
        financingDemand: "",
      },
      rules: {
        companyName: [{ required: true, message: "请选择企业名称", trigger: "change" }],
        contact: [{ required: true, message: "请输入联系人姓名", trigger: "blur" }],
        contactPhone: [
          { required: true, message: "请输入联系电话", trigger: "blur" },
          { pattern: /^1[3-9]\d{9}$/, message: "请输入正确的手机号码", trigger: "blur" },
        ],
        industry: [{ required: true, message: "请选择所属行业", trigger: "change" }],
        projectName: [{ required: true, message: "请输入项目名称", trigger: "blur" }],
        digitalDemand: [{ required: true, message: "请输入数字化需求", trigger: "blur" }],
      },
    };
  },
  methods: {
    handleSubmit() {
      this.$refs.requirementForm.validate((valid) => {
        if (valid) {
          providerSubmit(this.form)
          .then( res =>{
            if(res.code === 200){
              this.$message.success("表单提交成功！");
            }
            else{
              this.$message.error("表单提交失败！");
            }
          })
          
        } else {
          this.$message.error("请完善表单信息！");
        }
      });
    },
  },
};
</script>

<style scoped>
.requirement-info {
  font-family: Arial, sans-serif;
  background-color: #fff;
  max-width: 800px;
  margin: 20px auto;
}

.title {
  display: flex;
  align-items: center;
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
}

.icon {
  width: 8px;
  height: 8px;
  background-color: #007bff;
  margin-right: 20px;
}

.form-row {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.form-item {
  flex: 1;
}

.el-form-item {
  margin-bottom: 20px;
}

.custom-textarea .el-textarea__inner {
  /* height: 200px; */
  resize: none;
  font-size: 14px;
  line-height: 1.5;
}

.form-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>
