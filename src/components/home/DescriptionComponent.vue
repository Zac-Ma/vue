<template>
  <div class="description-container">
    <h2 class="title">{{ title }}</h2>
    <p class="content" v-for="(paragraph, index) in paragraphs" :key="index">
      {{ paragraph }}
    </p>
  </div>
</template>

<script>
export default {
  name: "DescriptionComponent",
  props: {
    title: {
      type: String,
      required: true, // 标题由父组件传递
    },
    paragraphs: {
      type: Array,
      required: true, // 文字内容由父组件传递
    },
  },
};
</script>

<style scoped>
.description-container {
  padding: 10px 0;
  color: #333;
}

.title {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
}

.content {
  font-size: 14px;
  line-height: 1.8;
  margin-bottom: 10px;
  color: #666;
}
</style>
