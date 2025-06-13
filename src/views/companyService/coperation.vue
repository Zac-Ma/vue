<template>
    <div v-loading = "loading">
        <MyHeader/>
        <!-- 传递背景图片、标题和公司名称给子组件 -->
        <navHeader
          title="项目合作咨询"
          :companyName="companyName"
        />

        <div class="content">
            <ChallengeInfoTable
          :title="'难题信息'"
          :data="challengeData"
        />

        <DifficutyForm 
        :formdData = "formdData"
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
import ChallengeInfoTable from "@/components/resume/ChallengeInfoTable.vue";
import DifficutyForm from "@/components/resume/DifficutyForm.vue";
import { difficultFill } from "@/api/myselfService/getlist";

export default {
  components: {
    MyHeader,
    navHeader,
    MyFoots,
    ChallengeInfoTable,
    DifficutyForm
  },
  data() {
    return {
      loading: true,
      challengeData: {},
      companyName: Cookies.get('companyName'),
      formdData: {}
    };
  },
  mounted() {
    const id = this.$route.params.id;
    if (id) {
      difficultFill(id)
        .then((res) => {
          this.loading = false;
          this.challengeData = {
            name: res.data.name || "",
            field: res.data.field || "",
            rewardAmount: (res.data.rewardAmount || "") + "万",
            deadline: res.data.deadline || "",
            collaborationMethod: res.data.cooperationType || "",
            creditCode: res.data.creditCode || "",
            companyName: res.data.companyName || "",
            contactPerson: res.data.contact || "",
            contactPhone: res.data.hotline || "",
            createTime:res.data.createTime || "",
          };
          this.formdData = {
            id: id,
            ...this.challengeData
          };
        })
        .catch((err) => {
          console.error('数据获取失败', err);
          this.loading = false;
          this.$message.error('获取难题信息失败，请重试！');
        });
    } else {
      this.loading = false;
    }
  }
 
};
</script>
<style scoped>
.content{
    width: 800px;
    margin: 0 auto;
}


</style>