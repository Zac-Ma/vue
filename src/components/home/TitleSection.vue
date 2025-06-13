<template>
  <div class="title-section">
    <!-- 左侧标题部分 -->
    <div class="title-wrapper">
      <h1 class="title-main">{{ mainTitle }}</h1>
      <span class="title-sub">{{ subTitle }}</span>
    </div>
    <!-- 右侧链接 -->
    <router-link v-if="linkText && linkUrl" :to="linkUrl" class="more-link">
      {{ linkText }}
    </router-link>
  </div>
</template>

<script>
export default {
  name: "TitleSection",
  props: {
    mainTitle: {
      type: String,
      required: true, // 必传中文标题
    },
    subTitle: {
      type: String,
      default: "", 
    },
    linkText: {
      type: String,
      default: "", 
    },
    linkUrl: {
      type: String,
      default: "#", 
    },
    top:{
        type: String,
      default: "100px", 
    }
  },
};
</script>

<style scoped>
.title-section {
  display: flex;
  justify-content: space-between; 
  align-items: center; 
  background-color: #fff; 
  width:800px;
  margin:100px auto 10px;
}


.title-wrapper {
  display: flex; 
  align-items: baseline; 
}

.title-main {
  font-size: 20px; 
  font-weight: bold; 
  color: #333; 
  margin: 0; 
  margin-right: 10px; 
}

.title-sub {
  font-size: 14px; 
  color: #999; 
}

.more-link {
  font-size: 14px; 
  color: #007bff; 
  text-decoration: none; 
  cursor: pointer; 
}

.more-link:hover {
  text-decoration: underline; 
}
</style>
