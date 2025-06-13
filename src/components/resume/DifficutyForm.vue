<template>
  <div class="application-form">
    <!-- 标题部分 -->
    <div class="table-header">
      <div class="indicator"></div>
      <span>申请信息</span>
    </div>
    
    <!-- 表单 -->
    <el-form :model="form" :rules="rules" ref="applicationForm" label-width="120px">
      
      <!-- 主体类型 -->
      <el-row :gutter="20" class="form-row">
        <el-col :span="24">
          <el-form-item label="主体类型" prop="subjectType">
            <el-radio-group v-model="form.subjectType">
              <el-radio label="个人">个人</el-radio>
              <el-radio label="团队">团队</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 基础信息 -->
      <el-row :gutter="20" class="form-row">
        <el-col :span="12">
          <el-form-item label="主体名称" prop="individualContact">
            <el-input v-model="form.individualContact" placeholder="请输入主体名称" />
          </el-form-item>
        </el-col>
        
        <el-col :span="12">
          <!-- 个人时为联系电话，团队时为团队人数 -->
          <el-form-item v-if="form.subjectType === '个人'" label="联系电话" prop="individualHotline">
            <el-input v-model="form.individualHotline" placeholder="请输入联系电话" />
          </el-form-item>
          <el-form-item v-if="form.subjectType === '团队'" label="团队人数" prop="teamPeopleNum">
            <el-input v-model="form.teamPeopleNum" placeholder="请输入团队人数" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20" class="form-row">
        <el-col :span="12">
          <!-- 个人时为专业领域，团队时为负责人 -->
          <el-form-item v-if="form.subjectType === '个人'" label="专业领域" prop="individualProfessionalField">
            <el-input v-model="form.individualProfessionalField" placeholder="请输入专业领域" />
          </el-form-item>
          <el-form-item v-if="form.subjectType === '团队'" label="负责人" prop="teamResponsibleContact">
            <el-input v-model="form.teamResponsibleContact" placeholder="请输入负责人姓名" />
          </el-form-item>
        </el-col>
        
        <el-col :span="12">
          <!-- 个人时为工作单位，团队时为联系电话 -->
          <el-form-item v-if="form.subjectType === '个人'" label="工作单位" prop="individualWorkUnit">
            <el-input v-model="form.individualWorkUnit" placeholder="请输入工作单位" />
          </el-form-item>
          <el-form-item v-if="form.subjectType === '团队'" label="联系电话" prop="individualHotline">
            <el-input v-model="form.individualHotline" placeholder="请输入联系电话" />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 方案描述 -->
      <el-row class="form-row">
        <el-col :span="24">
          <el-form-item label="方案描述" prop="solutionDescription">
            <el-input
              type="textarea"
              v-model="form.solutionDescription"
              placeholder="例如：一次性支付200万专利许可费用，每年再付50万共5年"
              rows="4"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 文件上传 -->
      <el-row class="form-row">
        <el-col :span="24">
          <el-form-item label="方案附件" prop="solutionAttachment">
            <el-upload
              class="upload-demo"
              action="#"
              :file-list="fileList"
              :on-remove="handleRemove"
              :limit="1"
              :auto-upload="false"
              :before-upload="validateFile"
              :on-change="handleFileChange"
            >
              <el-button type="primary">选择文件</el-button>
            </el-upload>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 按钮 -->
      <el-row justify="center" class="form-buttons" style="text-align: center; margin-bottom:50px">
        <el-button @click="handleBack" style="width:150px">返回</el-button>
        <el-button type="primary" style="width:150px" @click="handleSubmit">立刻提交</el-button>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { consultations, uploadfile } from "@/api/job/jobsearch";
import Cookies from "js-cookie";

export default {
  name: "ApplicationForm",
  props: {
    formdData: {
      type: Object,
    },
  },
  data() {
    return {
      form: {
        subjectType: "个人",
        individualContact: "",
        individualHotline: "",
        individualProfessionalField: "",
        individualWorkUnit: "",
        solutionDescription: "",
        solutionAttachment: null,
        teamPeopleNum: "",
        teamResponsibleContact: "",
        creditCode: this.formdData.creditCode || "",
        companyName: this.formdData.name || "",
        deadline: this.formdData.deadline || "",
        submitTime: this.formdData.createTime || "",
        fileName: '',
        createBy: Cookies.get('userName') || '',
      },
      rules: {
        subjectType: [{ required: true, message: "请选择主体类型", trigger: "change" }],
        individualContact: [{ required: true, message: "请输入主体名称", trigger: "blur" }],
        individualHotline: [
          { required: true, message: "请输入联系电话", trigger: "blur" },
          { pattern: /^1[3-9]\d{9}$/, message: "请输入正确的手机号", trigger: "blur" },
        ],
        individualProfessionalField: [{ required: true, message: "请输入专业领域", trigger: "blur" }],
        individualWorkUnit: [{ required: true, message: "请输入工作单位", trigger: "blur" }],
        solutionDescription: [{ required: true, message: "请输入方案描述", trigger: "blur" }],
        solutionAttachment: [
          {
            validator: (rule, value, callback) => {
              if (!this.form.solutionAttachment) {
                callback(new Error("请上传方案附件"));
              } else {
                callback();
              }
            },
            trigger: "change",
          },
        ],
        teamPeopleNum: [{ required: true, message: "请输入团队人数", trigger: "blur" }],
        teamResponsibleContact: [{ required: true, message: "请输入负责人", trigger: "blur" }],
      },
      fileList: [],
    };
  },
  watch: {
    "form.subjectType": function (newType) {
      if (newType === "个人") {
        this.form.individualContact = "";
        this.form.teamPeopleNum = "";
        this.form.teamResponsibleContact = "";
      } else if (newType === "团队") {
        this.form.individualContact = "";
        this.form.individualHotline = "";
        this.form.individualProfessionalField = "";
        this.form.individualWorkUnit = "";
      }
    },
  },
  methods: {
    handleSubmit() {
      // console.log("提交前的 solutionAttachment:", this.form.solutionAttachment);
      this.$refs.applicationForm.validate((valid) => {
        if (valid) {
          if (this.form.solutionAttachment instanceof File) {
            const formData = new FormData();
            formData.append("file", this.form.solutionAttachment);

           uploadfile(formData).then((uploadResponse) => {
  
            if (uploadResponse.code == 200) {
            
              if (uploadResponse && uploadResponse.url) {
                this.form.solutionAttachment = uploadResponse.url;
                // 设置文件名称
                // 注意：这里假设 solutionAttachment 是一个 File 对象，实际上应该使用原始文件名
                this.form.fileName = this.form.solutionAttachment instanceof File ? this.form.solutionAttachment.name : '未知文件名';
                // 确保 createBy 参数被设置
                this.form.createBy = Cookies.get('userName') || '';
                // 提交表单
                consultations(this.form)
                  .then((res) => {
                    console.log(res);
                    this.$message.success('提交成功');
                  })
                  .catch((err) => {
                    console.error("提交失败:", err);
                    this.$message.error('提交失败，请重试');
                  });
              } else {
                console.error("API 返回的数据格式有误，data 或 url 不存在");
                this.$message.error("文件上传失败，返回数据格式错误，请联系管理员！");
              }
            } else {
              this.$message.error("文件上传失败，请重试！");
            }
          }).catch((error) => {
            console.error("文件上传错误:", error);
            this.$message.error("文件上传错误，请重试！");
          });


          } else {
            this.$message.error("请重新选择文件");
          }
        } else {
          console.error("表单校验失败");
        }
      });
    },

    handleBack() {
      this.$router.go(-1);
    },
    handleRemove(file) {
      this.fileList = this.fileList.filter((f) => f !== file);
      this.form.solutionAttachment = null;
    },
    validateFile(file) {
      console.log("文件选择:", file);
      this.form.solutionAttachment = file;
      return true;
    },
    handleFileChange(file, fileList) {
      if (fileList.length > 0) {
        this.form.solutionAttachment = fileList[fileList.length - 1].raw;
        this.uploadFile().then((uploadResponse) => {
          if (uploadResponse.code === 200) {
            this.$message.success("文件上传成功！");
          } else {
            this.$message.error("文件上传失败，请重试！");
          }
        }).catch((error) => {
          console.error("文件上传错误:", error);
          this.$message.error("文件上传错误，请重试！");
        });
      }
    },
    uploadFile() {
      const formData = new FormData();
      formData.append("file", this.form.solutionAttachment);
      return uploadfile(formData).then((response) => {
        return response;
      }).catch((error) => {
        console.error("文件上传错误:", error);
        throw error;
      });
    },
  }
}
</script>

<style scoped>
.application-form {
  font-family: Arial, sans-serif;
  color: #333;
}

.form-row {
  margin-bottom: 16px; /* 每一行的间距 */
}

.el-form-item {
  margin-bottom: 16px;
}

.form-buttons {
  margin-top: 20px;
}

.el-button {
  min-width: 100px; /* 统一按钮宽度 */
}

.el-button + .el-button {
  margin-left: 20px; /* 按钮间距 */
}

.table-header {
  display: flex;
  align-items: center;
  font-size: 18px;
  margin-bottom: 16px;
}

.table-header .indicator {
  width: 10px;
  height: 10px;
  background-color: #007bff;
  margin-right: 20px;
}

</style>
