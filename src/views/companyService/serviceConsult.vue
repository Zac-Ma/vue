<template>
    <div>
        <MyHeader/>
       <!-- 传递背景图片、标题和公司名称给子组件 -->
    <navHeader
      title="数转服务咨询"
      :companyName="companyName"
    />

    <ServiceInfo
      :infoData="infoData"
      :longitude="longitude"
      :latitude="latitude"
    />

    <div class="requirement-page">
        <RequirementForm
        :companies="companies"
        :default-credit-code="creditCode"
        @submit="handleFormSubmit"
        @back="handleBack"
    />
  </div>

    <MyFoots/>
    </div>
</template>

<script>
import Cookies from "js-cookie";
import { providerInfo } from '@/api/job/jobsearch';
import navHeader from "@/components/resume/navHeader.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue'
import ServiceInfo from "@/components/resume/ServiceInfo.vue";
import RequirementForm from "@/components/resume/RequirementForm.vue";

export default{
    components:{
        MyHeader,
        navHeader,
        MyFoots,
        ServiceInfo,
        RequirementForm
    },
    data(){
        return{
          companyName: Cookies.get('companyName'),
          creditCode: Cookies.get('creditCode'),
          infoData: [],
          longitude:"",
          latitude:"",
          companies: [
             { label: Cookies.get('companyName'), value: Cookies.get('companyName') },
            ],

        }
    },
    methods: {
    handleFormSubmit(formData) {
      // console.log("提交的表单数据：", formData);
      // this.$message.success("父组件接收到表单数据！");
    },
    handleBack() {
      this.$router.go(-1)
    },

    getProviderInfo(id){
      providerInfo(id)
      .then(res =>{
         this.infoData = res.rows[0] ? [
            { label: "公司名称", value: res.rows[0].companyName },
            { label: "公司地址", value: res.rows[0].companyRegisteredAddress },
            { label: "公司官网", value: res.rows[0].website },
            { label: "联系电话", value: res.rows[0].companyOfficeNumber },
            { label: "联系邮箱", value: res.rows[0].mailbox },
          ] : this.infoData;

          this.longitude = res.rows[0].longitude;
          this.latitude = res.rows[0].latitude;
      })
    }
  },
  mounted(){
    const id = this.$route.query.id;
    this.getProviderInfo(id)
  }

}
</script>
