<template>
 
      <div class="upload-container">
        <!-- el-upload 组件 -->
        <el-upload
          class="upload-demo"
          :action="uploadAction"
          :http-request="customUpload"
          :show-file-list="true"
          list-type="picture-card"
          :limit="1"
          :file-list="uploadedImages"
          :on-exceed="handleExceed"
          :before-upload="beforeUpload"
        >
          <i class="el-icon-plus" v-if="uploadedImages.length === 0"></i>
        </el-upload>
        <!-- 提示文字 -->
        <span class="upload-text">
          建议上传尺寸为200*200，大小不超过2M的JPG/PNG的图片（非必填）
        </span>
      </div>
</template>

<script>
import { uploadFile } from "@/api/policy/PolicyManage";  // 引入上传文件的API

export default {
  name: 'JobApplicationForm',
  data() {
    return {
      formData: {
        uploadedImages: [],  // 存储上传的图片信息
      },
      uploadedImages: [],  // 保存已上传的图片数据
      uploadAction: '/dummy-url',  // 临时的上传 URL, 用 customUpload 实现自定义上传
    };
  },
  methods: {
    // 自定义上传文件的方法
    customUpload(options) {
      const { file, onSuccess, onError } = options;
      const formData = new FormData();
      formData.append('file', file);

      // 调用上传API进行上传
      uploadFile(formData)
        .then((response) => {
          const uploadedUrl = response?.data?.url;
          if (uploadedUrl) {
            console.log(uploadedUrl)
            // 将上传成功的文件信息添加到列表中
            this.$set(this.uploadedImages, 0, {
              name: fileName,
              url: url,
            });
            // 手动触发校验，确保文件上传成功后进行校验
            this.$refs.form.validateField('uploadedImages');
            onSuccess(response);  // 通知 el-upload 上传成功
          }
        })
        .catch(onError);  // 如果发生错误，调用 onError
    },

    // 当文件数量超过限制时的处理函数
    handleExceed(files, fileList) {
      this.$message.warning(`只能上传 ${this.$refs.upload.limit} 个文件`);
    },

    // 上传文件前的验证
    beforeUpload(file) {
      const isJPGorPNG = file.type === 'image/jpeg' || file.type === 'image/png';
      if (!isJPGorPNG) {
        this.$message.error('只允许上传 JPG 或 PNG 格式的文件');
        return false;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        this.$message.error('文件大小不能超过 2MB');
        return false;
      }
      return true;
    },
  },
};
</script>

<style scoped>
.upload-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.upload-demo {
  width: 100px; /* 设置上传框宽度 */
  height: 100px; /* 设置上传框高度 */
  margin-right: 20px; /* 右侧间距 */
}

.upload-text {
  font-size: 14px;
  color: #999;
  flex-shrink: 0; /* 防止文本内容压缩 */
}

</style>
