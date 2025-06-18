<template>
  <div class="form-container">
    <el-form ref="form" :model="formData" label-width="100px">
      <!-- 基本信息 -->
      <div class="section-title">基本信息</div>

      <el-form-item label="信息类型">
        <el-radio-group v-model="formData.type">
          <el-radio label="出售">出售</el-radio>
          <el-radio label="求购">求购</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="标题名称">
        <el-input v-model="formData.title" maxlength="50" placeholder="请填写标题名称至多50字"></el-input>
      </el-form-item>

      <el-form-item label="价格">
        <el-input v-model="formData.price" type="number" placeholder="请输入价格">
          <template slot="append">元</template>
        </el-input>
        <el-checkbox v-model="formData.negotiable">价格面议</el-checkbox>
      </el-form-item>

      <!-- 联系人、联系电话、对外隐藏 在同一行 -->
      <el-row :gutter="20">
        <el-col :span="9">
          <el-form-item label="联系人">
            <el-input v-model="formData.contact" placeholder="请输入联系人姓名"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="9">
          <el-form-item label="联系电话">
            <el-input v-model="formData.hotline" placeholder="请输入联系人电话"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="4">
          <el-form-item>
            <el-checkbox v-model="formData.hidePhone">对外隐藏</el-checkbox>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 详细信息 -->
      <div class="section-title">详细信息</div>

      <el-form-item label="信息介绍">
        <el-input type="textarea" v-model="formData.content" placeholder="例如：东西很新几乎没用过"></el-input>
      </el-form-item>

      <!-- 相关图片（多张图片 URL） -->
      <el-form-item label="相关图片">
        <el-upload
          class="upload-demo"
          action="/dummy-url"
          list-type="picture-card"
          :auto-upload="false"
          :on-remove="handleRemoveImage"
          :on-change="handleImageChange"
          :file-list="imageFileList"
          multiple
        >
          <i class="el-icon-plus"></i>
        </el-upload>
      </el-form-item>

      <!-- 相关附件 -->
      <el-form-item label="相关附件">
        <el-upload
          action="#"
          :auto-upload="false"
          :limit="1"
          :file-list="fileList"
          :on-remove="handleRemoveFile"
          :on-change="handleFileChange"
          accept=".doc,.docx,.xls,.xlsx,.ppt,.pptx,.pdf,.rar,.zip"
        >
          <el-button type="primary" size="small">选择文件</el-button>
        </el-upload>
      </el-form-item>

      <!-- 操作按钮 -->
      <div class="button-group">
        <el-button @click="resetForm">返回</el-button>
        <el-button type="primary" @click="submitForm">立即提交</el-button>
      </div>
    </el-form>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { uploadfile } from "@/api/job/jobsearch";
import { provides } from "@/api/myselfService/getlist";

export default {
  props: {
    data: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      formData: {
        type: "出售",
        title: "",
        price: "",
        negotiable: false,
        contact: "",
        hotline: "",
        hidePhone: false,
        content: "",
        image: "", // 存储多个图片URL，逗号分隔
        attachmentName: "", // 附件名称
        attachmentUrl: "", // 附件URL
        createBy: Cookies.get('userName')
      },
      imageFileList: [], // 用于显示的图片列表
      fileList: [], // 用于显示的附件列表
    };
  },
  methods: {
    // 处理多张图片上传
    async handleImageChange(file, fileList) {
      try {
        const res = await this.uploadFile(file);
        if (res.code === 200) {
          // 存储多个图片URL
          let updatedUrl = '';
          if (res.url2) {
            // 用正则替换域名部分
            updatedUrl = res.url2.replace(/^https?:\/\/[^/]+/, 'https://117.171.199.246:17087');
          } else if (res.url) {
            // 没有url2时，保底用url并替换端口
            updatedUrl = res.url.replace(/:\d+/, ':17087');
          }
          const existingUrls = this.formData.image ? this.formData.image.split(",") : [];
          existingUrls.push(updatedUrl);
          this.formData.image = existingUrls.join(",");

          // 更新图片显示列表
          this.imageFileList.push({ name: file.name, url: updatedUrl });
          this.$message.success("图片上传成功！");
        } else {
          this.$message.error("图片上传失败！");
        }
      } catch (error) {
        this.$message.error("图片上传错误！");
      }
    },

    // 处理图片删除（删除单个图片）
    handleRemoveImage(file) {
      const urlToRemove = file.url;
      this.imageFileList = this.imageFileList.filter(item => item.url !== urlToRemove);

      // 更新表单中的 `image` URL
      let urls = this.formData.image.split(",");
      urls = urls.filter(url => url !== urlToRemove);
      this.formData.image = urls.join(",");
    },

    // 处理文件上传
    async handleFileChange(file, fileList) {
      if (fileList.length > 0) {
        const latestFile = fileList[fileList.length - 1];
        try {
          const res = await this.uploadFile(latestFile);
          if (res.code === 200) {
            this.formData.attachmentName = latestFile.name;
            this.formData.attachmentUrl = res.url;
            this.fileList = [{ name: latestFile.name, url: res.url }];
            this.$message.success("附件上传成功！");
          } else {
            this.$message.error("附件上传失败！");
          }
        } catch (error) {
          this.$message.error("附件上传错误！");
        }
      }
    },

    handleRemoveFile() {
      this.formData.attachmentName = "";
      this.formData.attachmentUrl = "";
      this.fileList = [];
    },

    // 上传文件接口
    async uploadFile(file) {
      const formData = new FormData();
      formData.append("file", file.raw);

      try {
        const response = await uploadfile(formData);
        return response;
      } catch (error) {
        console.error("文件上传错误:", error);
        throw error;
      }
    },

    // 重置表单
    resetForm() {
      this.$router.go(-1);
    },

    // 提交表单
    submitForm() {
      provides(this.formData)
        .then(res => {
          if (res.code === 200) {
            this.$message.success("操作成功");
          } else {
            this.$message.error(res.message || "操作失败，请重试");
          }
        })
        .catch(error => {
          console.error("提交出错:", error);
          this.$message.error("提交失败，请检查网络或稍后再试");
        });
    },

    //供需记录分页处理
    handleSupplyPageChange(page) {
      this.supplyParams.pageNum = page;
      this.fetchSupply();
    },
  },
  created(){
    // 使用深拷贝避免引用问题
    if (this.data && Object.keys(this.data).length > 0) {
      this.formData = JSON.parse(JSON.stringify(this.data));
    }
  },
  watch: {
    // 监听props变化，更新formData
    data: {
      handler(newVal) {
        if (newVal && Object.keys(newVal).length > 0) {
          this.formData = JSON.parse(JSON.stringify(newVal));
        }
      },
      deep: true
    }
  }
};
</script>

<style scoped>
/* 取消外部边框 */
.form-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background: none;
}

/* 标题样式 */
.section-title {
  font-size: 16px;
  font-weight: bold;
  margin: 20px 0 10px;
  display: flex;
  align-items: center;
}

/* 按钮居中 */
.button-group {
  text-align: center;
  margin: 30px 0;
}

.button-group .el-button {
  width: 150px;
}
</style>
