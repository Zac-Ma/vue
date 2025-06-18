<template>
  <div class="loan-info-form">
    <!-- 标题 -->
    <div class="header">
      <div class="indicator"></div>
      <span>{{ title }}</span>
    </div>

    <!-- 表单 -->
    <el-form 
      :model="form"
      :rules="rules"
      ref="loanForm"
      label-width="120px"
    >
      <!-- 企业名称 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="企业名称" prop="companyName">
            <el-select v-model="form.companyName" placeholder="请选择企业名称">
               
              <!-- <el-option label="3个月" value="3个月" /> -->
              
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="统一信用代码" prop="creditCode">
            <el-input v-model="form.creditCode" readonly class="readonly-input"/>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 联系人和电话 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="负责人" prop="contactPerson">
            <el-input 
              v-model="form.contactPerson" 
              placeholder="请输入联系人姓名"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="联系电话" prop="contactPhone">
            <el-input 
              v-model="form.contactPhone" 
              placeholder="请输入联系电话"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 贷款金额、贷款期限 -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="贷款金额" prop="loanAmount">
            <el-input 
              v-model="form.loanAmount" 
              placeholder="请输入贷款金额"
            >
              <template #append>万元</template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="贷款期限" prop="loanTerm">
            <el-select 
              v-model="form.loanTerm" 
              placeholder="请选择贷款期限"
            >
              <el-option label="3个月" value="3个月" />
              <el-option label="6个月" value="6个月" />
              <el-option label="12个月" value="12个月" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="贷款类型" prop="productType">
            <el-select 
              v-model="form.productType" 
              placeholder="请选择贷款类型"
            >
              <el-option 
                v-for="item in productTypeOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="担保方式" prop="guarantyMode">
            <el-select 
              v-model="form.guarantyMode" 
              placeholder="请选择担保方式"
            >
              <el-option 
                v-for="item in guarantyModeOptions" 
                :key="item.value" 
                :label="item.label" 
                :value="item.value" 
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 联系地址（4级联动） -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="联系地址" prop="address">
            <el-cascader
              v-model="form.address"
              :options="addressOptions"
              placeholder="请选择省市区街道"
              filterable
              @change="handleAddressChange"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="详细地址" prop="detailedAddress">
            <el-input 
              v-model="form.detailedAddress" 
              placeholder="请输入详细地址"
            />
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 文件上传 -->
      <el-row>
        <el-col :span="12">
          <el-form-item label="相关附件" prop="attachments">
            <el-upload
              class="upload-demo"
              action="#"
              :file-list="fileList"
              :on-remove="handleRemove"
              :limit="1"
              :auto-upload="false"
              :on-change="handleFileChange"
            >
              <el-button type="primary">选择文件</el-button>
            </el-upload>
            <div v-if="fileList.length > 0">
              <p>{{ fileList[0].name }}</p>
              <el-link type="primary" @click="handleRemove(fileList[0])">删除</el-link>
            </div>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 按钮 -->
      <el-row justify="center" style = "text-align:center;">
        <el-button @click="handleBack" class="btn">返回</el-button>
        <el-button type="primary" @click="handleSubmit" class="btn">提交</el-button>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { productFill,address } from'@/api/job/jobsearch';
import { uploadFile } from "@/api/policy/PolicyManage"; //上传文件接口

export default {
  name: "LoanInfoForm",
  props: {
    title: {
      type: String,
      default: "贷款信息",
    },
    tenantId:{
      required: true,
    }
  },
  data() {
    return {
      productTypeOptions: [
        { value: 1, label: '科技金融' },
        { value: 2, label: '首贷金融' },
        { value: 3, label: '绿色金融' },
        { value: 4, label: '乡村振兴' },
        { value: 5, label: '人才扶持' },
      ],
      guarantyModeOptions: [
        { value: 1, label: '信用' },
        { value: 2, label: '抵押' },
        { value: 4, label: '质押' },
        { value: 8, label: '第三方保证' },
        { value: 16, label: '担保公司担保' },
      ],
      addressOptions: [],
      form: {
        createBy: Cookies.get('userName'),
        productId: this.tenantId,
        companyName: Cookies.get('companyName'),
        creditCode: Cookies.get('creditCode'), // 只读示例
        contactPerson: "",
        contactPhone: "",
        loanAmount: "",
        loanTerm: "",
        attachments: [], // 与文件相关
      },
      rules: {
        companyName: [
          { required: true, message: "请选择企业名称", trigger: "change" },
        ],
        contactPerson: [
          { required: true, message: "请输入负责人姓名", trigger: "blur" },
        ],
        contactPhone: [
          { required: true, message: "请输入联系电话", trigger: "blur" },
          {
            pattern: /^1[3-9]\d{9}$/,
            message: "请输入正确的手机号",
            trigger: "blur",
          },
        ],
        loanAmount: [
          { required: true, message: "请输入贷款金额", trigger: "blur" },
          {
            validator: (rule, value, callback) => {
              if (value === "") {
                callback(new Error("请输入贷款金额"));
              } else if (isNaN(Number(value))) {
                callback(new Error("贷款金额必须是数字"));
              } else if (Number(value) <= 0) {
                callback(new Error("贷款金额必须大于0"));
              } else {
                callback();
              }
            },
            trigger: "blur",
          },
        ],
        loanTerm: [
          { required: true, message: "请选择贷款期限", trigger: "change" },
        ],
        attachments: [
          {
            validator: (rule, value, callback) => {
              if (!Array.isArray(this.form.attachments) || this.form.attachments.length === 0) {
                callback(new Error("请上传相关附件"));
              } else {
                callback();
              }
            },
            trigger: "change",
          },
        ],
      },
      fileList: [],
    };
  },
  mounted() {
    address().then(res => {
      if (res) {
        this.addressOptions = this.convertAddressData(res);
        // console.log(this.addressOptions);
      }
    });
  },
  methods: {
    handleSubmit() {
      // 如果有文件且未上传，则先上传
      if (this.fileList.length > 0 && (!Array.isArray(this.form.attachments) || this.form.attachments.length === 0)) {
        this.uploadFileAndSubmit(() => {
          this.$refs.loanForm.validate((valid) => {
            if (valid) {
              this.submitFormData();
            }
          });
        });
      } else {
        this.$refs.loanForm.validate((valid) => {
          if (valid) {
            this.submitFormData();
          }
        });
      }
    },
    handleBack() {
      this.$router.go(-1);
    },
    handleRemove(file) {
      this.fileList = this.fileList.filter((f) => f !== file);
      this.form.attachments = [];
    },
    handleFileChange(file, fileList) {
      this.fileList = fileList;
    },
    // 上传文件并提交表单数据
    uploadFileAndSubmit(callback) {
      const formData = new FormData();
      if (this.fileList.length > 0) {
        formData.append("file", this.fileList[0].raw);
        uploadFile(formData)
          .then((response) => {
            const fileUrl = response.url; // 获取文件上传后的 URL
            this.form.attachments = [fileUrl]; // 将文件 URL 以数组形式加入到表单数据中
            if (typeof callback === 'function') {
              callback();
            }
          })
          .catch((error) => {
            this.$message.error("文件上传失败");
          });
      } else {
        if (typeof callback === 'function') {
          callback();
        }
      }
    },
    // 提交表单数据
    submitFormData() {
      const requestData = { ...this.form };
      productFill(requestData)
        .then((response) => {
         
          this.$message.success("数据提交成功");
        })
        .catch((error) => {
          this.$message.error("提交失败，请重试");
        });
    },
    handleAddressChange(value) {
      // 这里可以根据需要处理地址变更
      // console.log('地址变更:', value);
    },
    convertAddressData(list) {
      return list.map(item => {
        const newItem = {
          label: item.addressName,
          value: item.addressId,
        };
        if (item.childrenList && item.childrenList.length > 0) {
          newItem.children = this.convertAddressData(item.childrenList);
        }
        return newItem;
      });
    },
  },
};
</script>



<style scoped>
.readonly-input .el-input__inner {
  background-color: #f5f7fa; 
  color: #606266; 
  cursor: not-allowed; 
  border-color: #dcdfe6; 
}
.loan-info-form {
  font-family: Arial, sans-serif;
  margin: 20px auto;
  width: 800px;
}
.header {
  display: flex;
  align-items: center;
  font-size: 18px;
  margin-bottom: 20px;
}
.header .indicator {
  width: 10px;
  height: 10px;
  background-color:#007bff;
  margin-right: 20px;
}
.btn{
    width: 150px;
    margin-bottom: 50px
}
</style>
