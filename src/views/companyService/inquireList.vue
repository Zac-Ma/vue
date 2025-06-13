<template>
  <div>
    <div>
        <MyHeader/>
    <div class="diagnosis-component">
    
    <!-- 左侧内容 -->
    <div class="content">
      <h1 class="title">企业智能诊断</h1>
      <h2 class="subtitle">Enterprise intelligent diagnosis</h2>
      <p class="description">
        评估依据：<br />
        工业和信息化部近日发布《中小企业数字化水平评测指标（2022年版）》。《
        评测指标》根据行业特点，分为制造业数字化水平评测表、生产性服务业数字化水平评测表和其他行业数字化水平评测表三个类别，
        从数字化基础、经营、管理、成效四个维度综合评估中小企业数字化发展水平。根据企业评测得分，将数字化水平划分为四个等级。
        企业根据自身实际情况自愿自主填写报表，评测结果将作为《优质中小企业梯度培育管理暂行办法》"专精特新中小企业认定标准"第五个评价指标"数字化水平"的评价依据。
      </p>
    </div>

    <!-- 右侧图片 -->
    <div class="image-container">
      <img
        src="../../assets/img/u74.png"
        alt="企业智能诊断"
        class="image"
      />
    </div>
  </div>

  <div class="list-wrapper">
    <QuestionnaireTable :data="tableData" @onAction="handleAction" />
    <div class="pagination">
      <el-pagination
        background
        layout="prev, pager, next"
        :current-page="pageNum"
        :page-size="pageSize"
        :total="total"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange">
      </el-pagination>
    </div>
  </div>
  </div>
  <MyFoots/>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { enterpriseDiagnosis } from "@/api/job/jobsearch";
import QuestionnaireTable from "@/components/resume/QuestionnaireTable.vue"
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue'
export default {
  name: "DiagnosisComponent",
  components:{
    QuestionnaireTable,
    MyHeader,
    MyFoots
  },
  data(){
    return {
      pageNum: 1,
      pageSize: 10,
      total: 0,
      tableData: []
    }
  },
  methods: {
    handleAction(row) {
      this.$router.push({ 
        path: `/companyService/questionnaire/${row}`,
        query: { id: row }
      });
    },
    handleSizeChange(val) {
      this.pageSize = val;
      this.getEnterpriseDiagnosis();
    },
    handleCurrentChange(val) {
      this.pageNum = val;
      this.getEnterpriseDiagnosis();
    },
    getEnterpriseDiagnosis() {
      const params = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        companyName: Cookies.get("companyName"),
        createBy: Cookies.get("userName"),
        creditCode: Cookies.get("creditCode"),
        state: 1,
      };
      enterpriseDiagnosis(params).then(res => {
        if (res.code === 200) {
          this.total = res.total || 0;
          this.tableData = (res.rows || []).map(item => ({
            name: item.title,
            endDate: item.endTime,
            contactPerson: item.linkman,
            contactPhone: item.telephone,
            score: item.score,
            id: item.id
          }));
          console.log('处理后的表格数据:', this.tableData);
        }
      }).catch(error => {
        console.error('获取数据失败:', error);
      });
    }
  },
  mounted() {
    this.getEnterpriseDiagnosis();
  }
};
</script>

<style scoped>
.diagnosis-component {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 800px; 
  margin: 50px auto; 
  gap: 10px; 
}

.content {
  flex: 1; 
  max-width: 60%; 
}

.title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
}

.subtitle {
  font-size: 16px;
  font-weight: normal;
  margin-bottom: 20px;
  color: #888;
}

.description {
  font-size: 14px;
  line-height: 1.8;
  color: #555;
}

.image-container {
  flex-shrink: 0; 
  width: 35%; 
  text-align: center;
}

.image {
  width: 100%;
  height: auto;
}
.list-wrapper {
  width: 900px;
  margin: 10px auto;
  padding: 0 20px;
}
.pagination {
  margin-top: 20px;
  text-align: right;
  padding: 10px 0;
}
</style>
