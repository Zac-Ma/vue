<template>
  <div>
    <MyHeader/>
    <!-- 传递背景图片、标题和公司名称给子组件 -->
    <navHeader
      title="发布技术难题"
      :companyName="companyName" 
    />

    <div class="content">
      <BasicInfoForm 
      :id = "id"
      />
    </div>

    <MyFoots/>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import navHeader from "@/components/resume/navHeader.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import BasicInfoForm from "@/components/myselfService/BasicInfoForm.vue"; 

export default {
  components: {
    MyHeader,
    navHeader,
    MyFoots,
    BasicInfoForm
  },
  data() {
    return {
      id: null,
      companyName: Cookies.get('companyName') || '',
    };
  },
  created() {
    // 获取路由参数中的id，如果没有则为null（新建模式）
    const id = this.$route.params.id;
    this.id = id || null;
  }
};
</script>

<style scoped>
.content {
  width: 800px;
  margin: 0 auto;
}
</style>
