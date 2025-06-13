<template>
  <div class="company-info">
    <span class="company-label">当前企业：</span>
    <el-select v-model="selectedCompany" @change="handleCompanyChange" placeholder="请选择企业">
      <el-option
        v-for="(company, index) in companyList"
        :key="index"
        :label="company"
        :value="company"
      />
    </el-select>
    <el-link type="primary" @click="$emit('switchCompany')">切换</el-link>
  </div>
</template>

<script>
export default {
  name: "CompanyInfo",
  props: {
    companyList: {
      type: Array,
      required: true,
    },
    defaultCompany: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      selectedCompany: this.defaultCompany, // 默认选中的企业
    };
  },
  methods: {
    handleCompanyChange(value) {
      this.$emit("companyChanged", value); // 通知父组件当前企业已经切换
    },
  },
};
</script>

<style scoped>
.company-info {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  font-size: 16px;
  color: #666;
}

.company-label {
  font-weight: bold;
  color: #333;
  margin-right: 10px;
}

.el-select {
  flex: 1;
  max-width: 300px;
  margin-right: 10px;
}

.el-link {
  font-size: 14px;
}
</style>
