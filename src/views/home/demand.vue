<template>
    <div v-loading = "loading">
        <MyHeader/>
    <navHeader
      title="企业诉求信息"
      :companyName="companyName"
    />

    <div class="content">
        <BasicInfo
        :companies="companies"
        :defaultContactName="userName"
        :defaultContactPhone="phoneNumber"
        />

        <AppealForm
        :appealTypes="requestType"
        :defaultAppealType="'经营困难'"
        :defaultDifficultyDescription="''"
        :defaultExpectedGoal="''"
        @submit="handleFormSubmit"
        @back="handleBack"
        />

    </div>

    <MyFoots/>
    </div>
</template>

<script>
import Cookies from "js-cookie";
import { demandInfo,demandBasicInfo} from '@/api/job/home';
import navHeader from "@/components/resume/navHeader.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import BasicInfo from "@/components/home/BasicInfo.vue";
import AppealForm from "@/components/home/AppealForm.vue";




export default{
    components:{
        MyHeader,
        navHeader,
        MyFoots,
        BasicInfo,
        AppealForm
    },
    data(){
        return{
            // dicts: ['request_type'],
            loading:true,
            requestType: ["经营困难", "人才困难", "技术困难","资源困难"], 
            companyName:Cookies.get('companyName'),
            userName:Cookies.get('userName'),
            creditCode: Cookies.get('creditCode'),
            phoneNumber:null,
            companies: [
              {
                name: Cookies.get('companyName'),
                creditCode: Cookies.get('creditCode'),
              },
            ],
          }
        },
    methods: {
    handleFormSubmit(formData) {
      const submitData = {
        ...formData, 
        companyName: this.companyName || "", 
        userName: this.userName || "", 
        creditCode: this.creditCode || "", 
        phoneNumber: this.phoneNumber || "", 
      };
      demandInfo(submitData)
      .then(res=>{
          if(res.code === 200){
            this.$message({
              message: '操作成功',
              type: 'success',
            });
          }else{
            this.$message.error('操作失败');
          }
      }) 
      .catch( err =>{
        console.log("数据请求失败",err)
      })
    },
    handleBack() {
      this.$router.go(-1);
    },
    
  },
  mounted(){
   demandBasicInfo(this.creditCode)
   .then(res =>{
    this.loading = false;
    if (res.rows[0].companyOfficeNumber) {
          this.phoneNumber = res.rows[0].companyOfficeNumber;
        } else {
          this.phoneNumber = ""; 
          console.log("未找到电话号码");
        }
   })  
  }
}

</script>

<style scoped>
.content{
    width: 800px;
    margin: 0 auto;
}
</style>