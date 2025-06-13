

<template>
  <div>
    <MyHeader />
    <!-- 传递背景图片、标题和公司名称给子组件 -->
    <navHeader title="专家合作申请" :companyName="companyName" />
    <ExpertInfoTable :expertData="expertInfo" />
    <ApplicationExpert :patentData="expertInfo" />
    <MyFoots />
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { getExpertDetail } from '@/api/job/jobsearch'
import navHeader from "@/components/resume/navHeader.vue";
import ExpertInfoTable from "@/components/resume/ExpertInfoTable.vue";
import ApplicationExpert from "@/components/resume/ApplicationExpert.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue'

export default {
  components: {
    navHeader,
    MyHeader,
    MyFoots,
    ApplicationExpert,
    ExpertInfoTable
  },

  data() {
    return {
      id: null,
      companyName: Cookies.get('companyName'),
      expertInfo: {
        name: "",
        age: "",
        title: "",
        rank: "",
        university: "",
        education: "",
      },
      loading: false,  // 加载状态
    };
  },
  created() {
    this.id = this.$route.params.id;
    this.fetchData(this.id);
  },
  methods: {
    fetchData(id) {
      this.loading = true; // 开始加载
      getExpertDetail(id)
        .then((res) => {
          this.expertInfo = {
            name: res.data.expertName || "",
            age: res.data.age || "",
            title: res.data.technologyTitle || "",
            rank: res.data.titleLevel || "",
            university: res.data.graduateSchool || "",
            education: res.data.educational || "",
            id: this.id
          };
        })
        .catch((error) => {
          console.error("获取专家信息失败", error);
          this.$message.error("专家信息加载失败");
        })
        .finally(() => {
          this.loading = false; // 加载结束
        });
    }
  }
};
</script>



