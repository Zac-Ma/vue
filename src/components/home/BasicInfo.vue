<template>
  <div class="basic-info">
    <!-- 标题 -->
    <div class="title">
      <span class="bullet"></span>
      <h3>基本信息</h3>
    </div>

    <!-- 表单 -->
    <form class="form">
      <!-- 左侧部分 -->
      <div class="form-left">
        <!-- 企业名称 -->
        <div class="form-item">
          <label for="company">企业名称：</label>
          <select id="company" v-model="selectedCompany" @change="updateCreditCode">
            <option v-for="company in companies" :key="company.name" :value="company.name">
              {{ company.name }}
            </option>
          </select>
        </div>

        <!-- 联系人 -->
        <div class="form-item">
          <label for="contactName">联系人：</label>
          <input
            id="contactName"
            type="text"
            v-model="contactName"
            placeholder="请输入联系人姓名"
          />
        </div>
      </div>

      <!-- 右侧部分 -->
      <div class="form-right">
        <!-- 统一信用代码 -->
        <div class="form-item">
          <label for="creditCode">统一信用代码：</label>
          <input id="creditCode" type="text" :value="creditCode" readonly />
        </div>

        <!-- 联系电话 -->
        <div class="form-item">
          <label for="contactPhone">联系电话：</label>
          <input
            id="contactPhone"
            type="text"
            v-model="contactPhone"
            placeholder="请输入联系人电话"
          />
        </div>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "BasicInfo",
  props: {
    companies: {
      type: Array,
      required: true, // 企业名称及信用代码列表
    },
    defaultContactName: {
      type: String,
      required: false, // 默认联系人姓名
      default: "",
    },
    defaultContactPhone: {
      type: String,
      required: false, // 默认联系人电话
      default: "",
    },
  },
  data() {
    return {
      selectedCompany: this.companies[0]?.name || "", // 默认选中的企业
      creditCode: this.companies[0]?.creditCode || "", // 默认的统一信用代码
      contactName: this.defaultContactName, // 初始联系人姓名
      contactPhone: this.defaultContactPhone, // 初始联系人电话
    };
  },
  watch: {
    defaultContactPhone(newVal) {
      this.contactPhone = newVal; // 同步更新
    },
  },
  methods: {
    updateCreditCode() {
      const selected = this.companies.find(
        (company) => company.name === this.selectedCompany
      );
      if (selected) {
        this.creditCode = selected.creditCode;
      }
    },
  },
};
</script>

<style scoped>
.basic-info {
  font-family: Arial, sans-serif;
  background-color: #fff;
  max-width: 800px;
  margin: 20px auto 0;
}

.title {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.bullet {
  width: 8px;
  height: 8px;
  background-color: #007bff;
  margin-right: 20px;
}

.title h3 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.form {
  display: flex;
  justify-content: space-between;
}

.form-left,
.form-right {
  flex: 1;
  margin-right: 20px;
}

.form-right {
  margin-right: 0;
}

.form-item {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.form-item label {
  width: 120px;
  font-size: 14px;
  color: #333;
  text-align: right;
  margin-right: 10px;
}

.form-item select,
.form-item input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.form-item select:focus,
.form-item input:focus {
  border-color: #007bff;
  box-shadow: 0 0 4px rgba(0, 123, 255, 0.5);
  outline: none;
}

.form-item input[readonly] {
  background-color: #f9f9f9;
  color: #666;
  cursor: not-allowed;
}
</style>
