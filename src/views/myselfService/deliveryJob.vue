<template>
    <div>
        <MyHeader/>
       <!-- 传递背景图片、标题和公司名称给子组件 -->
    <navHeader
      title="发布岗位"
     :companyName="companyName" 
    />

    <div class="content">
        <JobForm v-model="formData" />
        <JobFormInfo 
        :formData="formData" 
        @submit="handleSubmit"
        @back = "handleBack"
         />
    </div>

    <MyFoots/>
    </div>
</template>

<script>
import {
  newJob,
  positionInfo

} from "@/api/myselfService/getlist";
import Cookies from "js-cookie";
import navHeader from "@/components/resume/navHeader.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import JobForm from "@/components/myselfService/JobForm.vue";
import JobFormInfo from "@/components/myselfService/JobFormInfo.vue";



export default{
    components:{
        MyHeader,
        navHeader,
        MyFoots,
        JobForm,
        JobFormInfo
    },
    data(){
        return{
         formData: {
        title: '',
        salaryLow: '',
        salaryHigh: '',
        educational: '研究生及以上',
        needSum: '',  // 计划招工
        companyName: Cookies.get('companyName'),  // 企业名称下拉框
        creditCode: Cookies.get('creditCode'),
        contactsName: '',
        contactsPhone: '',
        description:"",
        companyIntroduction:"",
        createBy:Cookies.get('userName')
      },

            companyName: Cookies.get('companyName') || '',
            jobDescription: '',
            companyDescription: '',
        }
    },
    methods: {
     handleSubmit(formData) {
      const submittedData = { ...formData, ...this.formData };
      newJob(submittedData)
      .then((res)=>{
         if(res.code == 200){
            this.$message({
          message: '修改成功',
          type: 'success'
        });
        }else{
          this.$message.error('修改失败');
        }

      })
    },


    handleBack() {
      // 处理返回操作
     this.$router.go(-1);

    }
  },
  created(){
    const userId = this.$route.params.id; 
    if(userId){
      positionInfo(userId)
      .then((res) =>{
            this.formData = {
              title : res.data.title,
              salaryLow : res.data.salaryLow,
              salaryHigh: res.data.salaryHigh,
              educational: res.data.educational, 
              needSum: res.data.needSum, 
              companyName: res.data.companyName, 
              creditCode:res.data.creditCode, 
              contactsName: res.data.contactsName, 
              contactsPhone:res.data.contactsPhone, 
              description:res.data.description, 
              companyIntroduction:res.data.companyIntroduction, 
              createBy:res.data.createBy
            }
      

      })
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