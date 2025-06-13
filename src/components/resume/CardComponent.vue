<template>
  <div class="card-container" @click="handleClick">
    <!-- 左侧图片部分 -->
    <div class="card-image">
      <img :src="imageUrl" alt="展示图片" class="image" />
    </div>

    <!-- 右侧内容部分 -->
    <div class="card-content">
      <h3 class="title">{{ title }}</h3>
      <p class="company">{{ company }}</p>
      <div class="tags">
        <el-tag
          v-for="(tag, index) in tags"
          :key="index"
          size="small"
          effect="plain"
        >
          {{ tag }}
        </el-tag>
      </div>
     <p v-html="description" class="description"></p>

    </div>
  </div>
</template>

<script>
export default {
  name: "CardComponent",
  props: {
    imageUrl: {
      required: true, // 图片的URL
    },
    title: {
      required: true, // 卡片标题
    },
    company: {
      required: true, // 公司名称
    },
    tags: {
      type: Array,
      default: () => [], // 标签数组
    },
    description: {
      required: true, // 卡片描述
    },
    link:{
        required: true, //跳转链接
    }
  },
  methods: {
    handleClick() {
      this.$router.push(this.link); 
    },
  }
};
</script>

<style scoped>
.card-container {
  display: flex;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  padding: 16px;
  max-width: 800px;
  margin: 0 auto;
  cursor: pointer; /* 鼠标悬停时显示手型 */
  transition: transform 0.2s ease;
}
.card-container:hover {
  transform: translateY(-4px); /* 悬停时微微上移 */
}

.card-image {
  flex: 0 0 40%;
  margin-right: 16px;
}

.image {
  width: auto;
  height:150px ;
  border-radius: 4px;
  object-fit: cover;
}

.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.title {
  font-size: 18px;
  font-weight: bold;
  margin: 0;
  color: #333;
}

.company {
  font-size: 14px;
  color: #999;
  margin: 8px 0;
}

.tags {
  margin: 4px 0;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}


.description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  text-overflow: ellipsis;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2; /* 显示两行后省略 */
  -webkit-box-orient: vertical;
}
</style>
