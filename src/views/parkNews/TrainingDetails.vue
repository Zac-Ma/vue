<template>
<div>

    <MyHeader/>
  <div class="training-details">
    <!-- 标题 -->
    <h1 class="training-title">{{ title }}</h1>
    <p class="training-time">{{ noticeType }} | {{ date }}</p>

    <!-- 报名对象 -->
    <section class="training-section">
      <h2><span class="dot"></span>报名对象</h2>
      <p>{{ target }}</p>
    </section>

    <!-- 报名网址 -->
    <section class="training-section">
      <h2><span class="dot"></span>报名网址</h2>
      <a :href="url" target="_blank" class="training-link">{{ url }}</a>
    </section>

    <!-- 报名时间 -->
    <section class="training-section">
      <h2><span class="dot"></span>报名时间</h2>
      <p>{{ registrationTime }}</p>
    </section>

    <!-- 培训内容 -->
    <section class="training-section">
      <h2><span class="dot"></span>培训内容</h2>
      <p>{{ content }}</p>
    </section>

    <!-- 培训简介 -->
    <section class="training-section">
      <h2><span class="dot"></span>培训简介</h2>
      <p>{{ introduction }}</p>
    </section>

    <!-- 相关资料 -->
    <section class="training-section">
      <h2><span class="dot"></span>相关资料</h2>
      <div class="resources">
        <img
          v-for="(image, index) in resources"
          :key="index"
          :src="image"
          alt="相关资料"
          class="resource-image"
        />
      </div>
    </section>
  </div>
<MyFoots/>

  </div>
</template>

<script>
import {
   training
} from "@/api/myselfService/parkNews";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
export default {
    components:{
        MyHeader,
        MyFoots
    },
  name: "TrainingDetails",
  data() {
  return {
    title: "",
    noticeType: "培训通知",
    date: "",
    target: "",
    url: "",
    registrationTime: "",
    content: "",
    introduction: "",
    resources: [], // 默认空数组，动态加载资源
  };
},
mounted() {
  const id = this.$route.params.id; // 获取路由中的 ID 参数
  training(id)
    .then((res) => {
      // 使用接口数据填充组件内容
      this.title = res.data.title;
      this.date = res.data.createTime;
      this.target = res.data.enrollObject;
      this.url = res.data.enrollWebsite;
      this.registrationTime = res.data.enrollTime;
      this.content = res.data.institutionIntroduction;
      this.introduction = res.data.trainContent;

      // 如果 relatedMaterial 存在且非空，则分割成数组
      if (res.data.relatedMaterial) {
        const relatedMaterialArray = res.data.relatedMaterial.split(",");
        this.resources = this.resources.concat(relatedMaterialArray);
      }
    })
    .catch((err) => {
      console.error("请求数据失败:", err);
    });
},

};
</script>

<style scoped>
/* 整体布局 */
.training-details {
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  background-color: #fff;
  font-family: Arial, sans-serif;
  line-height: 1.8;
  color: #333;
}

/* 标题 */
.training-title {
  font-size: 24px;
  text-align: center;
  color: #444;
  margin-bottom: 10px;
}

.training-time {
  font-size: 14px;
  text-align: center;
  color: #888;
  margin-bottom: 20px;
}

/* 每个部分 */
.training-section {
  margin-bottom: 20px;
}

.training-section h2 {
  font-size: 18px;
  color: #333;
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.training-section h2 .dot {
  width: 8px;
  height: 8px;
  background-color: #007bff;
  margin-right: 20px;
}

.training-section p,
.training-section a {
  font-size: 16px;
  color: #555;
}

.training-link {
  color: #007bff;
  text-decoration: none;
}

.training-link:hover {
  text-decoration: underline;
}

/* 相关资料 */
.resources {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.resource-image {
  width: 150px;
  height: 150px;
}
</style>
