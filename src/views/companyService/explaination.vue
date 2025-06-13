<template>
  <div>
    <MyHeader />
    <div class="container">
      <RewardCard
        :title="title"
        :deadlineLabel="deadlineLabel"
        :deadline="deadline"
        :rewardLabel="rewardLabel"
        :rewardAmount="rewardAmount"
        :buttonText="'合作咨询'"
        @consult="handleConsultClick"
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
                <th>所属领域</th>
                <td>{{ basicInfo.applicationNumber }}</td>
                <th>程度级别</th>
                <td>{{ basicInfo.applicationDate }}</td>
              </tr>
              <tr>
                <th>合作方式</th>
                <td>{{ basicInfo.publicationNumber }}</td>
                <th>截止日期</th>
                <td>{{ basicInfo.publicationDate }}</td>
              </tr>
              <tr>
                <th>企业名称</th>
                <td>{{ basicInfo.authorizationNumber }}</td>
                <th>统一信用代码</th>
                <td>{{ basicInfo.authorizationDate }}</td>
              </tr>
              <tr>
                <th>联系人</th>
                <td>{{ basicInfo.priorityNumber || '—' }}</td>
                <th>联系电话</th>
                <td>{{ basicInfo.priorityDate || '—' }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- 难题介绍 -->
        <section class="info-section">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>难题介绍</h3>
          </div>
          <p class="abstract-text">{{ abstract }}</p>
        </section>

        <!-- 期望目标 -->
        <section class="info-section" style="margin-top: 50px;">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>期望目标</h3>
          </div>
          <p class="abstract-text">{{ manual }}</p>
        </section>

        <!-- 企业介绍 -->
        <section class="info-section" style="margin-top: 50px;">
          <div class="section-title">
            <span class="blue-square"></span>
            <h3>企业介绍</h3>
          </div>
          <p class="manual-text">{{ companyIntroduce }}</p>
        </section>
      </div>
    </div>
    <MyFoots />
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import RewardCard from "@/components/resume/RewardCard.vue";
import { difficultFill } from "@/api/myselfService/getlist";

export default {
  components: {
    MyHeader,
    MyFoots,
    RewardCard,
  },
  data() {
    return {
      title: "",
      deadlineLabel: "",
      deadline: "",
      rewardLabel: "悬赏金额：",
      rewardAmount: "",
      basicInfo: {
        applicationNumber: "",
        applicationDate: "",
        publicationNumber: "",
        publicationDate: "",
        authorizationNumber: "",
        authorizationDate: "",
        priorityNumber: null,
        priorityDate: null,
      },
      abstract: "",
      manual: "",
      companyIntroduce:"",
    };
  },
  methods: {
    handleConsultClick() {
      console.log("合作咨询按钮被点击");
    },
    fetchPatentDetails(id) {
      difficultFill(id)
        .then((res) => {
          const data = res.data;
          this.title = data.name;
          this.deadline = data.deadline;
          this.rewardAmount = data.rewardAmount;
          this.basicInfo = {
            applicationNumber: data.field,
            applicationDate: data.level,
            publicationNumber: data.cooperationType,
            publicationDate:data.deadline,
            authorizationNumber: data.companyName,
            authorizationDate:  data.creditCode,
            priorityNumber:  data.contact,
            priorityDate:  data.hotline,
          };
          this.abstract = data.difficultyIntroduce,
          this.manual = data.expectedGoal || "";
          this.companyIntroduce = data.companyIntroduce
        })
        .catch((err) => {
          console.error('数据获取失败', err);
        });
    }
  },
  mounted() {
    const id = this.$route.params.id;  // 获取路由参数 id
    if (id) {
      this.fetchPatentDetails(id);
    }
  },
};
</script>

<style scoped>
.container {
  width: 800px;
  margin: 10px auto;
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
  margin-right: 20px;
  border-radius: 2px;
}

h3 {
  font-size: 18px;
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
  font-weight: 300;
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

.abstract-text,
.manual-text {
  font-size: 14px;
  color: #333;
  line-height: 1.8;
  text-align: justify;
}
</style>
