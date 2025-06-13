<template>
    <div v-loading="loading">
        <MyHeader/>
        <!-- 传递背景图片、标题和公司名称给子组件 -->
        <navHeader
          title="专利合作申请"
          :companyName="companyName"
        />

        <PatentInfoTable :patentData="patentInfo" />
        <ApplicationForm :patentData="patentInfo"/>

        <MyFoots/>
    </div>
</template>

<script>
import Cookies from "js-cookie";
import navHeader from "@/components/resume/navHeader.vue";
import PatentInfoTable from "@/components/resume/PatentInfoTable.vue";
import ApplicationForm from "@/components/resume/ApplicationForm.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import { getPatenInfo } from '@/api/job/jobsearch';

export default {
  components: {
    navHeader,
    MyHeader,
    MyFoots,
    PatentInfoTable,
    ApplicationForm
  },

  data() {
    return {
      companyName: Cookies.get('companyName'),  
      loading: true, 
      patentInfo: {}, 
    };
  },

  mounted() {
    const id = this.$route.query.id;  // 从路由查询参数中获取专利 ID
    getPatenInfo(id)
      .then(res => {
        const respond = res.data
        this.patentInfo = {
          patentName: respond.patentName,
          applicant: respond.applicant,
          inventor: respond.inventor,
          applicationDate: respond.filingDate,
          expiryDate: respond.estimateDate,
          applicationNumber: respond.applicationNumber,
          publicationNumber:respond.applyPublishNumber,
          authorizationNumber: respond.authorizeAnnouncementNumber,
          priorityNumber: respond.priorityNumber,
        };
      })
      .catch(error => {
        console.error("请求失败:", error);
        this.$message.error("专利信息加载失败");
      })
      .finally(() => {
        this.loading = false;
      });
  }
};


</script>