<template>
    <div>
        <MyHeader/>
       <!-- 传递背景图片、标题和公司名称给子组件 -->
    <navHeader
      title="培训服务咨询"
      :companyName="companyName"
    />

    <ConsultationForm
      :institutions="institutions"
      @submit="handleFormSubmit"
      @reset="handleFormReset"
    />

    <MyFoots/>
    </div>
</template>

<script>
import Cookies from "js-cookie";
import navHeader from "@/components/resume/navHeader.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import BasicInfo from "@/components/home/BasicInfo.vue";
import AppealForm from "@/components/home/AppealForm.vue";
import ConsultationForm from "@/components/home/ConsultationForm.vue";
import { getDict,consultation }  from '@/api/job/home';

export default{
    components:{
        MyHeader,
        navHeader,
        MyFoots,
        BasicInfo,
        AppealForm,
        ConsultationForm
    },
    data(){
        return{
          companyName: Cookies.get('companyName'),
          institutions: [],
        }
    },
    methods: {
        handleFormSubmit(formData) {
          formData.intentTrain = formData.intentTrain.join(", ");
          consultation(formData)
          .then(res => {
            if(res.code === 200){
               this.$message.success("操作成功");
            }else{
              this.$error.success("操作失败")
            }
          })
     
    },
    async loadDict() {
      try {
        const response = await getDict();
        if (response.code === 200) {
          this.institutions = response.data.map(d => d.dictLabel)
        } else {
          console.error("获取字典数据失败", response.msg);
        }
      } catch (error) {
        console.error("请求失败", error);
      }
    }
    
    
  },
  mounted(){
    this.loadDict();
  }
}

</script>

<style scoped>
.content{
    width: 800px;
    margin: 0 auto;
}


</style>