<template>
  <el-dialog title="上传职位信息" :visible.sync="dialogVisible" width="500px">
    <div>
      <el-form>
        <el-form-item label="上传文件">
          <el-upload class="upload-demo" 
              action="/dummy-url" 
              :auto-upload="false" 
              :file-list="fileList"
              :before-upload="beforeUpload" 
              :on-change="handleFileChange" 
              :on-remove="handleFileRemove"
              :accept="'.xlsx,.xls'" 
              :show-file-list="false"
          >
            <el-button slot="trigger" type="primary">选择本地文件</el-button>
          </el-upload>
          <span v-if="fileList.length" class="file-name">{{ fileList[0].name }}</span>
          <span class="upload-tip">
            上传文件必须使用特定模板，如需模板请
            <a style="color:#1890ff" href="javascript:;" @click="downloadTemplate">点击下载</a>
          </span>
        </el-form-item>
      </el-form>
    </div>

    <div slot="footer" class="dialog-footer">
      <el-button @click="closeDialog">关闭</el-button>
      <el-button type="primary" @click="saveData">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { uploadFile, downLoadTemplate } from "@/api/myselfService/getlist";

export default {
  data() {
    return {
      dialogVisible: false,
      fileList: [],
    };
  },
  methods: {
    closeDialog() {
      this.dialogVisible = false;
      this.fileList = [];
    },

    saveData() {
      if (this.fileList.length === 0) {
        this.$message.error("请先选择文件！");
        return;
      }

      const formData = new FormData();
      formData.append("file", this.fileList[0].raw);

      uploadFile(formData)
        .then(() => {
          this.$message.success("文件上传成功");
          this.closeDialog();
        })
        .catch((error) => {
          this.$message.error("文件上传失败");
          console.error("上传失败:", error);
        });
    },

    beforeUpload(file) {
      const isExcel =
        file.type === "application/vnd.ms-excel" ||
        file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
      const isLt2M = file.size / 1024 / 1024 < 2;

      if (!isExcel) {
        this.$message.error("上传文件只能是 Excel 格式!");
        return false;
      }
      if (!isLt2M) {
        this.$message.error("上传文件大小不能超过 2MB!");
        return false;
      }
      return true;
    },

    handleFileChange(file) {
      if (this.beforeUpload(file.raw)) {
        this.fileList = [{ name: file.name, raw: file.raw }];
        this.$message.success("文件已选择，请点击保存上传");
      } else {
        this.fileList = [];
      }
    },

    handleFileRemove() {
      this.fileList = [];
      this.$message.info("文件已删除");
    },

    downloadTemplate() {
      downLoadTemplate().then((res) => {
        const url = window.URL.createObjectURL(new Blob([res]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "模板文件.xlsx");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    },
  },
};
</script>

<style scoped>
.upload-tip {
  display: block;
  margin-top: 5px;
  color: #999;
}

.file-name {
  display: block;
  margin: 10px 0;
  color: #333;
  font-weight: bold;
}
</style>

