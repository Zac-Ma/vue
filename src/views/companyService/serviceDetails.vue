<template>
    <div class="container">
        <MyHeader/>

        <div class="content">
            <CardDetail
            :imageUrl="imageUrl"
            :title="title"
            :company="company"
            :tags="tags"
            :description="description"
            serviceLink="/service-consultation"
            :creditCode="creditCode"
            />

            <TabNavigation
            :tabs="tabNames"
            :defaultActive="0"
            @tab-change="onTabChange"
            /> 
            <div class="tab-content">
                <p v-if="activeTab === 0" v-html="description"></p>
                <p v-if="activeTab === 1">这是第二个选项卡的内容</p>
                <p v-if="activeTab === 2">这是第三个选项卡的内容</p>
                <p v-if="activeTab === 3">这是第四个选项卡的内容</p>
                <p v-if="activeTab === 4">这是第五个选项卡的内容</p>
            </div>
        
        </div>

        
   
       <MyFoots/>
      </div>
</template>

<script>
import { servicerInfo } from "@/api/job/jobsearch"; 
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import CardDetail from "@/components/resume/CardDetail.vue";
import TabNavigation from "@/components/resume/TabNavigation.vue";




export default{
    components:{
        MyHeader,
        MyFoots,
        CardDetail,
        TabNavigation
    },
    data(){
        return {
            tabNames: ["企业简介", "服务产品", "解决方案","项目案例","企业视频"], 
            activeTab: 0, 
            imageUrl:"",
            title:"",
            tags:"",
            company:"",
            description:"",
            creditCode:"",
           
        }
    },
    methods: {
    onTabChange(index) {
      this.activeTab = index; // 更新选中的标签
    },
},

created(){
     const id = this.$route.query.id;
     servicerInfo(id)
     .then( res =>{
        this.imageUrl = res.data.enterpriseImage
        this.title = res.data.companyName
        this.company = res.data.companyRegisteredAddress
        this.tags = res.data.label.split(",").map(item => item.trim())
        this.description = res.data.description
        this.creditCode = res.data.creditCode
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

.tab-content {
  margin-top: 20px;
  font-size: 14px;
  color: #333;
}

</style>