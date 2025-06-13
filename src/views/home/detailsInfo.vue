

<template>
  <div class="container">
    <MyHeader />

    <div class="product-details">
      <div class="content-wrapper">
        <ProductImage :images="images" />
        <ProductInfo
          :title="title"
          :status="status"
          :price="price"
          :publishTime="publishTime"
          :contactName="contactName"
          :contactPhone="contactPhone"
        />
      </div>
      <CompanyDescription :description="description" />
    </div>

    <div class="content">
      <div class="title-container">
        <span class="title-icon"></span>
        <span class="title-text">相关附件材料</span>
      </div>
      <FileTable :files="fileData" :columnLabels="customLabels" />
      <div style="width: 800px; text-align: center">
        <button class="interest-button" @click="openDialog">我感兴趣</button>
      </div>

      <!-- 弹出框 -->
      <el-dialog
       :title="`我感兴趣 | ${title}`"
        :visible.sync="dialogVisible"
        width="500px"
        top="20vh"
      >
        <el-form
          :model="formData"
          :rules="rules"
          ref="interestForm"
          label-width="80px"
          class="dialog-form"
        >
          <div class="form-row">
            <el-form-item label="姓名：" prop="contact" class="form-item">
              <el-input
                v-model="formData.contact"
                placeholder="请输入您的姓名"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item label="电话：" prop="hotline" class="form-item">
              <el-input
                v-model="formData.hotline"
                placeholder="请输入您的电话"
                clearable
              ></el-input>
            </el-form-item>
          </div>
          <el-form-item label="留言：" prop="commentContent">
            <el-input
              type="textarea"
              v-model="formData.commentContent"
              placeholder="最多填写50字留言"
              maxlength="50"
              show-word-limit
            ></el-input>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="closeDialog">关闭</el-button>
          <el-button type="primary" @click="submitForm">提交</el-button>
        </div>
      </el-dialog>
    </div>

    <MyFoots />
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import FileTable from '@/components/resume/FileTable.vue';
import ProductImage from '@/components/home/ProductImage.vue';
import ProductInfo from '@/components/home/ProductInfo.vue';
import CompanyDescription from '@/components/home/CompanyDescription.vue';
import { communicationDetails, interest } from '@/api/job/home';

export default {
  components: {
    MyHeader,
    MyFoots,
    FileTable,
    ProductImage,
    ProductInfo,
    CompanyDescription,
  },
  data() {
    return {
      dialogVisible: false,
      formData: {
        contact: '',
        hotline: '',
        commentContent: '',
      },
      rules: {
        contact: [{ required: true, message: '请输入您的姓名', trigger: 'blur' }],
        hotline: [
          { required: true, message: '请输入您的电话', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的电话号码', trigger: 'blur' },
        ],
        commentContent: [
          { required: true, message: '请输入留言内容', trigger: 'blur' },
          { max: 50, message: '留言最多50字', trigger: 'blur' },
        ],
      },
      images: [],
      title: '',
      status: '',
      price: '',
      publishTime: '',
      contactName: '',
      contactPhone: '',
      description: '',
      fileData: [
        { name: '', url: '' },
        { name: '', url: '' },
      ],
      customLabels: {
        index: '序号',
        name: '上传附件',
        action: '操作',
      },
    };
  },
  methods: {
    openDialog() {
      // 在打开弹框时，将 fetchData 获取的数据回显到 formData
      this.formData.contact = this.contactName || ''; // 回显联系人姓名
      this.formData.hotline = this.contactPhone || ''; // 回显联系电话
      this.formData.commentContent = ''; // 留言默认清空（可根据需求调整）
      this.formData.title = this.title || ''; ;
      this.dialogVisible = true;
    },
    closeDialog() {
      this.dialogVisible = false;
      // 可选：关闭时重置表单
      this.$refs.interestForm.resetFields();
    },
    submitForm() {
      this.$refs.interestForm.validate(valid => {
        if (valid) {
          interest(this.formData)
            .then(res => {
              if (res.code === 200) {
                this.$message.success('提交成功');
                this.dialogVisible = false; // 提交成功后关闭弹框
                this.$refs.interestForm.resetFields(); // 重置表单
              } else {
                this.$message.error(res.msg || '提交失败');
              }
            })
            .catch(error => {
              console.error('Error submitting interest:', error);
              this.$message.error('提交失败，请稍后重试');
            });
        } else {
          this.$message.error('请填写完整的信息！');
        }
      });
    },
    fetchData(id) {
      communicationDetails(id)
        .then(res => {
          this.title = res.data.title;
          this.status = res.data.type;
          this.images = res.data.image.split(',');
          this.price = res.data.price + '万';
          this.publishTime = res.data.publishTime;
          this.contactName = res.data.contact;
          this.contactPhone = res.data.hotline;
          this.description = res.data.content;
          const names = res.data.attachmentName ? res.data.attachmentName.split(',') : [];
          const urls = res.data.attachmentUrl ? res.data.attachmentUrl.split(',') : [];
          this.fileData = names.map((name, index) => ({
            name: name.trim(),
            url: urls[index] || '',
          }));
        })
        .catch(error => {
          console.error('Error fetching details:', error);
          this.$message.error('数据加载失败');
        });
    },
  },
  mounted() {
    const id = this.$route.query.id;
    if (id) {
      this.fetchData(id);
    }
  },
};
</script>

<style scope>
/* 整体布局 */
.container {
 margin: 0 auto;
}
.content{
    width: 800px;
    margin: 20px auto 50px;
}

.tab-content {
  margin-top: 20px;
  font-size: 14px;
  color: #333;
}

.product-details {
  margin: 20px auto;
  max-width: 800px;
}

.content-wrapper {
  display: flex;
  gap: 20px; 
}
.title-container {
  display: flex;
  align-items: center; 
  gap: 20px;
}

.title-icon {
  width: 8px; 
  height: 8px; 
  background-color: #0073ff; 
  
}

.title-text {
  font-size: 20px; 
  color: #333; 
}

.interest-button {
  background-color: #007bff; 
  color: white; 
  border: none; 
  border-radius: 8px; 
  font-size: 16px;
  padding: 12px 24px; 
  cursor: pointer; 
  transition: background-color 0.3s ease;
  display: inline-block;
  text-align: center; 
  width: 200px;
  margin-top:20px;
}


.interest-button:hover {
  background-color: #0056b3; 
}

.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  
}

.form-item {
  flex: 1; 
}


.dialog-footer {
  text-align: right;
}

.dialog-footer .el-button {
  margin-left: 10px;
}


.el-form-item {
  margin-bottom: 20px; 
}

.el-dialog {
  font-family: "Arial", sans-serif;
  font-size: 14px;
}


.el-input {
  font-size: 14px;
}

.el-input__inner {
  height: 40px; 
}


.el-textarea__inner {
  font-size: 14px;
  min-height: 100px; 
}
</style>