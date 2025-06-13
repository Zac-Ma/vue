

<template>
  <el-dialog
    title="上传报表"
    :visible.sync="dialogVisible"
    width="500px"
    @close="closeDialog"
  >
    <div>
      <el-form ref="form">
        <el-form-item label="上传文件">
          <el-upload
          action="/dummy-url"
            class="upload-demo"
            :http-request="customUpload"  
            method="post"
            :show-file-list="false"
            :before-upload="beforeUpload"
            :on-change="handleFileChange"
            :accept="'.xlsx,.xls,.pdf'" 
          >
            <el-button slot="trigger" type="primary">选择Excel文件</el-button>
          </el-upload>
          <span class="upload-tip">上传文件必须是 Excel 格式 (.xlsx, .xls)。</span>
        </el-form-item>

        <!-- 显示上传的文件（文件名）并提供删除按钮 -->
        <div v-if="uploadedFiles.length" class="uploaded-files">
          <div v-for="(file, index) in uploadedFiles" :key="index" class="file-item">
            <span>{{ file.name }}</span>
            <span style="color: red; cursor: pointer; margin-left: 10px;" @click="removeFile(index)">删除</span>
          </div>
        </div>
      </el-form>
    </div>

    <div slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">关闭</el-button>
      <el-button type="primary" @click="saveData">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { uploadData } from "@/api/myselfService/getlist"; 
import { uploadFile } from "@/api/policy/PolicyManage"; 

export default {
  data() {
    return {
      dialogVisible: false,  // 控制弹框显示与隐藏
      fileList: [],          // 上传的文件列表
      uploadedFiles: [],     // 存储上传成功的文件信息（包括文件名）
    //   tableName: null,      // 存储传递过来的行数据
      file: null,            // 存储文件对象
      uploadRecord:{}
    };
  },
  methods: {
    // 打开弹框并传递 row 数据
    openDialog(row) {
      this.uploadRecord = row;  // 保存传递过来的行数据
      this.dialogVisible = true;  // 打开弹框
    },

    
    closeDialog() {
      this.dialogVisible = false;
    },

    // 保存上传的数据事件
    saveData() {
      if (!this.uploadedFiles.length) {
        this.$message.error('请先选择文件');
        return;
      }

      if (!this.file) {
        // 文件尚未上传，进行上传
        const file = this.fileList[0].raw;
        const formData = new FormData();
        formData.append('file', file);
        
        uploadFile(formData)
          .then(response => {
            this.file = file; 
            this.saveDataAfterUpload();
          })
          .catch(error => {
            this.$message.error('文件上传失败');
            console.error('文件上传失败:', error);
          });
      } else {
       
        this.saveDataAfterUpload();
      }
    },

    saveDataAfterUpload() {
      const dataForm = new FormData();
      dataForm.append('file', this.file);  // 这里传递的是文件对象
    
    // 创建一个新对象，包含重命名的属性
        const modifiedRecord = {
        ...this.uploadRecord,
        taskId: this.uploadRecord.id,
        templateName: this.uploadRecord.dataFillName,
        templateId: this.uploadRecord.dataFillId
        };

        // 删除原来的 id、dataFillName 和 dataFillId 字段
        delete modifiedRecord.id;
        delete modifiedRecord.dataFillName;
        delete modifiedRecord.dataFillId;

        // 遍历新对象并添加到 FormData
        for (let key in modifiedRecord) {
        dataForm.append(key, modifiedRecord[key]);
        }

      uploadData(dataForm)
        .then(response => {
          this.$message.success('数据保存成功');
          this.$emit('refreshList');
          console.log('数据保存成功:', response);
        })
        .catch(error => {
          this.$message.error('数据保存失败');
          console.error('数据保存失败:', error);
        });
    },

    // 上传文件的验证
    beforeUpload(file) {
      const isExcel = file.type === 'application/vnd.ms-excel' || file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      const isLt2M = file.size / 1024 / 1024 < 2; // 限制文件大小为 2MB

      if (!isExcel) {
        this.$message.error('上传文件只能是 Excel 格式!');
      }
      if (!isLt2M) {
        this.$message.error('上传文件大小不能超过 2MB!');
      }

      // 在此不主动上传，只做验证
      return isExcel && isLt2M;
    },

    // 当文件选择变化时，处理文件
    handleFileChange(file, fileList) {
      this.fileList = fileList;  // 保存文件列表
    },

    // 自定义上传方法
    customUpload(options) {
      const { file, onSuccess, onError } = options;
      const formData = new FormData();
      formData.append('file', file);  

      uploadFile(formData)
        .then(response => {
          const uploadedUrl = response.url;  
          if (uploadedUrl) {
            this.uploadedFiles.push({
              name: file.name,
              url: uploadedUrl,
              id: new Date().getTime()  // 给文件添加唯一 ID
            });
            this.file = file; // 保存文件对象本身，而不是URL
            onSuccess(response);  // 上传成功的缓存
          }
        })
        .catch(onError);  // 上传失败的缓存
    },

    // 删除文件
    removeFile(index) {
      this.uploadedFiles.splice(index, 1);  // 删除指定索引的文件
      this.file = null; // 清空文件对象
      this.$message.success('文件已删除');
    }
  }
};
</script>

<style scoped>
.upload-tip {
  font-size: 12px;
  color: #999;
  margin-top: 10px;
}
</style>
