<template>
  <div>
    <MyHeader/>
    <div class="bg">
        <div class="content">
        <JobDetailHeader :job="jobDetail"/>
        <RecruitmentInfo
        :recruitmentData="recruitmentData"
        @apply="handleApply"
            />
            <JobDescription
            :jobContents="jobContents"
            :jobRequirements="jobRequirements"/>

        <CompanyDetail
        :companyName="companyName"
        :companyAddress="companyAddress"
        :companyDescription="companyDescription"
        :mapCoordinates="mapCoordinates"
        />
    </div>
    <MyFoots/>
    </div>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { Message } from 'element-ui';
import MyFoots from '@/components/menhu/MyFoots.vue'
import JobDetailHeader from "@/components/Job/JobDetailHeader.vue";
import MyHeader from "@/components/menhu/MyHeader.vue";
import { getjobDetails,getJob,getJobNumbers } from "@/api/job/jobsearch";
import RecruitmentInfo from "@/components/Job/RecruitmentInfo.vue";
import JobDescription from "@/components/Job/JobDescription.vue";
import CompanyDetail from "@/components/Job/CompanyDetail.vue";

export default {
  components: {
    JobDetailHeader,
    MyHeader,
    RecruitmentInfo,
    JobDescription,
    CompanyDetail,
    MyFoots
  },
  data() {
    return {
      jobDetail: {
        title: "",
        publishDate: "",
        education: "",
        contactPerson: "",
        contactPhone: "",
        tags: "",
        salaryLow: "",
        salaryHigh: "",
        jobId: null,
      },
      recruitmentData:[],
      jobContents:[],
      jobRequirements:[],
      companyName:'',
      companyAddress:'',
      companyDescription:'',
      mapCoordinates:{},
      params:{
        jobId:"",
        companyName:"",
        jobTitle :"",
         userId : Cookies.get('userId'),
         creditCode : Cookies.get('creditCode'),
      },
      creditCode:""
    };
  },
  created() {
    
    this.jobDetail.jobId = this.$route.params.id;
    this.params.jobId = this.$route.params.id;
    this.params.companyName = this.$route.params.companyName;
    this.params.jobTitle = this.$route.params.jobTitle;
     this.creditCode = Cookies.get('creditCode'),

    getJobNumbers(this.params.jobId,this.creditCode)
    .then(res =>{
      // alert(res.total)
      this.recruitmentData[1].value = res.total
    })
    .catch(err =>{
      console.log(err)
    })

  },
  mounted() {
    // 获取数据
    this.fetchData(this.jobDetail.jobId); 
  },
  


  methods: {
    handleApply(){
       const token = Cookies.get('Admin-Token')
       if(token){
        getJob(this.params)
      .then((res) =>{
        if(res.code == 200){
          Message.success('操作成功！');
        }else {
          Message.error('操作失败，请重试！');
        }
    })
    .catch((err) =>{
      console.error("数据获取失败",err)
    })
        .then((res) =>{
            console.log(res)
        })

       }else{
        Message.error('当前用户没有登陆，请登录');
       }
      
    },

    fetchData(jobId) {
      if (!jobId) {
        console.error("Job ID 丢失");
        return;
      }

      // 根据API 获取数据
      getjobDetails(jobId)
        .then((result) => {
          if (result && result.data) {
            this.jobDetail = {
              ...this.jobDetail,
              title: result.data.title || "",
              publishDate: result.data.createTime || "",
              education: result.data.educational || "",
              contactPerson: result.data.contactsName || "",
              contactPhone: result.data.contactsPhone || "",
              tags: result.data.jobType || "",
              salaryLow: result.data.salaryLow || "",
              salaryHigh: result.data.salaryHigh || "",
            };
        // 动态赋值 recruitmentData
       this.recruitmentData = [
        { title: "计划招工", value: result.data.needSum },
        { title: "应聘人数", value: 0 }, // 示例数据，需从接口调整
        { title: "已招人数", value: result.data.alreadyNum },
        { title: "还需招工", value: result.data.needSum - result.data.alreadyNum },
      ];
            //工作内容
      this.jobContents = [
        result.data.description
      ]
      //工作要求
       this.jobRequirements = [
        result.data.requirements
      ]

      this.companyName = result.data.companyName
      this.companyAddress = result.data.location

  
      const lng = result.data.longitude;
      const lat = result.data.latitude;
      if (lng !== undefined && lat !== undefined && lng !== null && lat !== null) {
        this.mapCoordinates = { lng: Number(lng), lat: Number(lat) };
      } else {
        console.warn("经纬度无效，不显示地图", lng, lat);
        this.mapCoordinates = null;
      }
  
      this.companyDescription = result.data.companyIntroduction
          } else {
            console.warn("没有数据");
          }
        })
        .catch((error) => {
          console.error("请求失败:", error);
        });
    },
  },
};

</script>
<style scoped>
.bg{
  height: 100vh;
  margin: 0;
  padding: 0;
  background: linear-gradient(to bottom, #ffffff, #f9f9f9);
}

.content {
  width: 800px;
  margin:20px auto;
}
  


</style>


