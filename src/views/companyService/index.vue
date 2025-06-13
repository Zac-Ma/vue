<template>
  <div class="job-container" v-loading = "loading">
    <MyHeader/>
    <!-- 顶部背景 -->
    <div class="top-background"></div>

     <div class="navigation-container">
        <NavItem
        v-for="item in navItems"
        :key="item.title"
        :title="item.title"
        :icon="item.icon"
        :link="item.link"
        @navigate="handleNavigate"/>
      </div>

      <TitleSection
      :mainTitle="data.mainTitle"
      :subTitle="data.subTitle"
      :linkText="data.linkText"
      :linkUrl="data.linkUrl"
    />
      <!-- 数转案列 -->
    <div class="list">
        <CardList :cards="cardData" />
    </div>

    <div style="margin-top: -50px;">
      <TitleSection
      :mainTitle="data1.mainTitle"
      :subTitle="data1.subTitle"
      :linkText="data1.linkText"
      :linkUrl="data1.linkUrl"
      :marginTop="data1.top"
    />

    <div class="list">
        <WarehouseCardList 
        :cards="list" />
    </div>
    </div>

    <div style="margin-top: -50px;">
      <TitleSection
      :mainTitle="data2.mainTitle"
      :subTitle="data2.subTitle"
      :linkText="data2.linkText"
      :linkUrl="data2.linkUrl"
      :marginTop="data2.top"
    />

    <LogoGrid
      :logos="logoList"
      :columns="5"
      :gap="'10px'"
      style="margin-bottom: 50px;"
    />
    </div>
    <MyFoots/>
  </div>
</template>

<script>

import {cases, products,providers} from "@/api/job/jobsearch"
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import NavItem from "@/components/home/NavItem.vue";
import TitleSection from "@/components/home/TitleSection.vue";
import CardList from "@/components/resume/CardList.vue";
import WarehouseCardList from "@/components/resume/WarehouseCardList.vue";
import LogoGrid from "@/components/home/LogoGrid.vue";



export default {
  components: {
    MyHeader,
    MyFoots,
    NavItem,
    TitleSection,
    CardList,
    WarehouseCardList,
    LogoGrid,
  },
  data() {
    return {
       loading: true,
      logoList: [],
      cardData: [],

        navItems: [
        {
          title: "企业诊断",
          icon: require("@/assets/img/c1.png"), 
          link: "/companyService/inquireList",
        },
        {
          title: "技术难题",
          icon: require("@/assets/img/c2.png"), 
          link: "/companyService/technicalDifficulties",
        },
        {
          title: "企业融资",
          icon: require("@/assets/img/c3.png"), 
          link: "/companyService/businessFinancing",
        },
        {
          title: "企业诉求",
          icon: require("@/assets/img/c4.png"), 
          link: "/demand",
        },
      ],

      data: {
        mainTitle: "数转案例",
        subTitle: "Digital Transformation Case",
        linkText: "更多",
        linkUrl: "/companyService/cases",
      },
       data1: {
        mainTitle: "数转产品",
        subTitle: "Digital transformation products",
        linkText: "更多",
        linkUrl: "/companyService/digital",
        top:"50px"
      },
       data2: {
        mainTitle: "服务商",
        subTitle: "service provider",
        linkText: "更多",
        linkUrl: "/companyService/service",
        top:"50px"
      },
      
      list: [],

      paramCases:{
        pageNum:  1,
        pageSize: 2,
        // caseState:"成功"
      },

       paramProducts:{
        pageNum:  1,
        pageSize: 3,
      },
       paramProviders:{
        pageNum:  1,
        pageSize: 5,
      }


    }
  },
  methods: {
    
    handleNavigate(link) {
      this.$router.push(link); 
    },
    

  },
  mounted() {
    //数转案列
    cases(this.paramCases)
    .then(res =>{
      this.loading = false
      this.cardData = res.rows.slice(0,2).map(card =>{
        return{
          imageUrl: card.image,
          title: card.projectCaseName,
          company: card.companyName,
          tags: card.schemeLabel.split(",").map(item => item.trim()),
          link: `/companyService/practices?id=${card.id}`,
          description:card.solutionDetails,
        }
      })
    })
    .catch(res=>{
      console.log("数转案列数据请求失败",res)
    })

    //数转产品
    products(this.paramProducts)
    .then(res => {
      this.list = res.rows.slice(0,3).map(row => {
        return {
          imageUrl: row.image,  // 获取图片URL
          title: row.productName,  // 获取产品名称
          company: row.companyName,  // 获取公司名称
          tags: row.productLabeling ? row.productLabeling.split(",").map(item => item.trim()) : [],  // 处理标签字段，避免为空值时出错
          link: "/companyService/productInfo?id="+ row.id,   // 链接到产品详情页
          };

      })
    })

    // 服务商
    providers(this.paramProviders)
    .then(res => {
      this.logoList = res.rows.slice(0,5).map(row => {
        return {
          imageUrl: row.enterpriseImage,
          altText: row.companyName,
          caption: row.companyName,
          link: "/companyService/serviceDetails?id="+ row.id,   // 链接到产品详情页
        }
      })
    })

  },
};
</script>
<style scoped>
.job-container {
 margin: 0 auto;
}
.top-background {
  background: url('../../assets/img/match_policy.jpg') no-repeat center center;
  background-size: cover;
  height: 150px;
}

.navigation-container {
  display: flex;
  justify-content: space-evenly; 
  align-items: center;
  background: #fff;
  padding: 40px 60px;
  border-radius: 8px; 
  box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.1); 
  margin: -50px auto;
  width:800px;
}
.list{
    width: 800px;
    margin: 10px auto;
    display: flex;
    flex-wrap: wrap; 
    gap: 10px; 
}
</style>
