<template>
  <div>
    <MyHeader />
    <div class="container">

      <Timeline
        :title="patentName"
        :timelineData="timelineItems"
      />
      
      <InfoBanner
        description="预估到期时间计算规则：发明专利权的期限为二十年，实用新型专利权的期限为十年，外观设计专利权的期限为十五年，均自申请日起计算。"
        buttonText="合作申请"
        @action-click="handleApplication(id)"
      />

      <div class="patent-details">
        <!-- 基本信息 -->
        <section class="info-section">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>基本信息</h3>
          </div>
          <table class="info-table">
            <tbody>
              <tr>
                <th>申请号</th>
                <td>{{ basicInfo.applicationNumber }}</td>
                <th>申请日</th>
                <td>{{ basicInfo.filingDate }}</td>
              </tr>
              <tr>
                <th>申请公布号</th>
                <td>{{ basicInfo.applyPublishNumber }}</td>
                <th>申请公布日</th>
                <td>{{ basicInfo.applyPublishDay }}</td>
              </tr>
              <tr>
                <th>授权公告号</th>
                <td>{{ basicInfo.authorizeAnnouncementNumber }}</td>
                <th>授权公告日</th>
                <td>{{ basicInfo.authorizeAnnouncementDay }}</td>
              </tr>
              <tr>
                <th>优先权号</th>
                <td>{{ basicInfo.priorityNumber }}</td>
                <th>优先权日</th>
                <td>{{ basicInfo.priorityDay }}</td>
              </tr>
              <tr>
                <th>分类号</th>
                <td colspan="3">{{ basicInfo.categoryNumber }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- 申请人信息 -->
        <section class="info-section">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>申请人信息</h3>
          </div>
          <table class="info-table">
            <tbody>
              <tr>
                <th>申请（专利权）人</th>
                <td>{{ applicantInfo.applicant }}</td>
                <th>发明人</th>
                <td>{{ applicantInfo.inventor }}</td>
              </tr>
              <tr>
                <th>地址</th>
                <td>{{ applicantInfo.address }}</td>
                <th>邮编</th>
                <td>{{ applicantInfo.postalCode }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- 代理人信息 -->
        <section class="info-section">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>代理人信息</h3>
          </div>
          <table class="info-table">
            <tbody>
              <tr>
                <th>代理机构</th>
                <td>{{ agentInfo.agency }}</td>
                <th>代理人</th>
                <td>{{ agentInfo.agent }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- 法律状态 -->
        <section class="info-section" style="margin-top: 50px;">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>法律状态</h3>
          </div>
          <table class="info-table">
            <thead>
              <tr>
                <th>序号</th>
                <th>法律状态公告日</th>
                <th>法律状态</th>
                <th>法律状态信息</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(status, index) in legalStatus" :key="index">
                <td>{{ index + 1 }}</td>
                <td>{{ status.date }}</td>
                <td>{{ status.status }}</td>
                <td>{{ status.detail }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- 摘要 -->
        <section class="info-section">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>摘要</h3>
          </div>
          <p class="abstract-text">{{ abstractContent }}</p>
          <img :src="abstractPictureUrl" alt="摘要图片" />
        </section>

        <!-- 权利要求 -->
        <section class="info-section" style="margin-top: 50px;">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>权利要求</h3>
          </div>
          <p class="manual-text">{{ claim }}</p>
        </section>

        <!-- 说明书 -->
        <section class="info-section" style="margin-top: 50px;">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>说明书</h3>
          </div>
          <p class="manual-text">{{ manual }}</p>
        </section>

        
      </div>
    </div>
    <MyFoots />
  </div>
</template>

<script>
import Cookies from "js-cookie";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import Timeline from "@/components/resume/Timeline.vue";
import InfoBanner from "@/components/resume/InfoBanner.vue";
import { patentInfo ,lawList} from "@/api/myselfService/getlist";

export default {
  props: {
    patentName: {
      type: String,
      required: true
    },
    // companyPatentId:{
    //   type: String,
    //   required: true
    // }
  },
  components: {
    MyHeader,
    MyFoots,
    Timeline,
    InfoBanner,
  },
  data() {
    return {
      id:"",
      basicInfo: {},
      applicantInfo: {},
      agentInfo: {},
      legalStatus: [],
      abstractContent: "",
      abstractPictureUrl: "",
      manual: "",
      claim:"",
      timelineItems: [
        {
          label: "申请时间",
          date: "",
          active: true,
        },
        {
          label: "授权时间",
          date: "",
          active: true,
        },
        {
          label: "预估到期",
          date: "",
          active: false,
        },
      ],
    };
  },
  mounted() {
    const patentName = this.$route.query.patentName; 
    const companyPatentId = this.$route.query.companyPatentId;

    if(companyPatentId){
        lawList(companyPatentId)
        .then((res) =>{
          // 填充法律状态
        this.legalStatus = res.rows || [];
        })
        .catch((err) =>{
          console.log("数据获取失败",err)
        })
    }



    if (patentName) {
      this.patentName = decodeURIComponent(patentName);  // 解码传递过来的参数
      const params = {
        patentName: this.patentName,
        creditCode: Cookies.get('creditCode'),
      };
      this.fetchPatentInfo(params);
    }
  },
  computed: {
    decodedPatentName() {
      return decodeURIComponent(this.patentName); // 解码中文参数
    }
  },
  methods: {
    async fetchPatentInfo(params) {
  try {
    const response = await patentInfo(params); 
    if (response.code == 200) {
      this.id = response.rows[0];
      const { 
        applicationNumber, 
        filingDate,  
        applyPublishNumber, 
        applyPublishDay, 
        authorizeAnnouncementNumber, 
        authorizeAnnouncementDay, 
        priorityNumber, 
        priorityDay, 
        categoryNumber, 
        inventor, 
        applicant, 
        applicantAddress, 
        postalCode, 
        agent, 
        agency, 
        abstractContent, 
        abstractPictutreUrl, 
        manual,
        claim,
        estimateDate, // 预估到期时间
      } = response.rows[0];

      // 填充基本信息
      this.basicInfo = {
        applicationNumber, 
        filingDate, 
        applyPublishNumber, 
        applyPublishDay, 
        authorizeAnnouncementNumber, 
        authorizeAnnouncementDay, 
        priorityNumber, 
        priorityDay, 
        categoryNumber,
      };

      // 填充申请人信息
      this.applicantInfo = {
        applicant,
        inventor,
        address: applicantAddress,
        postalCode,
      };

      // 填充代理人信息
      this.agentInfo = {
        agency,
        agent,
      };

      // 填充摘要
      this.abstractContent = abstractContent;
      this.abstractPictureUrl = abstractPictutreUrl;

      // 填充说明书
      this.manual = manual;

      // 权利要求
      this.claim = claim

      // 获取当前时间
      const currentDate = new Date();

      // 将申请时间、授权时间、预估到期时间转为 Date 对象进行比较
      const filingDateObj = new Date(filingDate); // 申请时间
      const authorizeDateObj = new Date(authorizeAnnouncementDay); // 授权时间
      const estimateDateObj = new Date(estimateDate); // 预估到期时间

      // 比较时间并设置 timelineItems 中的 active 状态
      this.timelineItems = [
        {
          label: "申请时间",
          date: filingDate,
          active: currentDate >= filingDateObj, // 如果当前时间大于等于申请时间，则显示对号
        },
        {
          label: "授权时间",
          date: authorizeAnnouncementDay,
          active: currentDate >= authorizeDateObj, // 如果当前时间大于等于授权时间，则显示对号
        },
        {
          label: "预估到期",
          date: estimateDate,
          active: currentDate >= estimateDateObj, // 如果当前时间大于等于预估到期时间，则显示对号
        },
      ];
    } else {
      console.error("无法获取专利数据");
    }
  } catch (error) {
    console.error("获取专利信息失败", error);
  }
},

   handleApplication(id) {
    this.$router.push({
      path: "/jobs/Patent/application",
      query: { id: id.id }
  });
}


  },
};
</script>




<style scoped>
.container{
    width: 800px;
    margin: 10px auto 
}
.patent-details {
  font-family: Arial, sans-serif;
  margin: 20px auto;
  max-width: 800px;
  padding: 20px;
  background-color: #fff;
}

/* 标题样式 */
.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 40px;
}

.blue-square {
  width: 8px;
  height: 8px;
  background-color: #007bff;
  margin-right: 8px;
  border-radius: 2px;
}

h3 {
  font-size: 18px;
  /* font-weight: bold; */
  color: #333;
  margin: 0;
}

/* 表格样式 */
.info-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 40px;
  font-size: 14px;
}

.info-table th {
  background-color: #f5f5f5;
  text-align: center;
  padding: 10px;
  border: 1px solid #eaeaea;
  font-weight: 300
}

.info-table td {
  padding: 10px;
  border: 1px solid #eaeaea;
  vertical-align: middle;
  text-align: center;
}

.info-table td[colspan="3"] {
  text-align: left;
}
/* 摘要和说明书样式 */
.abstract-text,
.manual-text {
  font-size: 14px;
  color: #333;
  line-height: 1.8;
  text-align: justify;
}

</style>