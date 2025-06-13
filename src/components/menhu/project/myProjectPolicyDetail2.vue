<template>
  <div class="policy-report" v-loading="loading">
    <MyHeader />
    <div class="top-background">
      <img src="../../../assets/img/match_policy.jpg" alt="背景图片" class="background-img" />
    </div>

    <div class="title-container">
      <div class="title-wrapper">
        <h3 class="title">政策服务申报</h3>
        <div class="title-underline"></div>
      </div>
      <span class="company-name">{{ form.companyName }}</span>
    </div>

    <div class="basic-info">
      <div class="info-header">
        <span class="blue-dot"></span>
        <h4 class="info-title">基本信息</h4>
      </div>

      <table class="custom-table">
        <tr>
          <td class="label bold">政策名称</td>
          <td class="content">{{ projectBaseInfo.name }}</td>
          <td class="label bold">服务对象</td>
          <td class="content">{{ projectBaseInfo.serviceObject }}</td>
        </tr>
        <tr>
          <td class="label bold">牵头单位</td>
          <td class="content">{{ projectBaseInfo.leading }}</td>
          <td class="label bold">联系人</td>
          <td class="content">{{ projectBaseInfo.contact }}</td>
        </tr>
        <tr>
          <td class="label bold">有效期</td>
          <td class="content">{{ projectBaseInfo.indate }}</td>
          <td></td>
          <td></td>
        </tr>
      </table>

      <div class="info-header" style="margin-top:30px">
        <span class="blue-dot"></span>
        <h4 class="info-title">申报信息</h4>
      </div>

      <div class="form-container">
        <el-form 
          :model="form" 
          :rules="rules" 
          ref="form" 
          label-width="120px" 
          class="custom-form">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="企业名称：" prop="companyName">
                <el-select v-model="form.companyName" placeholder="请选择企业名称">
                  <el-option
                    v-for="option in companyOptions"
                    :key="option.value"
                    :label="option.label"
                    :value="option.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="统一信用代码：" prop="creditCode">
                <el-input v-model="form.creditCode" disabled></el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="联系人：" prop="contactPerson">
                <el-input v-model="form.contactPerson" placeholder="请输入联系人"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="联系电话：" prop="contactPhone">
                <el-input v-model="form.contactPhone" placeholder="请输入联系电话"></el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-form-item label="申报理由：" prop="applicationReason">
            <el-input
              v-model="form.applicationReason"
              type="textarea"
              :rows="4"
              placeholder="请输入申报理由"></el-input>
          </el-form-item>

          <el-form-item label="现场照片：" prop="uploadedImages">
            <el-upload
              class="upload-demo"
              action="/dummy-url"
              :http-request="customUpload"
              :show-file-list="true"
              list-type="picture-card"
              :limit="1" 
              :on-exceed="handleExceed">
              <i class="el-icon-plus" v-if="uploadedImages.length === 0"></i>
            </el-upload>
          </el-form-item>

          <el-form-item label="收款账户名称：" prop="accountName">
            <el-input v-model="form.accountName" placeholder="请输入账户名称"></el-input>
          </el-form-item>
          <el-form-item label="收款银行卡号：" prop="bankCard">
            <el-input v-model="form.bankCard" placeholder="请输入银行卡号"></el-input>
          </el-form-item>
          <el-form-item label="开户银行：" prop="bankName">
            <el-input v-model="form.bankName" placeholder="请输入开户行名称"></el-input>
          </el-form-item>
        </el-form>
      </div>

      <div class="info-header" style="margin-top:30px">
        <span class="blue-dot"></span>
        <h4 class="info-title">业务信息</h4>
      </div>

      <el-form 
          :model="formData"
          ref="formData"
          label-width="120px" 
          class="custom-form"
          >

          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="自定义字段:" prop="companyName">
                <el-select v-model="form.companyName" placeholder="请选择企业名称">
                  <el-option
                    v-for="option in companyOptions"
                    :key="option.value"
                    :label="option.label"
                    :value="option.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
          <el-form-item label="自定义字段:" :prop="dynamicFields[1]">
            <el-input 
              v-model="formData[dynamicFields[1]]" 
              :placeholder="'请输入 ' + dynamicFields[1]"
            ></el-input>
          </el-form-item>
        </el-col>
        </el-row>

          <el-form-item label="自定义字段:" :prop="dynamicFields[0]">
            <el-input 
              v-model="formData[dynamicFields[0]]" 
              :placeholder="'请输入 ' + dynamicFields[0]"
            ></el-input>
          </el-form-item>
    </el-form>



      <div class="info-header" style="margin-top:30px">
        <span class="blue-dot"></span>
        <h4 class="info-title">申报材料</h4>
      </div>

      <div>
        <el-table :data="attachmentList" border stripe style="width: 100%;">
          <el-table-column label="序号" width="60" align="center">
            <template #default="scope">
              {{ scope.$index + 1 }}
            </template>
          </el-table-column>
          <el-table-column label="附件类型" align="center" prop="fileType"></el-table-column>
          <el-table-column label="上传附件" align="center">
            <template #default="scope">
              <span v-if="scope.row.name">
                {{ scope.row.name }} ｜
                <el-link type="primary" @click="removeFile(scope.$index)">删除</el-link>
              </span>
              <el-upload
                v-else
                action="/dummy-url"
                class="upload-demo"
                :http-request="fileUpload"
                method="post"
                :show-file-list="false"
                :on-change="handleFileChange"
                :accept="'.xlsx,.xls,.pdf'"
                :data="{ index: scope.$index }"
              >
                <el-link type="primary">上传附件</el-link>
              </el-upload>
            </template>
          </el-table-column>
          <el-table-column label="模板下载" align="center">
            <template #default="scope">
              <el-link type="primary" @click="downloadTemplate(scope.row.url)">模板下载</el-link>
            </template>
          </el-table-column>
        </el-table>

        <div style="margin: 50px; text-align: center;">
          <el-checkbox v-model="agreementChecked">
            我已阅读并同意
            <el-link type="primary">《申报承诺函》</el-link>
          </el-checkbox>
        </div>

        <div style="margin-top: 20px; text-align: center;" class="submitbtn">
          <el-button @click="goBack">返回</el-button>
          <el-button type="primary" :disabled="!agreementChecked" @click="handleSubmit">提交内容</el-button>
        </div>
      </div>
    </div>

    <MyFoots />
  </div>
</template>

<script>
import Cookies from "js-cookie";
import MyHeader from "@/components/menhu/MyHeader.vue";
import MyFoots from "@/components/menhu/MyFoots.vue";
import { 
  getPolicyManage, 
  // getCreditcodes,
  uploadFile,
  fetchPolicyData,
  submitPolicyData,
  defination,
  definationModify
} from "@/api/policy/PolicyManage";

export default {
  components: {
    MyHeader,
    MyFoots,
  },
  data() {
    return {
      formData: {},
      dynamicFields: [],
      projectBaseInfo: {},
      companyOptions: [],
      uploadedImages: [],
      loading: true,
      attachmentList: [
        { index: 1, type: "补助申请表", file: null, url: "" },
        { index: 2, type: "合同验收统计表", file: null, url: "" },
        { index: 3, type: "合同验收证明材料", file: null, url: "" },
        { index: 4, type: "承诺书", file: null, url: "" },
      ],
      agreementChecked: false,
      form: {
        companyName: Cookies.get('companyName') || "",
        creditCode: Cookies.get('creditCode') || "",
        contactPerson: "",
        contactPhone: "",
        applicationReason: "",
        accountName: "",
        bankCard: "",
        bankName: "",
        userId: Cookies.get('userId') || "",
        policyId: this.$route.query.id || "",
        activityKey: this.$route.query.activityKey || "",
      },
      rules: {
        companyName: [{ required: true, message: "请选择企业名称", trigger: "change" }],
        contactPerson: [{ required: true, message: "请输入联系人", trigger: "blur" }],
        contactPhone: [
          { required: true, message: "请输入联系电话", trigger: "blur" },
          { pattern: /^1[3-9]\d{9}$/, message: "请输入正确的手机号", trigger: "blur" },
        ],
        applicationReason: [{ required: true, message: "请输入申报理由", trigger: "blur" }],
        accountName: [{ required: true, message: "请输入收款账户名称", trigger: "blur" }],
        bankCard: [
          { required: true, message: "请输入银行卡号", trigger: "blur" },
          { pattern: /^\d{16,19}$/, message: "请输入正确的银行卡号", trigger: "blur" },
        ],
        bankName: [{ required: true, message: "请输入开户银行", trigger: "blur" }],
        uploadedImages: [
          {
            validator: (rule, value, callback) => {
              if (!this.uploadedImages.length || !this.uploadedImages[0].url) {
                callback(new Error("请上传现场照片"));
              } else {
                callback();
              }
            },
            trigger: "change",
          },
        ],
      }
    };
  },
  created() {
    this.initData();
    
  },

 
  methods: {
    async initData() {
      this.loading = true;
      try {
        const policyRes = await getPolicyManage(this.form.policyId);
        this.projectBaseInfo = policyRes.data;
        
        await this.fetchCompanyOptions(this.form.userId);
        await this.fetchPolicyData(this.form.policyId);
        
        const activityId = this.$route.query.activityId || "";
        this.formData.deploymentId = activityId;
        const defRes = await defination(activityId);
        // 提取动态参数名（从 __vModel__ 获取）
        this.dynamicFields = defRes.data.fields.map(field => field.__vModel__ || `field_${index + 1}`);
        
        // 动态生成 formData
        this.formData = this.dynamicFields.reduce((acc, field) => {
          acc[field] = ''; // 初始化为空字符串
          return acc;
        }, {});


      } catch (error) {
        console.error("初始化失败:", error);
      } finally {
        this.loading = false;
      }
    },


    fetchPolicyData(policyId) {
      if (!policyId) return Promise.resolve();
      return fetchPolicyData(policyId)
        .then((res) => {
         if (res.rows.length > 0) {
          this.attachmentList = res.rows.map((item, idx) => ({
            index: idx + 1,
            fileType: item.fileType, 
            file: null,
            url: item.url || "",
            createBy: Cookies.get("userName") || "",
            creditCode: Cookies.get("creditCode") || "",
            policyId: item.policyId || "",
            policyName: item.policyName || "",
            policyTemplateId: item.id || "",
            policyTemplateName: item.name || "",
            companyName: Cookies.get("companyName") || "",
          }));
        } else {
          console.warn("返回数据不含所需的模版信息，清空列表");
          this.attachmentList = []; 
        }
              
        })
        .catch((err) => {
          console.error("数据获取失败:", err);
          this.attachmentList = [];
        });
    },
    fetchCompanyOptions(userId) {
      // if (!userId) return Promise.resolve();
      // return getCreditcodes(userId)
      //   .then((res) => {
      //     if (res && Array.isArray(res.rows)) {
      //       this.companyOptions = res.rows.map((item) => ({
      //         label: item.companyName,
      //         value: item.companyName,
      //       }));
      //     } else {
      //       console.warn("返回数据不含有需要的数组");
      //       this.companyOptions = [];
      //     }
      //   })
      //   .catch((error) => {
      //     console.error("请求数据失败:", error);
      //     this.companyOptions = [];
      //   });
    },
    customUpload(options) {
      const { file, onSuccess, onError } = options;
      const formData = new FormData();
      formData.append('file', file);
      uploadFile(formData)
        .then((response) => {
          const uploadedUrl = response.url;
          if (uploadedUrl) {
            this.$set(this.uploadedImages, 0, {
              name: file.name,
              url: uploadedUrl,
            });
            this.$refs.form.validateField('uploadedImages');
            this.$message.success('文件上传成功！');
            onSuccess(response);
          }
        })
        .catch(onError);
    },
    fileUpload(options) {
      const { file, onSuccess, onError, data } = options;
      const index = data?.index ?? -1;
      if (index === -1 || !this.attachmentList[index]) {
        onError(new Error("无效 index"));
        return;
      }
      const formData = new FormData();
      formData.append("file", file);
      uploadFile(formData)
        .then((response) => {
          const uploadedUrl = response.url;
          if (uploadedUrl) {
            this.$set(this.attachmentList, index, {
              ...this.attachmentList[index],
              name: file.name,
              url: uploadedUrl,
            });
            this.$message.success(`文件 "${file.name}" 上传成功！`);
            onSuccess(response);
          }
        })
        .catch((error) => {
          this.$message.error("文件上传失败：" + (error.message || "未知错误"));
          onError(error);
        });
    },
    handleFileChange(file) {
      // console.log("文件已选择：", file);
    },
    handleExceed() {
      this.$message.warning("只能上传一张图片！");
    },
    downloadTemplate(templateUrl) {
      if (!templateUrl) {
        this.$message.error("模板下载链接不存在！");
        return;
      }
      const link = document.createElement('a');
      link.href = templateUrl;
      link.download = '';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    },
async handleSubmit() {
  try {
    const valid = await this.$refs.form.validate();
    if (!valid) throw new Error("表单验证失败");

    const missingAttachments = this.attachmentList.filter(item => !item.name);
    if (missingAttachments.length > 0) {
      throw new Error(`请上传以下附件：${missingAttachments.map(item => item.fileType).join("、")}`);
    }

    
    const formSubData = {
      variables: {
            [this.dynamicFields[0]]: this.formData[this.dynamicFields[0]] || '',
            [this.dynamicFields[1]]: this.formData[this.dynamicFields[1]] || ''
          },
      deploymentId:this.$route.query.activityId
    }
    
    await definationModify(formSubData);

    const policyDeclaration = this.buildPolicyDeclaration();
    const response = await submitPolicyData(policyDeclaration);

    if (response.code === 200) {
      this.$message.success("新增政策成功！");
      this.resetForm();
      await this.fetchPolicyData(this.form.policyId);
    } else {
      throw new Error(response.msg || "新增政策失败，请重试！");
    }
  } catch (error) {
    this.$message.error(error.message || "提交失败");
  }
},
buildPolicyDeclaration() {
      return {
        name: this.projectBaseInfo.name,
        companyName: this.form.companyName,
        creditCode: this.form.creditCode,
        applicationDescription: this.form.applicationReason,
        contact: this.projectBaseInfo.contact,
        hotline: this.form.contactPhone,
        receiveAccountName: this.form.accountName,
        receiveBankCardnum: this.form.bankCard,
        openAccountBank: this.form.bankName,
        photo: this.uploadedImages[0]?.url || "",
        policyId: Number(this.form.policyId || 1),
        activityKey: this.form.activityKey,
        createBy: Cookies.get("userName"),
        userId: Cookies.get("userId"),
        policyDeclarationAttachments: this.attachmentList,
         variables: {
            [this.dynamicFields[0]]: this.formData[this.dynamicFields[0]] || '',
            [this.dynamicFields[1]]: this.formData[this.dynamicFields[1]] || ''
          },
      };
    },
    resetForm() {
      this.$refs.form.resetFields();
      this.uploadedImages = [];
      this.attachmentList = [
        { index: 1, type: "补助申请表", file: null, url: "" },
        { index: 2, type: "合同验收统计表", file: null, url: "" },
        { index: 3, type: "合同验收证明材料", file: null, url: "" },
        { index: 4, type: "承诺书", file: null, url: "" },
      ];
    },
    goBack() {
      this.$router.go(-1);
    },
    removeFile(index) {
      this.$confirm("确定要删除该附件吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$set(this.attachmentList, index, {
            ...this.attachmentList[index],
            name: null,
            url: "",
          });
          this.$message.success("附件已删除");
        })
        .catch(() => {
          this.$message.info("已取消删除");
        });
    },
  },
};
</script>

<style scoped>
/* 页面背景样式 */
.policy-report {
  font-family: Arial, sans-serif;
  background-color: #ffffff;
  padding-bottom: 20px;
}

/* 顶部背景样式 */
.top-background {
  position: relative;
  background-color: #e0e0e0;
}
.background-img {
  background-size: cover;
  height: 160px;
  width: 100%;
}

/* 标题部分样式 */
.title-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  background-color: #ffffff;
  position: relative;
  border-bottom: 2px solid #eeeeee;
  margin: -30px auto 0;
  border-radius: 8px;
  width: 800px;
}
.title-wrapper {
  position: relative;
}
.title {
  font-size: 16px;
  /* font-weight: bold; */
  color: #007bff; /* 蓝色字体 */
  margin: 0;
}
.title-underline {
  width: 97px; /* 下划线宽度 */
  height: 4px; /* 下划线高度 */
  background-color: #007bff; /* 蓝色 */
  position: absolute;
  bottom: -21px; /* 下划线距离标题的距离 */
  left: 0;
  z-index: 0;
}
.company-name {
  font-size: 14px;
  color: #666666;
  white-space: nowrap;
}

/* 基本信息部分样式 */
.basic-info {
  padding: 20px 0;
  width: 800px;
  margin:10px auto;
}
.info-header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}
.blue-dot {
  width: 8px;
  height: 8px;
  background-color: #007bff; /* 蓝色圆点 */
  margin-right: 10px;
}
.info-title {
  font-size: 16px;
  /* font-weight: bold; */
  color: #333333;
  margin: 10px 0 10px 18px;
}

/* 表格样式 */
.el-table {
  margin-top: 10px;
}

.custom-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.custom-table td {
  padding: 12px;
  border: 1px solid #e4e4e4;
  font-size: 14px;
  color: #333;
  vertical-align: middle;
}

.custom-table .label {
  background-color: #f9f9f9; /* 浅灰背景 */
  text-align: center;
  width: 25%;
}

.custom-table .content {
  text-align: center;
  color: #333;
  width: 25%;
}

.custom-table .bold {
  color: #000; /* 加深字段颜色 */
}
.form-container {
  background: #fff;
}
.custom-form {
  max-width: 800px;
  margin: 0 auto;
}

.el-form-item {
  margin-bottom: 20px;
}

.el-link {
  margin-right: 10px;
}
.el-table {
  text-align: center; /* 全局居中 */
}
.submitbtn button{
    width: 180px;
}
</style>
