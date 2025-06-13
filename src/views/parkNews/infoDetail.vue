<template>
  <div>
     <MyHeader/>
    <div class="announcement-page">
    <!-- 页面标题 -->
    <h1 class="announcement-title">{{ title }}</h1>
    <!-- 公告时间 -->
    <p class="announcement-time">{{ info }} | {{ date }}</p>
    <!-- 公告内容 -->
    <div class="announcement-content">
      <p>{{ content }}</p>
    </div>
  </div>
  <MyFoots/>
  </div>
</template>

<script>
import {
   contacts
} from "@/api/myselfService/parkNews";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
export default {
  name: "AnnouncementPage",
  components:{
    MyHeader,
    MyFoots
  },
  data() {
    return {
      title: "", // 公告标题
      date: "", // 公告时间
      info:"",
      content: "",
    };
  },
  mounted() {
    const id = this.$route.params.id;
    contacts(id).then((res)=>{
        this.title = res.data.title;
        this.date = res.data.createTime
        this.info = res.data.classifyId
        this.content = res.data.content
    }).catch((err)=>{
        console.error(err)
    })
  },
  watch:{
    // 监听路由参数 id 的变化
    '$route.params.id'(newId, oldId) {
      if (newId !== oldId) {
        this.fetchData(newId); // 当 id 改变时重新获取数据
      }
    }
  }
}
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
