<template>
  <div class="project-card">
    <!-- 卡片顶部 -->
    <div class="card-header">
      <!-- 小长方形 -->
      <div class="rectangle"></div>
      <!-- 金额和按钮 -->
      <div class="header-content">
        <span class="amount">¥ {{ amount }}</span>
        <el-button
          type="primary"
          size="mini"
          class="consult-button"
          @click="handleConsult"
        >
          {{ buttonText }}
        </el-button>
      </div>
    </div>

    <!-- 项目标题和公司名称 -->
    <div class="card-body">
      <p class="title">{{ title }}</p>
      <p class="company">{{ company }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProjectCard",
  props: {
    amount: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    buttonText: {
      type: String,
      required: true,
    },
  },
  methods: {
    handleConsult() {
      this.$emit("consult");
    },
  },
};
</script>

<style scoped>
.project-card {
  position: relative; /* 用于定位内部元素 */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 390px;
  padding: 20px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  background-color: #fff;
  font-family: Arial, sans-serif;
  margin-bottom: 16px;
}

/* 顶部样式 */
.card-header {
  position: relative; 
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: 10px;
}

/* 小长方形 */
.rectangle {
  position: absolute; 
  top: -20px;
  left: 0; 
  width: 20px; 
  height: 6px; 
  background-color: #007aff;
}

/* 金额和按钮 */
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.amount {
  font-size: 24px;
  font-weight: bold;
  color: #007aff;
}

.consult-button {
  font-size: 12px;
}

/* 中间内容样式 */
.card-body {
  margin-top: 10px;
}

.title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.company {
  font-size: 14px;
  color: #888;
}
</style>
