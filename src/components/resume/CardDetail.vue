<template>
  <div class="card-detail">
    <!-- 上部分：左右内容 -->
    <div class="top-section">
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
            class="tag"
          >
            {{ tag }}
          </el-tag>
        </div>
        <!-- 服务咨询按钮 -->
        <div class="service-button-container">
          <el-button
            type="primary"
            size="medium"
            @click="handleServiceClick(creditCode)"
            class="service-button"
          >
            服务咨询
          </el-button>
        </div>
      </div>
    </div>

    <!-- 下部分：描述内容 -->
    <p v-html="description" class="description"></p>
  </div>
</template>

<script>
export default {
  name: "CardDetail",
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
    },
    description: {
      type: String,
      required: true, // 描述
    },
    serviceLink: {
      required: true, // 服务咨询跳转路径
    },
    creditCode:{
      required: true, 
    }
  },
  methods: {
    handleServiceClick(creditCode) {
      this.$router.push("/companyService/serviceConsult?id="+creditCode); 
    },
  },
};
</script>

<style scoped>
.card-detail {
  background-color: #fff;
  overflow: hidden;
  padding: 20px;
  max-width: 1200px;
  margin: 20px auto;
  position: relative;
}

/* 上部分：左右内容 */
.top-section {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

/* 图片部分样式 */
.card-image {
  flex: 0 0 40%;
}
.image {
  width: 100%;
  height: auto;
  border-radius: 6px;
  object-fit: cover;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1); 
}

/* 右侧内容部分 */
.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

/* 标题样式 */
.title {
  font-size: 22px;
  font-weight: bold;
  margin: 0;
  color: #333;
  line-height: 1.4;
}

/* 公司名称样式 */
.company {
  font-size: 14px;
  color: #999;
  margin: 8px 0;
}

/* 标签样式 */
.tags {
  margin: 12px 0;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.tag {
  font-size: 12px;
  color: #555;
  border-radius: 16px;
}

/* 服务咨询按钮容器 */
.service-button-container {
  display: flex;
  justify-content: flex-end; /* 将按钮放置在最右侧 */
  margin-top: 12px; /* 调整与其他元素的间距 */
}

/* 服务咨询按钮样式 */
.service-button {
  background-color: #007bff;
  border-color: #007bff;
  color: #ffffff;
  transition: background-color 0.3s ease, transform 0.2s ease;
}
.service-button:hover {
  background-color: #0056b3;
  transform: translateY(-2px);
}

/* 描述样式 */
.description {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-top: 20px;
  text-align: justify;
  margin-bottom: 0;
}
</style>
