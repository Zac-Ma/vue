<template>
    <div class="container">
        <MyHeader/>

        <div class="content">
            <CardDetail
            :imageUrl="imageUrl"
            :title="title"
            :company="companyName"
            :tags="tags"
            :description="description"
            :creditCode = "creditCode"
            serviceLink="/service-consultation"
            />

            <FileTable :files="fileData" />

            <TabNavigation
            :tabs="tabNames"
            :defaultActive="0"
            @tab-change="onTabChange"
            />
             <div class="tab-content">
                <p v-if="activeTab === 0" v-html="productDetails"></p>
                <p v-if="activeTab === 1" v-html="customerStories"></p>
            </div>
        
        </div>

        
   
       <MyFoots/>
      </div>
</template>

<script>
import { digitalInfo } from '@/api/job/jobsearch';
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import CardDetail from "@/components/resume/CardDetail.vue";
import FileTable from "@/components/resume/FileTable.vue";
import TabNavigation from "@/components/resume/TabNavigation.vue";




export default{
    components:{
        MyHeader,
        MyFoots,
        CardDetail,
        FileTable,
        TabNavigation
    },
    data(){
        return {
            tabNames: ["产品简介", "产品案例"], 
            activeTab: 0, 

            fileData: [],

                imageUrl:"",
                companyName:"",
                title:"",
                tags:"",
                description:"",
                productDetails:"",
                customerStories:"",
                creditCode: "",
           
        }
    },
    methods: {
    onTabChange(index) {
      this.activeTab = index; // 更新选中的标签
    },
},
 created(){
        const id = this.$route.query.id;
        digitalInfo(id)
        .then(res =>{
            this.imageUrl = res.data.image;
            this.title = res.data.productName;
            this.companyName = res.data.companyName;
            this.description = res.data.description
            this.tags = res.data.productLabeling.split(",").map(item => item.trim())
            this.creditCode = res.data.creditCode
            this.productDetails = res.data.productDetails  
            this.customerStories = res.data.customerStories

            //下载资料表格
            const rawEnclosure = res.data.enclosure;
            try {
                const parsed = JSON.parse(rawEnclosure);
                this.fileData = parsed.map(obj => {
                    return {
                        name: obj.name,
                        url: obj.url
                        };
                });
                } catch (err) {
                    console.error("JSON 解析失败:", err);
                }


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

.tab-content {
  margin-top: 20px;
  font-size: 14px;
  color: #333;
}

</style>