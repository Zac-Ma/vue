<template>
  <div class="warehouse-card" @click="handleBtn(link)">
    <!-- 图片部分 -->
    <div class="card-image">
      <img :src="imageUrl" alt="展示图片" class="image" />
    </div>

    <!-- 文字内容部分 -->
    <div class="card-content">
      <h3 class="title">{{ title }}</h3>
      <p class="company">{{ company }}</p>
      <div class="tags">
        <el-tag
          v-for="(tag, index) in tags.slice(0, maxTags)"
          :key="index"
          size="small"
          effect="plain"
          class="tag"
        >
          {{ tag }}
        </el-tag>
        <!-- 三点省略部分 -->
        <el-tag v-if="tags.length > maxTags" size="small" effect="plain" class="tag">
          ...
        </el-tag>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "WarehouseCard",
  props: {
    imageUrl: {
     
      required: true, // 图片的URL
    },
    title: {
      type: String,
      required: true, // 卡片标题
    },
    company: {
      type: String,
      required: true, // 公司名称
    },
    tags: {
      type: Array,
      default: () => [], // 标签数组
    },
    maxTags: {
      type: Number,
      default: 3, // 默认最多显示3个标签
    },
    link:{
       type: String,
      required: true,
    }

  },
  methods:{
    handleBtn(){
      this.$router.push(this.link)
    }
  }
};
</script>

<style scoped>
.warehouse-card {
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1); /* 提升阴影效果 */
  overflow: hidden;
  padding: 16px;
  display: flex;
  flex-direction: column;
 cursor: pointer; /* 鼠标悬停时显示手型 */
  transition: transform 0.2s ease;
}
.warehouse-card:hover {
  transform: translateY(-4px); /* 悬停时微微上移 */
}


/* 图片部分 */
.card-image {
  width: 100%;
  height: 180px;
  overflow: hidden;
  border-radius: 6px;
}
.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 内容部分 */
.card-content {
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 标题样式 */
.title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 0;
}

/* 公司名称样式 */
.company {
  font-size: 14px;
  color: #999;
  margin: 0;
}

/* 标签部分 */
.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap; /* 自动换行 */
}
.tag {
  font-size: 12px;
  color: #555;
  border-radius: 16px;
  background-color: #f4f4f5;
}
</style>
