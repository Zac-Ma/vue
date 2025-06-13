<template>
   <div class="job-container" v-loading="loading">
    <MyHeader/>
    <div class="top-background"></div>

    <div class="filter-section">
      <!-- 搜索栏 -->
      <div class="search-bar">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="请输入专利名称"
          class="search-input"
        />
        <button class="search-button" @click="handleSearch">搜索专利</button>
      </div>
    </div>

    <!-- 筛选组件 -->
    <JobFilter
      :filters="filters"
      :selected-filters="selectedFilters"
      @filter-change="handleFilterChange"
    />

    <div class="list-wrap">
      <PatentCard
        v-for="(patent, index) in patentList"
        :key="index"
        :patent="patent"
        @cooperation="handleCooperation"
        :labels="patentLabels"
      />
    
      <!-- 分页控件 -->
      <div class="wrap-pagination">
        <el-pagination
          @current-change="handlePageChange"
          :current-page="queryParams.pageNum"
          :page-size="queryParams.pageSize"
          :total="total"
          layout="prev, pager, next"
          background
        ></el-pagination>
      </div>
    </div>

    <MyFoots/>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { getPatent } from '@/api/job/jobsearch';
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import JobFilter from "@/components/Job/JobFilter.vue";
import PatentCard from "@/components/resume/PatentCard.vue";

export default {
  components: {
    MyHeader,
    MyFoots,
    JobFilter,
    PatentCard
  },
  data() {
    return {
      loading: true,
      patentList: [],
       patentLabels: {
        applicationDate: '申请日期',
        authorizationDate: '授权日期',
        expirationDate: '预估到期',
        inventor: '发明人',
        cooperationButton: '合作申请'
      },
      filters: [
        { title: "不限类型", key: "patentType", values: ["发明专利", "实用新型专利", "外观设计专利"] },
        { title: "不限到期", key: "num", values: ["近5年", "近10年", "近15年", "近20年"] },
      ],
      selectedFilters: {
        patentType: "",
        num: "",
      },
      total: 0,
      searchQuery: "",
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        patentName: "",
        patentType: "",
        num: "",
         creditCode: Cookies.get("creditCode") 
      },
    };
  },
  methods: {
    async fetchData(params) {
      try {
        const res = await getPatent(params);
        this.loading = false;
        this.total = res.total;
        this.patentList = res.rows.map(row => ({
          title: row.patentName,
          applicationDate: row.filingDate,
          authorizationDate: row.authorizeDate,
          expirationDate: row.estimateDate,
          inventor: row.inventor,
          type: row.patentType,
          link: "/jobs/Patent/explation/",
          id: row.id
        }));
      } catch (error) {
        console.error('请求数据失败', error);
      }
    },
    handleSearch() {
      this.loading = true
      this.queryParams.patentName = this.searchQuery || "";
      this.queryParams.pageNum = 1;
      this.fetchData(this.queryParams);
    },
    handleCooperation(row) {
     const hasCompany = Cookies.get('creditCode') != "undefined"? true : false;//是否关联企业
      if(hasCompany){
        this.$router.push({
          path: '/jobs/Patent/application',
          query: { id: row.id }
        });

      }else{
        this.$message.error("请绑定企业");
      }
    },
    handleFilterChange(updatedFilters) {
      this.loading = true
      this.queryParams.patentType = updatedFilters.patentType || "";

      const numMatch = updatedFilters.num ? updatedFilters.num.match(/\d+/) : null;
      this.queryParams.num = numMatch ? numMatch[0] : "";  // 提取数字并更新
      
      this.queryParams.pageNum = 1;
      this.fetchData(this.queryParams);
    },
    handlePageChange(pageNum) {
      this.queryParams.pageNum = pageNum;
      this.fetchData(this.queryParams);
    },
  },
  mounted() {
    this.fetchData(this.queryParams);
  }
};
</script>


<style scoped>
.job-container {
 margin: 0 auto;
}

/* 顶部背景 */
.top-background {
  background: url('../../../assets/img/match_policy.jpg') no-repeat center center;
  background-size: cover;
  height: 200px;
}

/* 搜索栏 */
.search-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: -90px auto 10px;
  width: 800px;

}

.search-input {
  flex: 1;
  padding: 12px 15px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: border-color 0.3s ease;
  
}

.search-input:focus {
  border-color: #007bff;
  outline: none;
}

.search-button {
  padding: 10px 20px;
  font-size: 16px;
  color: white;
  background-color: #007bff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.search-button:hover {
  background-color: #0056b3;
}
.list-wrap{
    width: 800px;
    margin:10px auto 0
    }

.wrap-pagination{
  width: 800px;
  margin:20px auto;
  content: ""; 
  display: table; 
  clear: both;
  text-align: right; 
}

.list{
    width: 800px;
    margin: 10px auto;
    display: flex;
    flex-wrap: wrap; /* 自动换行 */
    gap: 10px; /* 控制组件间距 */
}
</style>