<template>
  <div class="job-container" v-loading="loading">
    <MyHeader />
    <!-- 顶部背景 -->
    <div class="top-background"></div>

    <UserProfile 
    :userName="userName" 
    :gender="gender" 
    :age="age" 
    :phone="phone" 
    :points="points"
    :todayPoints="todayPoints" 
    :realNameStatus="realNameStatus" 
    :isRealNameVerified="isRealNameVerified"
    :companyStatus="companyStatus" 
    />

    <ProfileCard 
    :position="jobData.position" 
    :jobType="jobData.jobType" 
    :education="jobData.education"
    :salary="jobData.salary" 
    :intro="jobData.intro" 
    @switchTab="handleTabSwitch" 
    />

    <!-- 基础信息 -->
    <div class="record-table" v-if="visible">
      <el-tabs v-model="activeTab" @tab-click="handleBasicTabChange">
        <el-tab-pane label="我的投递记录" name="myRecords">
          <!-- 表格 -->
          <el-table :data="tableDataRecords" border stripe>
            <el-table-column prop="createTime" label="创建时间" width="180" />
            <el-table-column prop="companyName" label="企业名称" />
            <el-table-column prop="jobTitle" label="岗位名称" width="120" />
            <el-table-column label="操作" width="100">
              <template #default="scope">
                <el-link type="primary" @click="handleViewRecord(scope.row)">查看</el-link>
              </template>
            </el-table-column>
          </el-table>
          <!-- 分页 -->
          <div class="pagination-container">
            <el-pagination 
            background 
            layout="prev, pager, next" 
            :current-page.sync="recordsParams.pageNum"
            :page-size.sync="recordsParams.pageSize" 
            :total="totalRecords" 
            @current-change="handlePageRecordsChange"></el-pagination>
          </div>
        </el-tab-pane>

        <el-tab-pane label="我的供需记录" name="supplyRecords">

          <div class="containerRecords">
            <div class="row-container">
              <TabSwitch :defaultTab="currentTabsupplyRecords" :tabs="tabsTechnical" @tabChange="handleTabsupplyRecords"
                class="tab-switch" />

              <PostJobButton :buttonText="'发布信息'" @postIssue="postInfo" class="post-job-button" />
            </div>
            <SupplyTable :data="supplyData" :totalDataCount="totalItems" :pageSize="supplyParams.pageSize"
              :loading="loading" @outList="outList" @inblist="inblist" @deleteList="deleteList" @editRow="editRowSupply" />


          </div>

        </el-tab-pane>
        <el-tab-pane label="我的申报记录" name="applyRecords">
          <TabSwitch :defaultTab="currentClaimTab" :tabs="claimTabs" @tabChange="handleClaimTabChange" />
          <ClaimRecordsTable :tableData="ClaimRecordsData" @viewDetails="handleViewClaimRecordsDetails"
            :totalDataCount="totalItems" :currentPage="ClaimRecordsParams.pageNum"
            :pageSize="ClaimRecordsParams.pageSize" @pageChange="handleClaimRecordsPageChange" :loading="loading"
            @viewClaim="viewClaim" />
        </el-tab-pane>

        <el-tab-pane label="我的咨询记录" name="inquiryRecords">
          <TabSwitch :defaultTab="currentInquireTab" :tabs="inquireTabs" @tabChange="handleInquireTabChange" />
          <div v-if="currentInquireTab === '技术难题'">
            <task-table :tableData="taskData" :totalItems="totalItems" :currentPage="inquireParams.pageNum"
              :pageSize="inquireParams.pageSize" @page-change="handlePageTaskChange" @editClaim="editClaim" />
          </div>
          <div v-if="currentInquireTab === '培训咨询'">
            <training-table :tableData="trainingData" :totalItems="totalItems" :currentPage="trainingParams.pageNum"
              :pageSize="trainingParams.pageSize" @pageChange="handleTrainingPageChange" />
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>


    <div v-else>

      <!-- 没有绑定企业 -->
      <NoCompanyAssociated v-if="!hasCompany" />
      <div v-else>
        <div class="company-dashboard">
          <CompanyInfo :companyList="companyList" :defaultCompany="currentCompany" />
          <!-- @companyChanged="handleCompanyChange"
      @switchCompany="handleSwitchCompany" -->


          <FeatureList :features="features" @featureClick="handleFeatureClick" />

          <div class="job-management">
            <!-- Tab 切换 -->
            <el-tabs v-model="actab" class="custom-tabs" @tab-click="handleTabClick">
              <el-tab-pane label="岗位管理" name="jobManagement"></el-tab-pane>
              <el-tab-pane label="收到简历" name="applicationRecords"></el-tab-pane>
              <el-tab-pane label="数据填报" name="dataReporting"></el-tab-pane>
              <el-tab-pane label="合作对接" name="cooperation"></el-tab-pane>
              <el-tab-pane label="企业咨询" name="enterpriseConsulting"></el-tab-pane>
              <el-tab-pane label="技术难题" name="technicalProblems"></el-tab-pane>
              <el-tab-pane label="账号管理" name="accountManagement"></el-tab-pane>
              <el-tab-pane label="产权管理" name="cvRecommend"></el-tab-pane>
            </el-tabs>

            <div v-if="actab === 'jobManagement'">
              <!-- 状态切换、搜索框和发布岗位 -->
              <JobFilters :status="status" @changeStatus="changeStatus" @search="handleSearch" @postJob="handlePostJob"
                @quickPostJob="handleQuickPost" @quickCloseJob="handleQuickClose" />

              <!-- 岗位表格 -->
              <JobTable ref="jobTable" :jobs="jobs" :total="totalItems" :current-page="queryParams.pageNum"
                :page-size="queryParams.pageSize" @edit="handleEdit" @progress="handleProgress" @delete="handleDelete"
                @current-change="handlePageChange" @recruit="againRecruit" />
            </div>

            <!-- 收到简历 -->
            <div v-else-if="actab === 'applicationRecords'">
              <JobApplicantTable 
              :applicants="applicants" 
              :total="totalItems" 
              :current-page="resumeParams.pageNum"
              :page-size="resumeParams.pageSize" 
              @search="handleSearch1" 
              @view-resume="handleViewResume1"
                @page-change="handlePageChange1" />
            </div>

            <!-- 产权管理 -->
            <div v-else-if="actab === 'cvRecommend'">
              <property-certificate />
            </div>



            <!-- 合作对接 -->
            <div v-else-if="actab === 'cooperation'">
              <TabSwitch :defaultTab="currentTab" :tabs="tabs" @tabChange="handleTabChange" />

              <div v-if="currentTab === 'expert'">
                <!-- 行业专家的内容展示 -->
                <ExpertTable :tableData="expertData" @viewDetails="handleViewDetails" :totalDataCount="totalItems"
                  :currentPage="expertParams.pageNum" :pageSize="expertParams.pageSize"
                  @pageChange="handlePageChangeExpert" />
              </div>
              <div v-else-if="currentTab === 'patent'">
                <!-- 技术专利的内容展示 -->
                <PatentTable :patentData="patentData" :totalDataCount="totalItems" :currentPage="expertParams.pageNum"
                  :pageSize="expertParams.pageSize" @pageChange="handlePageChangePatent"
                  @viewPatentDetails="handleViewPatentDetails" @viewDetails="handleViewPatent" />
              </div>


            </div>

            <!-- 技术难题 -->
            <div v-else-if="actab === 'technicalProblems'">
              <div class="row-container">
                <TabSwitch :defaultTab="currentTabConsulting" :tabs="tabsTechnical"
                  @tabChange="handleTabChangeConsulting" style="display: inline-flex;" />
                <PostJobButton style="margin-top: -15px;" :buttonText="'发布难题'" @postIssue="postIssue" />
              </div>



              <ConsultationTable :data="difficultyData" :totalDataCount="totalItems" :pageSize="difParams.pageSize"
                @pageChange="fetchdifficultData" @viewDetails="viewDetails" @viewConsultations="viewConsultations"
                @editRow="editRow" @unpublishRow="unpublishRow" @publishRow="publishRow" @deleteRow="deleteRow" />

            </div>

            <!-- 企业咨询 -->
            <div v-else-if="actab === 'enterpriseConsulting'">
              <TabSwitch :defaultTab="currentConsultTab" :tabs="tabsConsulting" @tabChange="handleConsultTabChange" />
              <div v-if="currentConsultTab === '企业诉求'">
                <EnterpriseDemandList :currentPage="demand.pageNum" :pageSize="demand.pageSize"
                  :totalItems="demand.totalItems" :demands="demand.demands" @page-change="handleConsultingPageChange" />


              </div>
              <div v-else-if="currentConsultTab === '企业数转'">
                <DataTable :tableData="company.tableData" :total="totalItems" :page-size="company.pageSize"
                  :current-page="company.pageNum" @update:currentPage="handleDigitalPageChange" />

              </div>
              <div v-else-if="currentConsultTab === '企业融资'">

                <loan-table :tableData="companyLoad.loanTableData" :total="total" :pageSize="companyLoad.pageSize"
                  @page-change="fetchLoanData">
                </loan-table>

              </div>

            </div>

            <!-- 账号管理 -->
            <div v-else-if="actab === 'accountManagement'">
              <AdminTable :tableData="accountManagementData" :totalCount="totalItems" :pageSize="accountParams.pageSize"
                @pageChange="fetchAdmins" @addAdmin="handleAddAdmin" @editAdmin="handleEditAdmin"
                @deleteAdmin="handleDeleteAdmin" />
            </div>

            <!-- 数据填报 -->
            <div v-else-if="actab === 'dataReporting'">

              <TabSwitch :defaultTab="currentdataTab" :tabs="tabsData" @tabChange="handleDataTabChange" />

              <div v-if="currentdataTab === '待填报'">
                <StatisticsTable 
                :tableData="tableDataReport" 
                :totalItems="totalItemsDataReport"
                :currentPage="unfillParams.pageNum" 
                :pageSize="unfillParams.pageSize"
                @page-change="handleDataPageChange" 
                @refreshList="refreshParentList" />
              </div>
              <div v-else-if="currentdataTab === '已填报'">
                <DataDoneTable :tableData="tableDataReport2" :totalItems="totalItemsDataReport2"
                  :currentPage="fillParams.pageNum" :pageSize="fillParams.pageSize"
                  @pagechange2="handleDataPageChange2" />

              </div>
            </div>

          </div>
        </div>
      </div>


      <MyFoots />
      <RecruitmentProgressDialog 
      :alreadyNum="alreadyNum" 
      :needSum="needSum" 
      ref="dialog" 
      @save="handleSave"
      @close="handleClose" 
      />

      <!-- 文件上传弹框 -->
      <JobUploadDialog ref="uploadDialog" 
      @save="handleSave" @close="handleClose" 
      />

      <!-- 组件弹框 -->
      <ResumeModal 
      :isVisible="isModalVisible"
       :resume="resumeData"
      @close="closeModal" />
      <!-- 新增管理员弹框 -->
      <AddAdminDialog 
      :visible.sync="AdminDialogVisible"
       />
      <!-- 修改管理员 -->
      <ModifyAdminDialog 
      :visible.sync="dialogModify" 
      :admin="selectedAdmin" 
      @saveAdmin="handleSaveAdmin" />
      <!-- 行业专家详情 -->
      <RecordDialog ref="recordDialog" />

      <!-- 行业专利详情 -->
      <PatentDialog ref="patentDialog" />
      <!-- 难题详情 -->
      <MetalTransport 
      :isVisible="isDifficultVisible" 
      :technical-difficulty-id="currentTechnicalDifficultyId"
      @close="closeDifficulty" />

    </div>

  </div>
</template>

<script>
import { MessageBox, Message } from "element-ui";
import Cookies from "js-cookie";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import {
  getlist,
  getInfo,
  fetchJobList,
  progress,
  jobDelete,
  suspendAll,
  resumeList,
  getJob,
  expertApplication,
  patentList,
  difficulty,
  deletDifficulty,
  goPublic,
  accountList,
  deleteAccount,
  modifyManager,
  companyRequest,
  DigitalDemand,
  companyLoan,
  dataFill,
  trainingList,
  problemList,
  claimRecords,
  supplyRecord,
  supplyOutList,
  supplydeleteList,
} from "@/api/myselfService/getlist";
import UserProfile from "@/components/myselfService/UserProfile.vue";
import ProfileCard from "@/components/myselfService/ProfileCard.vue";
import CompanyInfo from "@/components/myselfService/CompanyInfo.vue";
import FeatureList from "@/components/myselfService/FeatureList.vue";
import JobFilters from "@/components/myselfService/JobFilters.vue";
import JobTable from "@/components/myselfService/JobTable.vue";
import RecruitmentProgressDialog from "@/components/myselfService/RecruitmentProgressDialog.vue";
import JobUploadDialog from "@/components/myselfService/JobUploadDialog.vue"
import JobApplicantTable from '@/components/myselfService/JobApplicantTable.vue';
import ResumeRecommend from '@/components/myselfService/resumeRecommend.vue';
import NoCompanyAssociated from '@/components/myselfService/NoCompanyAssociated.vue';
import ResumeModal from "@/components/resume/ResumeModal.vue";
import { getJobDetails } from "@/api/job/jobsearch"
import ExpertTable from '@/components/myselfService/ExpertTable.vue';
import PatentTable from '@/components/myselfService/PatentTable.vue';
import TabSwitch from '@/components/myselfService/TabSwitch.vue';
import ConsultationTable from "@/components/myselfService/ConsultationTable.vue";
import AdminTable from "@/components/myselfService/AdminTable.vue";
import AddAdminDialog from "@/components/myselfService/AddAdminDialog.vue";
import ModifyAdminDialog from "@/components/myselfService/ModifyAdminDialog.vue";
import PostJobButton from "@/components/myselfService/PostJobButton.vue";
import RecordDialog from '@/components/myselfService/RecordDialog.vue';
import PatentDialog from '@/components/myselfService/PatentDialog.vue';
import EnterpriseDemandList from '@/components/myselfService/EnterpriseDemandList.vue';
import DataTable from '@/components/myselfService/DataTable.vue';
import LoanTable from "@/components/myselfService/LoanTable.vue";
import StatisticsTable from "@/components/myselfService/StatisticsTable.vue"
import DataDoneTable from "@/components/myselfService/DataDoneTable.vue"
import TaskTable from "@/components/myselfService/TaskTable.vue";
import TrainingTable from "@/components/myselfService/TrainingTable.vue";
import ClaimRecordsTable from "@/components/myselfService/ClaimRecordsTable.vue";
import SupplyTable from "@/components/myselfService/SupplyTable.vue";
import MetalTransport from "@/components/myselfService/MetalTransport.vue";
import PropertyCertificate from "@/components/PropertyCertificate.vue";


export default {
  components: {
    MyHeader,
    MyFoots,
    UserProfile,
    ProfileCard,
    CompanyInfo,
    FeatureList,
    JobFilters,
    JobTable,
    RecruitmentProgressDialog,
    JobUploadDialog,
    JobApplicantTable,
    NoCompanyAssociated,
    ResumeModal,
    ExpertTable,
    PatentTable,
    TabSwitch,
    ConsultationTable,
    AdminTable,
    AddAdminDialog,
    ModifyAdminDialog,
    PostJobButton,
    RecordDialog,
    PatentDialog,
    EnterpriseDemandList,
    DataTable,
    LoanTable,
    StatisticsTable,
    DataDoneTable,
    TaskTable,
    TrainingTable,
    ClaimRecordsTable,
    SupplyTable,
    MetalTransport,
    ResumeRecommend,
    PropertyCertificate
   },

  data() {
    return {

      loading: true,
      userName: "", // 用户名
      gender: "", // 性别
      age: null, // 年龄
      phone: "", // 手机号
      points: 0, // 积分
      todayPoints: 1, // 今日积分
      realNameStatus: "", // 实名认证状态
      isRealNameVerified: false, // 是否已实名
      companyStatus: "", //是否关联企业
      hasCompany: Cookies.get('creditCode') != "undefined" ? true : false,//是否关联企业

      jobId: "",
      needSum: "",
      alreadyNum: "",
      difficultyData: [], // 技术难题的数据

      totalItems: 1,   // 总数据量
      loading: false,
      queryParams: {
        pageNum: 1, // 当前页码
        pageSize: 10, // 每页显示的岗位数量
        state: 1,
        creditCode: Cookies.get('creditCode'),
        title: ""
      },

      expertParams: {
        pageNum: 1,
        pageSize: 10,
      },
      patentData: [],

      //企业诉求
      demand: {
        pageNum: 1,
        pageSize: 10,
        totalItems: 0, // 数据总条数
        demands: [], // 企业诉求数据
      },


      //进度弹框
      dialogVisible: false,
      isModalVisible: false,
      AdminDialogVisible: false,
      dialogModify: false,

      selectedAdmin: {
        account: "",
        name: "",
        phone: "",
        role: "",
      },



      companyList: [
        Cookies.get('companyName')
      ],

      currentCompany: Cookies.get('companyName'),

      expertData: [],

      features: [
        {
          name: "行业专家库",
          description: "Industry Expert Database",
          icon: require("@/assets/img/my1.png"),
          path: '/jobs/IndustryExpert'
        },
        {
          name: "技术专利库",
          description: "Technology Patent Library",
          icon: require("@/assets/img/my2.png"),
          path: '/jobs/Patent'
        },
        {
          name: "用工简历库",
          description: "Employment Resume Database",
          icon: require("@/assets/img/my3.png"),
          path: '/jobs/resume'
        },
      ],

      tabs: [
        { value: "expert", label: "行业专家" },
        { value: "patent", label: "技术专利" },
      ],

      tabsTechnical: [
        { value: "public", label: "已上架" },
        { value: "unPublic", label: "已下架" },
      ],
      SupplyTabs: [
        { value: "public", label: "已上架" },
        { value: "unPublic", label: "已下架" },
      ],

      tabsConsulting: [
        { value: "企业诉求", label: "企业诉求" },
        { value: "企业数转", label: "企业数转" },
        { value: "企业融资", label: "企业融资" },
      ],
      tabsData: [
        { value: "待填报", label: "待填报" },
        { value: "已填报", label: "已填报" },
      ],

      inquireTabs: [
        { value: "技术难题", label: "技术难题" },
        { value: "培训咨询", label: "培训咨询" },
      ],

      claimTabs: [
        { value: "企业", label: "企业" },
        { value: "个人", label: "个人" },
      ],

      actab: "jobManagement", // 默认激活的 Tab
      status: "recruiting", // 招聘状态
      currentTab: "expert", // 默认选中的标签
      currentTabConsulting: "public",
      currentConsultTab: "企业诉求",
      currentSupplyTab: "public",
      currentdataTab: "待填报",
      currentInquireTab: "技术难题",
      currentClaimTab: "企业",
      currentTabsupplyRecords: "public",

      searchText: "", // 搜索关键字
      jobs: [],

      resumeData: {},

      applicants: [],
      accountManagementData: [],

      resumeParams: {
        pageNum: 1, // 当前页码
        pageSize: 10, // 每页显示的岗位数量
        creditCode: Cookies.get('creditCode'),
        jobTitle: ""
      },

      difParams: {
        pageNum: 1, // 当前页码
        pageSize: 10, // 每页显示的岗位数量
        status: 1,
      },

      accountParams: {
        pageNum: 1,
        pageSize: 10,
        creditCode: Cookies.get('creditCode')
      },

      visible: true,
      jobData: {},
      activeTab: "myRecords",
      currentPage: 1,
      pageSize: 10,
      totalRecords: 0,
      tableData: [],

      //企业数转
      company: {
        pageNum: 1,
        pageSize: 10,
        tableData: []
      },

      //企业融资
      companyLoad: {
        pageNum: 1,
        pageSize: 2,
        loanTableData: [],
      },

      //待填报
      unfillParams: {
        pageNum: 1,
        pageSize: 10,
        status: 0
      },
      tableDataReport: [],
      totalItemsDataReport: 1,

      //已填报
      fillParams: {
        pageNum: 1,
        pageSize: 10,
        status: 1
      },
      tableDataReport2: [],
      totalItemsDataReport2: 1,

      //我的咨询记录
      inquireParams: {
        pageNum: 1,
        pageSize: 10,
        createBy: Cookies.get('userName')
      },
      taskData: [],

      //我的投递记录
      recordsParams: {
        pageNum: 1,
        pageSize: 10,
        createBy: Cookies.get('userName'),
        userId : Cookies.get('userId')
      },
      tableDataRecords: [],

      //培训咨询
      trainingParams: {
        pageNum: 1,
        pageSize: 10,
        createBy: Cookies.get('userName')
      },
      trainingData: [],

      //我的申报记录 企业
      ClaimRecordsParams: {
        pageNum: 1,
        pageSize: 10,
        creditCode: Cookies.get('creditCode')
      },
      ClaimRecordsData: [],
      //我的申报记录 个人
      ClaimRecords2Params: {
        pageNum: 1,
        pageSize: 10,
        createBy: Cookies.get('userName')
      },

      //我的供需记录
      supplyParams: {
        pageNum: 1,
        pageSize: 10,
        status: "上架",
        createBy: Cookies.get('userName'),
      },
      supplyData: [],

      //难题详情
      isDifficultVisible: false,
      currentTechnicalDifficultyId: null,
    };
  },


  methods: {
    handleTabSwitch(tab) {
      if (tab === "basicInfo") {
        this.visible = true; // 显示基本信息
      } else if (tab === "companyManagement") {
        this.visible = false;
        this.getJobPosition();
      }
    },

    handleBasicTabChange(tabName) {
      this.activeTab = tabName.name;
      switch (tabName.name) {
        case 'myRecords':
          this.getMyRecord()
          break;
        case 'supplyRecords':
          this.fetchSupply()
          break;
        case 'applyRecords':
          this.fetchClaimData()
          break;
        case 'inquiryRecords':
          this.fetchProblemList();
          break;
      }
    },

    //企业管理tab 切换
    handleTabClick(tab) {
      if (tab.name === "jobManagement") {
        this.getJobPosition();
      }
      else if (tab.name === "applicationRecords") {
        this.getResume()
      }
      else if (tab.name === "cooperation") {
        this.expert()
      }
      else if (tab.name === "technicalProblems") {
        this.getDifficulty()
      }

      else if (tab.name === "accountManagement") {
        this.accountManagement()
      }
      else if (tab.name === "enterpriseConsulting") {
        this.getCompanyRequest()
      }
      else if (tab.name === "dataReporting") {
        this.dataReport()
      }
      else if(tab.name === "cvRecommend"){
        this.resumeList()
      }
      // else if(tab.name === "jobManagement"){
      //   this.getData(this.expertParams)
      // }
    },

    dataReport() {
      dataFill(this.unfillParams)
        .then(res => {
          this.tableDataReport = res.rows
          this.totalItemsDataReport = res.total
        })
        .catch(err => {
          console.log("数据请求失败", err)
        })
    },

    refreshParentList() {
      this.dataReport()
    },

    handleDataPageChange(page) {
      this.unfillParams.pageNum = page;
      this.dataReport()
    },

    handleDataPageChange2(page) {
      this.fillParams.pageNum = page;
      this.dataReportDone()
    },


    //已填报
    dataReportDone() {
      dataFill(this.fillParams)
        .then(res => {
          this.tableDataReport2 = res.rows
          this.totalItemsDataReport2 = res.total
        })
        .catch(err => {
          console.log("数据请求失败", err)
        })
    },

    //培训咨询
    fetchTraining() {
      trainingList(this.trainingParams)
        .then(res => {
          this.trainingData = res.rows
          this.totalItems = res.total
        })
        .catch(err => {
          console.log("数据请求失败", err)
        })

    },

    handleTrainingPageChange(page) {
      this.trainingParams.pageNum = page;
      this.fetchTraining()
    },

    //我的咨询记录--技术难题
    fetchProblemList() {
      problemList(this.inquireParams)
        .then(res => {
          this.taskData = res.rows
          this.totalItems = res.total
        })
        .catch(err => {
          console.log("数据请求失败", err)
        })
    },
    handlePageTaskChange(page) {
      this.inquireParams.pageNum = page;
      this.fetchProblemList()
    },

    //我的申报记录 企业
    fetchClaimData() {
      this.loading = true;
      claimRecords(this.ClaimRecordsParams)
        .then(res => {
          this.ClaimRecordsData = res.rows
          this.totalItems = res.total
        })
        .catch(err => {
          console.log("数据请求失败", err)
        })
        .finally(() => {
          this.loading = false;
        });
    },

    handleViewClaimRecordsDetails() {

    },
    //查看政策详情
    viewClaim(row) {
      this.$router.push({
        name: 'PolicyDetail',
        query: {
          id: row.policyId,
        }
      });
    },
    handleClaimRecordsPageChange(page) {
      this.ClaimRecordsParams.pageNum = page;
      this.fetchClaimData()
    },

    fetchClaimData2() {
      this.loading = true;
      claimRecords(this.ClaimRecords2Params)
        .then(res => {
          this.ClaimRecordsData = res.rows
          this.totalItems = res.total
        })
        .catch(err => {
          console.log("数据请求失败", err)
        })
        .finally(() => {
          this.loading = false;
        });
    },

    //我的供需记录
    fetchSupply() {
      this.loading = true;
      supplyRecord(this.supplyParams)
        .then(res => {
          this.supplyData = res.rows
          this.totalItems = res.total
        })
        .catch(err => {
          console.log("数据请求失败", err)
        })
        .finally(() => {
          this.loading = false;
        });
    },

    outList(row) {
      const params = {
        id: row.id,
        status: "下架"
      }
      supplyOutList(params)
        .then(res => {
          if (res.code === 200) {
            Message.success("操作成功！");
            this.fetchSupply()
          } else {
            Message.error(res.message || "操作失败！");
          }
        })
    },

    inblist(row) {
      const params = {
        id: row.id,
        status: "上架"
      }
      supplyOutList(params)
        .then(res => {
          if (res.code === 200) {
            Message.success("操作成功！");
            this.fetchSupply()
          } else {
            Message.error(res.message || "操作失败！");
          }
        })
    },





    //供需记录表删除
    deleteList(row) {
      // 弹出删除确认框
      this.$confirm('此操作将删除该岗位, 是否继续?', '删除岗位', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          supplydeleteList(row.id)
            .then((result) => {
              if (result.code === 200) {
                this.$message({
                  message: '操作成功',
                  type: 'success',
                });
                this.fetchSupply();
              } else {
                this.$message.error('操作失败');
              }
            })
            .catch((err) => {
              console.error('删除请求失败', err);
              this.$message.error('删除失败');
            });
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除操作',
          });
        });
    },

//供需修改
editRowSupply(row) {
  console.log("修改供需",row.id,row.status)
  this.$router.push({
    name: 'postInfo',
    params: { id: row.id,status:row.status }
  })
},




    // handleCompanyChange(newCompany) {
    //   console.log("切换到新企业：", newCompany);
    //   this.currentCompany = newCompany; // 更新当前企业
    // },
    // handleSwitchCompany() {
    //   console.log("切换企业操作被触发");
    // },
    // handleFeatureClick(featureName) {
    //   console.log("点击了功能：", featureName);
    // },

    //三大库跳转
    handleFeatureClick(featureName) {
      const feature = this.features.find(f => f.name === featureName);
      if (feature && feature.path) {
        this.$router.push(feature.path);  // 跳转到相应的路由
      }
    },

    //简历列表分页
    handlePageChange1(page) {
      this.resumeParams.pageNum = page;
      this.getResume();
    },

    handleSearch1(text) {
      this.resumeParams.jobTitle = text;
      this.getResume();
    },

    //招聘进度管理
    getPeople() {
      progress(this.jobId, this.needSum, this.alreadyNum).
        then((result) => {
          if (result.code == 200) {
            this.$message({
              message: '修改成功',
              type: 'success'
            });
            this.getJobPosition()
          } else {
            this.$message.error('修改失败');
          }
        })
    },

    deleteJob(id) {
      // 弹出删除确认框
      this.$confirm('此操作将删除该岗位, 是否继续?', '删除岗位', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          // 用户点击了"确定"按钮，执行删除操作
          jobDelete(id)
            .then((result) => {
              if (result.code == 200) {
                this.$message({
                  message: '操作成功',
                  type: 'success',
                });
                this.getJobPosition(); // 删除后刷新数据
              } else {
                this.$message.error('操作失败');
              }
            })
            .catch((err) => {
              console.error('删除请求失败', err);
              this.$message.error('删除失败');
            });
        })
        .catch(() => {
          // 用户点击了"取消"按钮，不做任何操作
          this.$message({
            type: 'info',
            message: '已取消删除操作',
          });
        });
    },


    // 获取岗位数据
    getJobPosition() {
      fetchJobList(this.queryParams)
        .then(res => {
          this.jobs = res.rows.map(job => ({
            id: job.jobId,
            createTime: job.createTime,
            jobName: job.title,
            salary: `${job.salaryLow}–${job.salaryHigh}元`,
            progress: `${job.alreadyNum}/${job.needSum}`,
            operator: job.createBy,
            state: job.state || 1,
          }));
          this.totalItems = res.total;  // 设置总数据量
          // this.$refs.jobTable.hideLoading();  // 隐藏加载状态
        })
        .catch(err => {
          console.log("数据请求失败", err);
          // this.$refs.jobTable.hideLoading();  // 隐藏加载状态
        });
    },


    // 处理页码变化
    handlePageChange(page) {
      this.currentPage = page;
      this.queryParams.pageNum = page; // 更新分页参数中的页码
      this.getJobPosition(); // 页码变化时重新请求数据
    },
    handleViewResume1(row) {

      if (row.id) {
        this.isModalVisible = true;
        this.fetchJobsDetails(row.id)
      }

    },

    closeModal() {
      this.isModalVisible = false;
    },

    fetchJobsDetails(id) {
      getJobDetails(id)
        .then((res) => {
          // this.loading = true
          this.resumeData = {
            image: res.data.image || "",
            name: res.data.userName || "",
            age: res.data.age || "",
            gender: res.data.sex || "",
            education: res.data.educational || "",
            salaryLow: res.data.salaryLow || "",
            salaryHigh: res.data.salaryHigh || "",

            job: res.data.title || "",
            description: res.data.experience || "",
            jobType: res.data.jobType || "",
            contact: res.data.phonenumber || ""
          }
        })
        .catch((error) => {
          console.log("接口请求失败：", error)
        })
        .finally(() => {
          this.loading = false
        })
    },



    //获取收到简历的列表
    getResume() {
      resumeList(this.resumeParams)
        .then(res => {
          this.applicants = res.rows.map(applicant => ({
            applyTime: applicant.createTime || '未知',
            jobName: applicant.jobTitle || '未知',
            applicant: applicant.userName || '未知',
            gender: applicant.sex || '未知',
            age: applicant.age || '未知',
            education: applicant.educational || '未知',
            id: applicant.jobSeekerId || null
          }));
          this.totalItems = res.total;  // 设置总数据量
        })
        .catch(err => {
          console.log("数据请求失败", err);
        });

    },


    handlePageRecordsChange(page){
      this.recordsParams.pageNum = page
      this.getMyRecord()
    },

    getMyRecord(){
       getlist(this.recordsParams)//我的投递记录
        .then((res) => {
          this.tableDataRecords = res.rows
          this.totalRecords = res.total;
        })
        .catch((err) => {
          console.log(err);
        })
    },


    getData() {
      this.getMyRecord()
      const userId = Cookies.get('userId')
      getInfo(userId)//获取用户信息
        .then((info) => {
          // console.log('获取用户信息',info)
          this.userName = info.data.userName
          this.gender = info.data.sex
          this.age = info.data.age
          this.phone = info.data.phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2")
          this.points = info.data.integral
          this.realNameStatus = info.data.identityStatus
          this.isRealNameVerified = info.data.identityStatus === "已实名" ? true : false
          this.companyStatus = info.data.ifRelateCompany === "是" ? "已关联企业" : "未关联企业"
        })
        .catch((err) => {
          console.log('获取用户信息', err)
        })

      //岗位详情
      getJob(userId,Cookies.get('creditCode') )
        .then((res) => {
          this.jobData = {
            position: res.rows[0].title,
            jobType: res.rows[0].jobType,
            education: res.rows[0].educational,
            salary: `${res.rows[0].salaryLow}元 - ${res.rows[0].salaryHigh}元`,
            intro: res.rows[0].experience
          }

        })
        .catch((err) => {
          console.log("请求失败", err)
        })



    },

    changeStatus(status) {
      this.status = status; // 更新当前状态
      if (status === "recruiting") {
        this.queryParams.state = 1; // "recruiting" 状态对应 state = 1
      } else if (status === "closed") {
        this.queryParams.state = 2; // "closed" 状态对应 state = 2
      }
      this.getJobPosition()
    },
    //岗位搜索
    handleSearch(searchText) {
      this.searchText = searchText; // 更新搜索关键字
      this.queryParams.title = searchText
      this.getJobPosition()

    },
    handleEdit(row) {
      this.$router.push({
        name: 'deliveryJob',
        params: { id: row.id }
      })
    },

    againRecruit(row) {
      this.$router.push({
        name: 'deliveryJob',
        params: { id: row.id }
      })
    },

    //简历查看
    handleViewRecord(row) {
      this.$router.push({
        name: 'JobDetails',
        params: { id: row.jobId }
      })

    },


    handleProgress(row) {
      // 打开对话框
      this.dialogVisible = true;
      this.$refs.dialog.dialogVisible = true;
      this.jobId = row.id;
      if (row.progress) {
        const [alreadyNum, needSum] = row.progress.split('/');
        // 将拆分后的结果赋值给对应的变量
        this.alreadyNum = alreadyNum;
        this.needSum = needSum;
      } else {
        console.log("进度数据不存在！");
      }
    },

    handleDelete(row) {
      this.deleteJob(row.id)
    },
    //发布岗位
    handlePostJob() {
      const companyName = Cookies.get('companyName');
      const creditCode = Cookies.get('creditCode');
      if (companyName == "undefined" || creditCode == "undefined") {
        // 如果其中一个或两个不存在，提示用户绑定企业
        this.$message.error("没有绑定企业，不能发布。请绑定！");
      } else {
        this.$router.push("/deliveryJob");
      }
    },

    // 监听保存事件的处理方法
    handleSave(formData) {
      this.needSum = formData.planHiring,
        this.alreadyNum = formData.hiredPeople
      this.getPeople(this.jobId, this.needSum, this.alreadyNum)
      this.dialogVisible = false;
    },

    // 监听关闭事件的处理方法
    handleClose() {
      this.dialogVisible = false;
    },

    // 处理一键发布
    handleQuickPost() {
      this.$refs.uploadDialog.dialogVisible = true; // 打开上传文件弹框
    },

    handleQuickClose() {
      this.$confirm('此操作将结束所有招聘岗位，是否继续?', '一键结束岗位', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          suspendAll();  // 执行一键结束的操作
          this.getJobPosition()
          this.$message({
            message: '所有岗位已结束',
            type: 'success',
          });
        })
        .catch(() => {
          // 用户点击"取消"，不做任何操作
          this.$message({
            type: 'info',
            message: '操作已取消',
          });
        });
    },

    //行业专家
    expert() {
      expertApplication(this.expertParams)
        .then((res) => {
          this.totalItems = res.total
          this.expertData = res.rows.map((row) => {
            return {
              createTime: row.createTime || "",
              cooperationType: row.cooperationWay || "",
              expertName: row.expertName || "",
              degree: row.expertEducational || "",
              techTitle: row.expertTechnologyTitle || "",
              status: row.state || "",
              id: row.id,
            };
          });

        })
        .catch((err) => {
          console.log("请求数据失败", err)
        })

    },
    handleViewDetails(row) {
      // 确保 row.id 有效，并且为数字类型
      const validId = (row.id && !isNaN(row.id)) ? row.id : null;
      if (validId) {
        this.$refs.recordDialog.openDialog(validId);
      } else {
        console.error("无效的 ID");
      }
    },



    // 处理 Tab 切换事件
    handleTabChange(tab) {
      this.currentTab = tab
      if (tab === "expert") {
        this.expert()
      } else {
        this.patent()
      }
    },

    //数据填报Tab 切换事件
    handleDataTabChange(tab) {
      this.currentdataTab = tab
      if (tab === "待填报") {
        this.dataReport()
      } else {
        this.dataReportDone()
      }

    },

    //我的咨询记录
    handleInquireTabChange(tab) {
      this.currentInquireTab = tab
      if (tab === "技术难题") {
        this.fetchProblemList()
      } else {
        this.fetchTraining()
      }

    },

    //我的申报记录 企业
    handleClaimTabChange(tab) {
      if (tab === "企业") {
        this.fetchClaimData()
      } else {
        this.fetchClaimData2()
      }

    },




    //专利库
    patent() {
      patentList(this.expertParams)
        .then((res) => {
          this.totalItems = res.total
          this.patentData = res.rows.map((row) => {
            return {
              createTime: row.createTime || "",
              cooperationType: row.cooperationType || "",
              patentName: row.patentName || "",
              status: row.status || "",
              id: row.id,
              patentId: row.patentId
            };
          });

        })

        .catch((err) => {
          "数据获取失败", err
        })

    },

    handlePageChangeExpert(page) {
      this.expertParams.pageNum = page;
      this.expert()
    },

    handlePageChangePatent(page) {
      this.expertParams.pageNum = page;
      this.patent()
    },

    //专利详情
    handleViewPatentDetails(row) {
      this.$router.push({
        name: 'explation',
        query: {
          patentName: encodeURIComponent(row.patentName),
          companyPatentId: row.patentId
        }
      })

    },

    handleViewPatent(row) {
      // 确保 row.id 有效，并且为数字类型
      const validId = (row.id && !isNaN(row.id)) ? row.id : null;
      if (validId) {
        this.$refs.patentDialog.openDialog(validId);
      } else {
        console.error("无效的 ID");
      }
    },

    // 处理 Tab 切换事件
    handleTabChangeConsulting(tab) {
      this.currentTab = tab
      if (tab === "public") {
        this.difParams.status = 1
      } else {
        this.difParams.status = 0
      }
      this.getDifficulty()
    },

    handleTabsupplyRecords(tab) {
      this.currentTabsupplyRecords = tab
      if (tab === "public") {
        this.supplyParams.status = "上架"
      } else {
        this.supplyParams.status = "下架"
      }
      this.fetchSupply()
    },


    //企业数转
    getDegital() {
      const params = {
        pageSize: this.company.pageSize,
        pageNum: this.company.pageNum,
        creditCode: Cookies.get('creditCode')
      };
      DigitalDemand(params)
        .then(res => {
          this.company.tableData = res.rows
          this.totalItems = res.total
        })
        .catch(err => {
          console.log("数据请求失败", err);
        })
    },

    //企业数转 分页
    handleDigitalPageChange(page) {
      this.company.pageNum = page
      this.getDegital()
    },

    //企业融资

    getLoanData() {
      const params = {
        pageSize: this.companyLoad.pageSize,
        pageNum: this.companyLoad.pageNum,
        creditCode: Cookies.get('creditCode')
      };

      companyLoan(params)
        .then(res => {
          this.total = res.total
          this.companyLoad.loanTableData = res.rows
        })

    },





    getCompanyRequest() {
      const params = {
        pageSize: this.demand.pageSize,
        pageNum: this.demand.pageNum,
        creditCode: Cookies.get('creditCode')
      };
      companyRequest(params)
        .then(res => {
          this.demand.demands = res.rows
          this.demand.totalItems = res.total
        })
    },
    //企业咨询分页
    handleConsultingPageChange(page) {
      this.demand.pageNum = page
      this.getCompanyRequest()
    },
    //技术难题tab切换
    handleConsultTabChange(tab) {
      this.currentConsultTab = tab
      if (tab === "企业诉求") {
        this.getCompanyRequest()

      }
      else if (tab === "企业数转") {
        this.getDegital()
      }
      else {
        this.getLoanData()
      }
    },




    //技术难题
    getDifficulty() {
      difficulty(this.difParams)
        .then((res) => {
          this.totalItems = res.total
          this.difficultyData = res.rows.map((row) => {
            return {
              createTime: row.createTime || "",
              demand: row.name || "",
              reward: row.rewardAmount || "",
              operator: row.createBy || "",
              consultationCount: row.consultationCount || "",
              statusX: row.statusX || "",
              id: row.id || "",
            };
          });

        })
        .catch((error) => {
          console.log("获取数据失败", error)
        })

    },

    fetchdifficultData(page) {
      this.difParams.pageNum = page;
      this.getDifficulty()
    },

    //发布技术难题
    postIssue() {
      // alert(1)
      this.$router.push('/myselfService/tecnicalProblem');
    },

    //发布信息
    postInfo(){
      this.$router.push('/postInfo');
    },

    // 查看需求详情
    viewDetails(row) {
      this.$router.push({
        name: 'explaination',
        params: { id: row.id }
      })
    },
    // 查看对接咨询详情
    viewConsultations(row) {
      this.currentTechnicalDifficultyId = row.id;
      this.isDifficultVisible = true;
    },
    closeDifficulty() {
      this.isDifficultVisible = false;
      this.currentTechnicalDifficultyId = null;
    },
    // 修改
    editRow(row) {
      this.$router.push({
        name: 'tecnicalProblem',
        params: { id: row.id }
      })
    },

    // 下架
    unpublishRow(row) {
      const params = {
        id: row.id,
        status: 1,
        updateBy: Cookies.get('userName')
      }

      MessageBox.confirm("此操作将下架该需求难题, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          goPublic(params)
            .then((res) => {
              if (res.code == 200) {
                Message.success("操作成功！");
                this.getDifficulty()
              } else {
                // 如果后端返回失败状态码
                Message.error(res.message || "操作失败！");
              }
            })
        })

        .catch(() => {
          // 取消删除
          Message.info("已取消操作");
        });
    },

    //上架
    publishRow(row) {
      const params = {
        id: row.id,
        status: 0,
        updateBy: Cookies.get('userName')
      }

      MessageBox.confirm("此操作将上架该需求难题, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          goPublic(params)
            .then((res) => {
              if (res.code == 200) {
                Message.success("操作成功！");
                this.getDifficulty()
              } else {
                // 如果后端返回失败状态码
                Message.error(res.message || "操作失败！");
              }
            })
        })

        .catch(() => {
          // 取消删除
          Message.info("已取消操作");
        });


    },
    // 删除
    deleteRow(row) {
      this.deletProblems(row.id)
    },

    deletProblems(jobId) {
      // 弹出询问弹框
      MessageBox.confirm("此操作将永久删除该需求难题, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          return deletDifficulty(jobId);
        })
        .then((res) => {
          if (res.code == 200) {
            Message.success("删除成功！");
            this.getDifficulty()
          } else {
            // 如果后端返回失败状态码
            Message.error(res.message || "删除失败！");
          }
        })
        .catch(() => {
          // 取消删除
          Message.info("已取消删除");
        });
    },

    //新增管理员
    handleAddAdmin() {
      this.AdminDialogVisible = true;
    },

    accountManagement() {
      accountList(this.accountParams)
        .then((res) => {
          this.totalItems = res.total
          this.accountManagementData = res.rows.map((row) => {
            return {
              account: row.userName,
              name: row.userName,
              phone: row.phone,
              id: row.userId,
              role: {
                1: "企业法人",
                2: "企业主管",
                3: "企业人事",
                4: "企业行政",
                5: "其他"
              }[row.companyRole] || "未知角色",
            };
          });
        })
        .catch(err => {
          console.log(err)
        })
    },
    //修改list管理员
    handleEditAdmin(row) {
      this.dialogModify = true
      this.selectedAdmin = {
        account: row.account,
        name: row.name,
        phone: row.phone,
        role: row.role,
        userId: row.id
      }

    },

    fetchAdmins(page) {
      this.accountParams.pageNum = page.page
      this.accountManagement()
    },

    handleSaveAdmin(updatedAdmin) {
      let companyRole;

      switch (updatedAdmin.role) {
        case "企业主管":
          companyRole = 2;
          break;
        case "企业人事":
          companyRole = 3;
          break;
        case "企业行政":
          companyRole = 4;
          break;
        default:
          companyRole = "";
          break;
      }


      const params = {
        companyRole: updatedAdmin.role,
        userId: updatedAdmin.userId
      }
      modifyManager(params)
        .then((res) => {
          if (res.code == 200) {
            this.$message.success("管理员信息已成功保存");
            this.accountManagement()
          } else {
            Message.error(res.message || "保存失败！");
          }
        })
    },



    //新增管理员
    handleDeleteAdmin(row) {
      // 弹出删除确认框
      MessageBox.confirm("此操作将永久删除该管理员, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          return deleteAccount(row.id);
        })
        .then((res) => {
          if (res.code === 200) {
            Message.success("管理员删除成功！");
            this.accountManagement()
          } else {
            Message.error(res.message || "删除失败！");
          }
        })
        .catch(() => {
          Message.info("已取消删除");
        });
    },

    //我的咨询记录- 技术难题 弹框查看
    editClaim(row){
      // console.log("我的咨询记录",row)
      // alert(1)
    }




  },
  created() {
    this.getData(this.expertParams)
  },
  mounted() {
    this.getData(this.expertParams);

    const tab = this.$route.query.tab;
    if (tab) {
      this.visible = false;
      this.actab = tab;
      if (tab === "technicalProblems") {
        this.getDifficulty();
      } else if (tab === "jobManagement") {
        this.getJobPosition();
      }
    }
  }


};

</script>

<style scoped>
.top-background {
  background: url('../../assets/img/match_policy.jpg') no-repeat center center;
  background-size: cover;
  height: 150px;
}

.record-table {
  width: 800px;
  margin: 20px auto;
}

.pagination-container {
  margin-top: 20px;
  text-align: right;
}

.el-table {
  margin-top: 20px;
  border-radius: 8px;
  overflow: hidden;
}

.el-table th {
  background-color: #f5f7fa;
  text-align: left;
}

.el-table td {
  color: #333;
}

.el-link {
  color: #409eff;
  cursor: pointer;
}

.el-link:hover {
  text-decoration: underline;
}

.company-dashboard {
  padding: 20px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  max-width: 800px;
  margin: 20px auto;
}

.job-management {
  background-color: #fff;
}

.custom-tabs {
  margin-bottom: 20px;
}

.row-container {
  display: flex;
  justify-content: space-between;
  /* 左右分布 */
  align-items: center;
  /* 垂直居中 */
  width: 100%;
}

.container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
}

.tab-switch {
  flex: 1;
}

.post-job-button {
  margin-top: 0;
}
</style>
