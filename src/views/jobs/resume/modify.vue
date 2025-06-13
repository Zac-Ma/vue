<template>
    <div>
        <MyHeader/>
      
    <navHeader title="个人简历修改"  />
    <RealNameForm />
    <BasicInfoForm />
    <MyFoots/>
    </div>
</template>

<script>
import navHeader from "@/components/resume/navHeader.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import AppealForm from "@/components/home/AppealForm.vue";
import RealNameForm from '@/components/resume/RealNameForm.vue';
import BasicInfoForm from '@/components/resume/BasicInfoForm.vue';

export default{
    components:{
        MyHeader,
        navHeader,
        MyFoots,
        AppealForm,
        RealNameForm,
        BasicInfoForm
    }, 
    data() {
    return {
      
    };
  },
  methods: {
    
  },
}

</script>

<style scoped>


</style>