<template>
  <div class="property-certificate">
    <!-- 不动产权证部分 -->
    <div class="certificate-section">
      <div class="section-title">不动产权证</div>
      <div class="upload-section">
        <el-upload
          class="upload-btn"
          :action="uploadUrl"
          :on-success="handlePropertyCertUploadSuccess"
          :before-upload="beforeUpload"
          :on-error="handleUploadError"
          :file-list="propertyFileList"
          :headers="headers"
        >
          <el-button type="primary">上传附件</el-button>
        </el-upload>
      </div>
      
      <el-form :model="formData" label-width="120px">
        <el-form-item label="不动产权证编号">
          <el-input v-model="formData.propertyRightsCode" placeholder="请输入不动产权证编号"></el-input>
        </el-form-item>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="地块面积">
              <el-input v-model="formData.landArea" placeholder="请输入地块面积">
                <template #append>㎡</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="厂房面积">
              <el-input v-model="formData.factoryArea" placeholder="请输入厂房面积">
                <template #append>㎡</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="容积率">
              <el-input v-model="formData.plotRatio" placeholder="请输入容积率" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="建筑密度">
              <el-input v-model="formData.coveredArea" placeholder="请输入建筑密度" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="绿地率">
          <el-input v-model="formData.greeninRate" placeholder="请输入绿地率" disabled></el-input>
        </el-form-item>
      </el-form>
    </div>

    <!-- 房产证部分 -->
    <div class="certificate-section">
      <div class="section-title">房产证</div>
      <div class="upload-section">
        <el-upload
          class="upload-btn"
          :action="uploadUrl"
          :on-success="handleHouseCertUploadSuccess"
          :before-upload="beforeUpload"
          :on-error="handleUploadError"
          :file-list="houseFileList"
          :headers="headers"
        >
          <el-button type="primary">上传附件</el-button>
        </el-upload>
      </div>
    </div>

    <!-- 保存按钮 -->
    <div class="action-footer">
      <el-button type="primary" @click="submitPropertyCertificate">保存</el-button>
    </div>
  </div>
</template>

<script>
import { propertyCertificate } from "@/api/myselfService/getlist";
import { getToken } from "@/utils/auth";
import Cookies from 'js-cookie';

export default {
  data() {
    return {
      formData: {
        companyName: '', // 企业名称
        creditCode: '', // 企业编码
        propertyRightsCode: '', // 不动产权证编号
        landArea: '', // 地块面积
        factoryArea: '', // 厂房面积
        propertyRightName: '', // 产权文件名称
        propertyRightUrl: '', // 产权文件url
        housePropertyName: '', // 房产证名称
        housePropertyUrl: '', // 房产证url
        greeninRate: '', // 绿化率
        plotRatio: '', // 容积率
        coveredArea: '', // 建筑面积
        housePropertyCode: '', // 房产证编码
      },
      propertyFileList: [], // 不动产权证文件列表
      houseFileList: [], // 房产证文件列表
      uploadUrl: process.env.VUE_APP_BASE_API + '/common/upload', // 上传地址
      headers: {
        Authorization: 'Bearer ' + getToken()
      }
    }
  },
  created() {
    // 从cookie获取企业信息
    this.formData.companyName = Cookies.get('companyName')
    this.formData.creditCode = Cookies.get('creditCode')
  },
  computed: {
    // 计算容积率
    calculatedFloorAreaRatio() {
      if (this.formData.landArea && this.formData.factoryArea) {
        return (this.formData.factoryArea / this.formData.landArea).toFixed(2)
      }
      return ''
    }
  },
  watch: {
    // 监听地块面积和厂房面积的变化，自动计算容积率
    'formData.landArea': {
      handler(newVal) {
        if (newVal && this.formData.factoryArea) {
          this.formData.plotRatio = this.calculatedFloorAreaRatio
        }
      }
    },
    'formData.factoryArea': {
      handler(newVal) {
        if (newVal && this.formData.landArea) {
          this.formData.plotRatio = this.calculatedFloorAreaRatio
        }
      }
    }
  },
  methods: {
    // 上传前的验证
    beforeUpload(file) {
      const isValidSize = file.size / 1024 / 1024 < 10 // 限制文件大小为10MB
      if (!isValidSize) {
        this.$message.error('文件大小不能超过10MB!')
        return false
      }
      return true
    },
    
    // 不动产权证上传成功处理
    handlePropertyCertUploadSuccess(response, file, fileList) {
      console.log('不动产权证上传响应:', response)
      if (response.code === 200) {
        this.$message.success('上传成功')
        this.propertyFileList = fileList
        this.formData.propertyRightUrl = response.url || response.data
        this.formData.propertyRightName = file.name
      } else {
        this.$message.error('上传失败')
        console.error('上传失败:', response)
      }
    },
    
    // 房产证上传成功处理
    handleHouseCertUploadSuccess(response, file, fileList) {
      console.log('房产证上传响应:', response)
      if (response.code === 200) {
        this.$message.success('上传成功')
        this.houseFileList = fileList
        this.formData.housePropertyUrl = response.url || response.data
        this.formData.housePropertyName = file.name
      } else {
        this.$message.error('上传失败')
        console.error('上传失败:', response)
      }
    },
    
    // 上传失败处理
    handleUploadError(err) {
      console.error('上传错误:', err)
      this.$message.error(err.message || '上传失败，请重试')
    },

    // 提交产权证信息
    submitPropertyCertificate() {
      // 表单验证
      if (!this.formData.propertyRightsCode) {
        this.$message.warning('请输入不动产权证编号')
        return
      }
      if (!this.formData.propertyRightUrl) {
        this.$message.warning('请上传不动产权证文件')
        return
      }

      const params = {
        companyName: this.formData.companyName,
        creditCode: this.formData.creditCode,
        propertyRightsCode: this.formData.propertyRightsCode,
        landArea: this.formData.landArea,
        factoryArea: this.formData.factoryArea,
        propertyRightName: this.formData.propertyRightName,
        propertyRightUrl: this.formData.propertyRightUrl,
        housePropertyName: this.formData.housePropertyName,
        housePropertyUrl: this.formData.housePropertyUrl,
        greeninRate: this.formData.greeninRate,
        plotRatio: this.formData.plotRatio,
        coveredArea: this.formData.coveredArea,
        housePropertyCode: this.formData.housePropertyCode
      }

      propertyCertificate(params).then(res => {
        if (res.code === 200) {
          this.$message.success('保存成功')
          this.$emit('save-success')
        } else {
          this.$message.error(res.msg || '保存失败')
        }
      }).catch(err => {
        this.$message.error('保存失败')
        console.error(err)
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.property-certificate {
  .certificate-section {
    padding: 20px 20px 0 20px;
    background: #fff;
    border-radius: 4px;
    
    .section-title {
      font-size: 18px;
      margin-bottom: 20px;
      color: #303133;
    }
  }
  
  .el-form {
    margin-top: 20px;
  }
  
  .upload-btn {
    display: inline-block;
  }

  .action-footer {
    text-align: center;
    margin-top: 20px;
    
    .el-button {
      min-width: 120px;
    }
  }
}
</style> 