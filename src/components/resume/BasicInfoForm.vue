<template>
  <div class="form-container">
    <div class="title-container">
      <!-- 蓝色小方块 -->
      <div class="blue-square"></div>
      <h2>基础信息</h2>
    </div>

    <!-- 表单组件 -->
    <el-form :model="form" label-width="120px">


      <el-form-item label="现场照片：" prop="uploadedImages">
      <div class="upload-container" >
        <!-- 使用上传图片组件 -->
        <UploadImage :uploadAction="uploadAction" @update:imageUrl="handleImageUrl" />
      </div>
    </el-form-item>
      
      <div class="row">
        <el-form-item label="联系电话" class="form-item-half">
          <el-input v-model="form.phonenumber" placeholder="请输入联系人电话" />
        </el-form-item>
        <el-form-item label="期望岗位" class="form-item-half">
          <el-input v-model="form.title" placeholder="请输入期望岗位名称" />
        </el-form-item>
      </div>

      <div class="row">
        <el-form-item label="最低期望薪资" class="form-item-half">
          <el-input 
          v-model="form.salaryLow" 
          placeholder="请输入最低期望薪资"
          suffix="元/月" />
        </el-form-item>

        <el-form-item label="最高期望薪资" class="form-item-half">
          <el-input 
          v-model="form.salaryHigh" 
          placeholder="请输入最高期望薪资"
          suffix="元/月" />
        </el-form-item>
      </div>


     

      <div class="row">
        <el-form-item label="最高学历" class="form-item-half">
          <el-select v-model="form.educational" placeholder="请选择最高学历">
            <el-option label="研究生及以上" value="postgraduate" />
            <el-option label="本科" value="bachelor" />
            <el-option label="大专" value="associate" />
            <el-option label="高中及以下" value="highschool" />
          </el-select>
        </el-form-item>
        <el-form-item label="求职类型" class="form-item-half">
          <el-select v-model="form.jobType" placeholder="请选择求职类型">
            <el-option label="全职" value="full-time" />
            <el-option label="兼职" value="part-time" />
          </el-select>
        </el-form-item>
      </div>

     
      <el-form-item label="个人简介">
        <el-input
          v-model="form.experience"
          type="textarea"
          placeholder="请输入个人简介"
          rows="4"
        />
      </el-form-item>

      <!-- 按钮 -->
      <div class="form-actions">
        <el-button @click="handleCancel">返回</el-button>
        <el-button type="primary" @click="handleSubmit">保存提交</el-button>
      </div>
    </el-form>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { modify,basicInfo } from "@/api/myselfService/getlist"
import UploadImage from '@/components/resume/UploadImage.vue';

export default {
  
  components:{
    UploadImage
  },
  name: 'BasicInfoForm',
  data() {
  return {
    uploadAction:"",
    form: {
      phonenumber: '',
      title: '',
      salaryLow: '',  
      salaryHigh: '', 
      jobType: '',
      educational: '',
      experience: '',
      recentPhoto: '',
      jobSeekerId: ''
    },
  };
},
  mounted(){
     const userId = Cookies.get('userId');
     basicInfo(userId, Cookies.get('creditCode'))
    .then((res) => {
      const data = res.rows[0];
      this.form = {
        phonenumber: data.phonenumber,
        title: data.title,
        salaryLow: data.salaryLow || '', // 最高薪资
        salaryHigh: data.salaryHigh || '', // 最低薪资
        jobType: data.jobType,
        educational: data.educational,
        experience: data.experience,
        recentPhoto: data.recentPhoto || '',
        jobSeekerId: data.jobSeekerId
      };
    })
    .catch((err) => {
      console.log("数据请求失败", err);
    });
  },
  methods: {

    handleImageUrl(imageUrl) {
      this.formData.recentPhoto = imageUrl; // 保存图片 URL 到表单数据
    },
    // 提交表单
    handleSubmit() {
      modify(this.form)
      .then((res)=>{
        if(res.code==200){
           this.$message({
          message: "修改成功",
          type: 'success'
        });
        }else{
          this.$message.error('修改失败');

        }
      }).catch((err)=>{
        console.log("请求失败",err);
      })
    },

    // 返回逻辑
    handleCancel() {
     this.$router.go(-1);
    },

    handleUploadSuccess(response) {
      console.log('上传成功，返回的数据:', response);
      this.form.recentPhoto = response.url;
      alert( response.url)
    },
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

.el-form-item {
  margin-bottom: 20px;
}

.el-form-item label {
  font-weight: bold;
  color: #333;
}

.el-input,
.el-select,
.el-textarea {
  width: 100%;
}

.el-button {
  width: 120px;
  margin-right: 10px;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-bottom:50px;
}

/* 样式：分成两行 */
.row {
  display: flex;
  justify-content: space-between;
}

.form-item-half {
  width: 48%;  /* 每个表单项占据父容器的一半宽度 */
}

.form-container {
  max-width: 800px;
  margin: 0 auto;
}

.upload-container {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.upload-container .upload-image {
  margin-right: 10px;
}

.upload-text {
  font-size: 14px;
  color: #999;
  margin-top: 0;
  flex-shrink: 0; /* 防止文本内容压缩 */
}


</style>
