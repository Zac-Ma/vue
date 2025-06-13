<template>
  <div class="job-container" v-loading="loading">
    <MyHeader/>
    <!-- 顶部背景 -->
    <!-- <div class="top-background">
        <InfoCard
        :title="info.title"
        :description="info.description"
        @details="goToDetails"
        />
    </div>

    <StatsCard :stats="statistics" /> -->

    <ImageCard
      :imageUrl="imageUrl"
      :description="description"
    />

    <NotificationBar
      :tag="'通知公告'"
      :title="'关于2024年度人事考试报名缴费的通知'"
      :moreText="'更多'"
      @more-click="handleMoreClick"
      style="margin-top: 30px;"
    />

    <!-- <router-link to="/hiringActivity" class="activity-link">
      <p>活动入口</p>
    </router-link> -->

    <div class="main-page">
        <!-- 左侧轮播图 -->
         <Carousel :slides="carouselSlides" />
         <!-- 右侧活动列表 -->
          <ActivityList 
          :activities="activities"
          />
    </div>

     <LinkCard 
      icon="@/assets/img/chatbot.svg" 
      label="智能小福" 
      link="/chatbot"
      style="position: fixed;
      top:300px;
      z-index:100;
      right:200px;"
    />
   
    <div class="app">
       <ServiceHall
      :title="serviceTitle"
      :illustration="illustrationUrl"
      :leftList="leftItems"
      :rightList="rightItems"
      :link = "link"
      :description = "descriptionIndividual"
    />

    <ServiceHall
      :title="title"
      :illustration="illustration"
      :leftList="left"
      :rightList="right"
       :link = "link"
       :description = "descriptionCompnay"
    />
    </div>

    <div class="container">
        <InfoSection
         :title="'产业资讯'"
         :items="industryInfo" 
         :moreLink="industryMoreLink"
         />
        <InfoSection 
        :title="'培训信息'" 
        :items="trainingInfo"
        :moreLink="trainingMoreLink"
        />
    </div>

    <!-- 重点企业 -->
    <div>
      <KeyEnterprises :categories="categories" />
    </div>

    <div class ="ContactUs">
        <ContactUs
        title="联系我们"
        subtitle="Contact Us"
        address="安福工业园"
        phone="0796-7388999"
        :latitude="27.39210"
        :longitude="114.68594"
        mapKey="d624d6f0c4e97bfcc57462360639eade"
        />
    </div>
    <MyFoots/>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { getVideo,
  getActivity,
  getList,
  getBanner,
  getNews,
  getTraining,
  emphasisCompany
 } from '@/api/job/home';
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import InfoCard from '@/components/home/InfoCard.vue';
import StatsCard from '@/components/home/StatsCard.vue';
import NotificationBar from '@/components/home/NotificationBar.vue';
import Carousel from '@/components/home/Carousel.vue';
import ActivityList from '@/components/home/ActivityList.vue';
import ServiceHall from '@/components/home/ServiceHall.vue';
import InfoSection from '@/components/home/InfoSection.vue';
import ContactUs from "@/components/home/ContactUs.vue";
import LinkCard from "@/components/home/LinkCard.vue";
import ImageCard from "@/components/home/ImageCard.vue";
import KeyEnterprises from "@/components/home/KeyEnterprises.vue"


export default {
  components: {
    MyHeader,
    MyFoots,
   InfoCard,
   StatsCard,
   NotificationBar,
   Carousel,
   ActivityList,
   ServiceHall,
   InfoSection,
   ContactUs,
   LinkCard,
   ImageCard,
   KeyEnterprises
  },
  data() {
    return {
      loading: true,
        serviceTitle: '个人服务大厅',
         illustrationUrl: require('@/assets/img/u1.png'),
         
         leftItems: [
        { label: '', link: '/publicService/policyDetail' }
      ],

      imageUrl:  require('@/assets/img/homeTop.jpg'), 
      description: '本园区始建于2002年4月，2006年经省政府批准为省级工业园区，2019年成功更名为省级“高新技术产业园区”，作为省级循环化试点园区。',
    

      rightItems: [
        { id:1, icon: require('@/assets/img/u2.jpg'), label: '园区招聘',link: '/jobs/job' },
        { id:2, icon: require('@/assets/img/u3.jpg'), label: '园区公交' ,link: ''},
        { id:3, icon: require('@/assets/img/u4.jpg'), label: '园区活动',link: '/parkNews' },
        { id:4, icon: require('@/assets/img/u5.jpg'), label: '供需交流' ,link: '/communication'},
        { id:5, icon: require('@/assets/img/u6.jpg'), label: '培训机构',link: '/trainingInfo' },
        { id:6, icon: require('@/assets/img/u7.jpg'), label: '培训咨询',link: '/consult' },
      ],

      descriptionIndividual:"个人相关的政策事项查看/办理",
      descriptionCompnay:"企业相关的政策事项查看/办理",

      title: '企业服务大厅',
         illustration: require('@/assets/img/u8.png'), 
         left: [
        { label: '', link: '/publicService/policyDetail' }
      ],
      right: [
        { icon: require('@/assets/img/u9.jpg'), label: '企业招人',link: '' },
        { icon: require('@/assets/img/u10.jpg'), label: '技术难题',link: '' },
        { icon: require('@/assets/img/u11.jpg'), label: '企业培训',link: '/consult' },
        { icon: require('@/assets/img/u12.jpg'), label: '企业融资',link: '/companyService/businessFinancing' },
        { icon: require('@/assets/img/u13.jpg'), label: '企业数转',link: '/companyService/cases'},
        { icon: require('@/assets/img/u14.jpg'), label: '企业诊断',link: '/companyService/inquireList' },
      ],

      link:"/myProjectPolicy",

        statistics: [
        { title: "工业总产值", value: "0亿元" },
        { title: "高新技术企业", value: "0家" },
        { title: "专利申请量", value: "0" },
        { title: "规划面积", value: "0" },
      ],
        info: {
            title: '江西安福高新技术产业园',
            description:
            '始建于2002年4月，2006年经省政府批准为省级工业园区和省级民营科技园，2019年成功更名为省级“高新技术产业园区”。安福高新园区作为省级循环化试点园区，一直以发展循环经济、低碳经济、建设资源节约型和环境友好型园区为指导思想，以节能减排、废物综合利用为导向，依托园区现有产业，发展和壮大绿色产业，积极建设绿色园区。',
        },

        // 左侧轮播图数据
      carouselSlides: [
        {
          image: '', 
          title: '',
          likes: 1983,
        },],
      // 右侧活动列表数据
      activities: [
        {
          image: '', 
          title: '',
          tags: [],
          date: '',
          deadline: '',
          location: '',
          id: "",
        }
        
      ],

      industryInfo: [],
      trainingInfo: [],
      industryMoreLink: "/parkNews", // 产业资讯的更多链接
      trainingMoreLink: "/parkNews", // 培训信息的更多链接

      categories: [], //重点企业

       

    }
  },
  methods: {

    fetchData(){
      getVideo()
      .then((response)=>{
        this.carouselSlides = response.rows.map((items,index)=>({
          ...this.carouselSlides[index],
          image:items.image,
          title:items.title,
          likes:items.favorCount,

        }))
          
      })
      .catch((error)=>{
          console.log("数据请求失败",error)
      })

      getActivity()
      .then((res)=>{
      this.activities = res.rows.slice(0, 2).map((items, index) => ({
        ...this.activities[index], 
        image: items.activityPhoto,
        title: items.title,
        location: items.activityPlace,
        date: items.activityTime,
        id: items.id,
        tags: [items.activityType, items.activityLabel],
        deadline: items.activityIntroduce, // 截取后的活动介绍
        
        }))
          this.loading = false;
      })
      .catch((error)=>{
          console.log("数据请求失败",error);
          this.loading = false
      })
      //个人
      getList(2)
      .then((res)=>{
        this.leftItems = res.rows.map((item) => {
          return {
            label: item.name.length > 8 ? item.name.slice(0, 8) + "..." : item.name,
            link: "/publicService/policyDetail?id="+item.id
          }
        })

      })
  
      .catch((error)=>{
         console.log("数据请求失败",error)
      }),
      //企业
       getList(1)
      .then((res)=>{
        this.left = res.rows.map((item) => {
          return {
            label: item.name.length > 8 ? item.name.slice(0, 8) + "..." : item.name,
            link: "/publicService/policyDetail?id="+item.id
          }
        })

      })
      .catch((error)=>{
         console.log("数据请求失败",error)
      })

      getBanner().then((banner)=>{
          this.statistics = banner.rows.map((items,index) =>({
              ...this.statistics[index],
              title : items.metricName,
              value : items.metricValue

          })) 
      }).catch((error)=>{
         console.log("数据请求失败",error);
          this.loading = false
      })
      //产业资讯
      getNews().then((res) =>{
          this.industryInfo = res.rows.slice(0, 5).map((items,index)=>({
            ...this.industryInfo[index],
            text:items.title.length > 18 ? items.title.substring(0, 18)+"..." :items.title,
            date:items.createTime.substring(0, 11),
            link:'/parkNews/AnnouncementPage/'+items.id
          }))
      })

      //培训信息
      getTraining().then((res) =>{
          this.trainingInfo = res.rows.slice(0, 5).map((items,index)=>({
            ...this.industryInfo[index],
           text:items.title.length > 18 ? items.title.substring(0, 18)+"..." :items.title,
            date:items.createTime.substring(0, 11),
             link:'/parkNews/TrainingDetails/'+items.id
          }))
      })

      //重点企业
      emphasisCompany()
      .then((res)=>{
        // console.log(res)
        const rawData = res.data; 
        this.categories = Object.entries(rawData).map(([categoryName, companies]) => ({
          name: categoryName,
           enterprises: companies.map(company => ({
            name: company.companyName,
            tags: company.companyTag ? company.companyTag.split("，") : [],
            logo: company.logo 
          }))

        }));

      })

    },

    // goToDetails() {
    //   // 跳转或其他逻辑
    //   this.$router.push("/getProduct")
    // },

    handleMoreClick() {
      this.$router.push("/parkNews")
    },

  },
  mounted() {
    this.fetchData();
     const token = Cookies.get('Admin-Token');
     if(token){
      this.right[0].link =  "/myselfService?tab=jobManagement"
      this.right[1].link = "/myselfService?tab=technicalProblems";
      
     }else{
      this.right[0].link =  "/login"
      this.right[1].link =  "/login"
     }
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
  height: 200px;
}
.main-page {
  display: flex;
  justify-content: space-between;
  gap: 16px; 
  width: 800px;
  margin: 0 auto;
}
.app {
  max-width: 800px;
  border-radius: 8px;
  margin: 0 auto;
}
.container {
  max-width: 800px;
  margin: 30px auto;
  display: flex; 
  justify-content: space-between; 
  gap: 20px; 
  padding: 20px;
  font-family: Arial, sans-serif;
}
.container > div {
  flex: 1;
}
.ContactUs{
  padding: 20px;
  background: #f4f4f4;
  min-height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
