<template>
  <div class="policy-report">
    <!-- 顶部背景 -->
    <div class="top-background">
      <img src="@/assets/img/match_policy.jpg" alt="背景图片" class="background-img" />
    </div>

    <!-- 标题部分 -->
    <div class="title-container">
      <div class="title-wrapper">
        <h3 class="title">{{ title }}</h3>
        <div class="title-underline"></div>
      </div>
      <!-- 判断显示公司名称或按钮组 -->
      <div v-if="companyName" class="company-name">
        <span>{{ companyName }}</span>
      </div>
      <div v-else class="button-group">
        <slot name="buttons"></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PolicyReport",
  props: {
    title: {
      type: String,
      required: true, // 标题文字
    },
    companyName: {
      type: String,
      required: false, // 公司名称（可选）
    },
  },
};
</script>

<style scoped>
/* 页面背景样式 */
.policy-report {
  font-family: Arial, sans-serif;
  background-color: #ffffff;
  padding-bottom: 20px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 顶部背景样式 */
.top-background {
  position: relative;
  width: 100%;
  background-color: #e0e0e0;
}
.background-img {
  object-fit: cover;
  height: 160px;
  width: 100%;
}

/* 标题部分样式 */
.title-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  background-color: #ffffff;
  position: relative;
  border-bottom: 2px solid #eeeeee;
  margin-top: -30px; /* 提升标题部分 */
  border-radius: 8px;
  width: 800px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
}

.title-wrapper {
  position: relative;
}
.title {
  font-size: 16px;
  color: #007bff; /* 蓝色字体 */
  margin: 0;
  font-weight: bold;
}
.title-underline {
  width: 100px;
    height: 4px;
    background-color: #007bff;
    position: absolute;
    bottom: -23px;
    left: 0;
    z-index: 0;
}

/* 公司名称样式 */
.company-name {
  font-size: 14px;
  color: #666666;
  white-space: nowrap;
}

/* 按钮组样式 */
.button-group {
  display: flex;
  gap: 10px; /* 按钮之间的间距 */
}
</style>
