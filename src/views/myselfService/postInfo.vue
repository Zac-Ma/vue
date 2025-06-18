<template>
    <div>
        <MyHeader/>
       <!-- 传递背景图片、标题和公司名称给子组件 -->
    <navHeader
      title="供应信息发布"
    />

    <FormComponent :data="data"></FormComponent>

    <MyFoots/>
    </div>
</template>

<script>
import { supplyRecordInfo } from "@/api/myselfService/getlist";
import navHeader from "@/components/resume/navHeader.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import FormComponent from "@/components/myselfService/FormComponent.vue";




export default{
    components:{
        MyHeader,
        navHeader,
        MyFoots,
        FormComponent
    },
    data(){
        return{
            data:{}

        }
    },
    methods: {

    },
  created(){
    const userId = this.$route.params.id;
    // const status = this.$route.params.status;
  
    if(userId){
      supplyRecordInfo(userId)
      .then((res) =>{
        // console.log("res",res)
        this.data = res.data;
      })
    }

  }
};

</script>

