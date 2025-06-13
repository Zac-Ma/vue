<template>
  <div>
    <MyHeader />
    <div class="announcement-page">
      <!-- 页面标题 -->
      <h1 class="announcement-title">{{ title }}</h1>

      <!-- 公告时间 -->
      <p class="announcement-time">{{ info }} | {{ date }}</p>

      <!-- 加载状态 -->
      <div v-if="isLoading" class="loading">加载中...</div>

      <!-- 公告内容 -->
      <div v-else class="announcement-content" >
        <p v-html="content"></p>
      </div>
    </div>
    <MyFoots />
  </div>
</template>

<script>
import { contacts } from "@/api/myselfService/noPublic";
import MyHeader from "@/components/menhu/MyHeader.vue";
import MyFoots from "@/components/menhu/MyFoots.vue";

export default {
  name: "AnnouncementPage",
  components: {
    MyHeader,
    MyFoots,
  },
  data() {
    return {
      title: "", // 公告标题
      date: "", // 公告时间
      info: "", // 公告分类
      content: "", // 公告内容
      isLoading: true, // 加载状态
    };
  },
  mounted() {
    const id = this.$route.params.id; // 获取路由中的 ID
    contacts(id)
      .then((res) => {
        // 请求成功后更新数据
        this.title = res.data.title;
        this.date = res.data.createTime;
        this.info = res.data.classifyId;
        this.content = res.data.content;
        this.isLoading = false; // 加载完成，设置为 false
      })
      .catch((err) => {
        // 请求失败时处理错误并结束加载状态
        console.error(err);
        this.isLoading = false; // 加载完成，设置为 false
      });
  },
};
</script>

<style scoped>
.announcement-page {
  max-width: 800px;
  margin: 40px auto;
  background-color: #fff;
  font-family: Arial, sans-serif;
  line-height: 1.8;
  color: #333;
}

.announcement-title {
  font-size: 24px;
  text-align: center;
  color: #444;
  margin-bottom: 10px;
}

.announcement-time {
  font-size: 14px;
  text-align: center;
  color: #888;
  margin-bottom: 20px;
}

.announcement-content p {
  font-size: 16px;
  margin-bottom: 15px;
  text-align: justify;
}
</style>
