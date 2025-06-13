<template>
  <div class="loan-type-component">
    <!-- 标题部分 -->
    <div class="header">
      <div class="indicator"></div>
      <span>{{ title }}</span>
    </div>
    <!-- 子标题部分 -->
    <div class="subheader">{{ subtitle }}</div>
  </div>
</template>

<script>
export default {
  name: "LoanTypeComponent",
  props: {
    title: {
      type: String,
      required: true, // 主标题是必传项
    },
    subtitle: {
      type: String,
      required: true, // 子标题是必传项
    },
  },
};
</script>

<style scoped>

.loan-type-component {
  font-family: Arial, sans-serif;
  margin: 20px 20px 30px 20px;
}

/* 标题部分样式 */
.header {
  display: flex; 
  align-items: center; 
  font-size: 16px; 
  color: #333; 
}

/* 小蓝方块样式 */
.header .indicator {
  width: 8px; 
  height: 8px; 
  background-color: #1890ff; 
  margin-right: 20px; 
}

/* 子标题样式 */
.subheader {
  margin-top: 20px;
  font-size: 14px; 
  color: #666; 
}
</style>
