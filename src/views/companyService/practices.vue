<template>
    <div class="container" v-loading = "loading">
        <MyHeader/>

        <div class="content">
            <CardDetail
            :imageUrl="imageUrl"
            :title="title"
            :company="company"
            :tags="tags"
            :description="description"
            :creditCode = "creditCode"
            serviceLink="/service-consultation"
            />
        </div>
   
       <MyFoots/>
      </div>
</template>

<script>
import { casesInfo } from '@/api/job/jobsearch';
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import CardDetail from "@/components/resume/CardDetail.vue";




export default{
    components:{
        MyHeader,
        MyFoots,
        CardDetail
    },
    data(){
        return {
            imageUrl:"",
            title:"",
            company:"",
            description:"",
            tags:[],
            loading:true,
            creditCode:"",
            }
        },
    created(){
        const id = this.$route.query.id;
        casesInfo(id)
        .then(res =>{
            this.imageUrl = res.data.image;
            this.title = res.data.projectCaseName;
            this.company = res.data.companyName;
            this.description = res.data.solutionDetails
            this.tags = res.data.schemeLabel.split(",").map(item => item.trim())
            this.creditCode = res.data.creditCode
        })
        .finally(()=>{
            this.loading = false
        })
    },
   
    
}

</script>

<style scope>
/* 整体布局 */
.container {
 margin: 0 auto;
}
.content{
    width: 800px;
    margin: 20px auto 50px;
}

</style>