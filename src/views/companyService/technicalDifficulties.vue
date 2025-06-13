<template>
  
  <div class="job-container" v-loading = "loading">
    <MyHeader/>
    <!-- 顶部背景 -->
    <div class="top-background"></div>
 
    <!-- 筛选组件 -->
    <div style="margin-top: -80px;">
        <JobFilter
      :filters="filters"
      :selected-filters="selectedFilters"
      @filter-change="handleFilterChange"
    />
    </div>

    <div class="list">
        <ProjectCard
        v-for="(item, index) in projectList"
        :key="index"
        :amount="item.amount"
        :title="item.title"
        :company="item.company"
        :buttonText="item.buttonText"
        @consult="handleConsultClick(item)"
        />
    </div>

    <!-- 分页控件 -->
    <div class="wrap-pagination" >
      <div class="pagination">
      <el-pagination
        @current-change="handlePageChange" 
        :current-page="queryParams.currentPage" 
        :page-size="queryParams.jobsPerPage" 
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
import { difficulties } from '@/api/job/jobsearch';
import JobFilter from "@/components/Job/JobFilter.vue";
import JobCard from "@/components/Job/JobCard.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue'
import ProjectCard from '@/components/resume/ProjectCard.vue';

export default {
  components: {
    JobFilter,
    JobCard,
    MyHeader,
    MyFoots,
    ProjectCard
    
  },
  data() {
    return {

      loading:true,
      projectList: [ ],

      filters: [
        { title: "不限领域", key: "field", values: ["电子信息", "先进制造", "生命健康","新材料","新能源"] },
        { 
          title: "不限金额", 
          key: "titleLevel", 
          values: ["面议", "1-50万", "50-100万", "500-1000万","1000万以上"],
          ranges:{
            "面议": { num1: "", num2: 0 },
            "1-50万": { num1: 50, num2: 100 },
            "50-100万": { num1: 100, num2: 500 },
            "500-1000万": { num1: 500, num2: 1000 },
            "1000万以上": { num1: 1000, num2: "" },
          }
        },
      ],

       selectedFilters: {
        field: "",
        titleLevel: "",
      },

      total: 0, // 总记录数
      queryParams: {
        pageNum: 1, // 当前页码
        pageSize: 10, // 每页显示的岗位数量
      },
    };
  },
  methods: {

    handleConsultClick(item) {
       this.$router.push({ 
        name: 'coperation', 
        params: { id: item.id } 
    })
    },
    
    fetchJobs() {
      difficulties(this.queryParams)// 调用岗位接口
        .then((res) => {
          this.total = res.total || 0; // 设置总记录数
          this.loading = false
          this.projectList = res.rows.map(row =>{
            return{
              amount: row.rewardAmount+"万",
              title: row.name,
              company: row.companyName,
              buttonText: "立即咨询",
              id:row.id,
            }
          })
        })
        .catch((error) => {
          console.error("接口请求失败：", error);
        });
    },

    

    handleFilterChange(updatedFilters) {
  // 更新筛选条件
  this.queryParams.field = updatedFilters.field || "";

  const { num1, num2 } = this.filters
    .find((f) => f.key === "titleLevel")
    .ranges[updatedFilters.titleLevel] || {}; // 获取对应的 num1 和 num2
  
  // 如果 num1 或 num2 是 undefined 或空值，则确保传递为空字符串
  this.queryParams.num1 = num1 !== undefined ? num1 : "";
  this.queryParams.num2 = num2 !== undefined ? num2 : "";

  // 每次筛选后从第一页开始加载
  this.queryParams.pageNum = 1;
  this.loading = true;

  // 调用 fetchJobs 方法加载数据
  this.fetchJobs();
},


    handlePageChange(page) {
      this.loading = true;
      this.queryParams.pageNum = page; // 更新页码
      this.fetchJobs(); // 获取分页数据
    },
    handleJobClick(id) {
      // 根据id 跳转到详情页
    this.$router.push({ name: "coperation", params: { id: id } });
  },

  },
  mounted() {
    this.fetchJobs(); // 初始化加载数据
  },
};
</script>


 

<style scoped>
/* 整体布局 */
.job-container {
 margin: 0 auto;
}

/* 顶部背景 */
.top-background {
  background: url('../../assets/img/match_policy.jpg') no-repeat center center;
  background-size: cover;
  height: 200px;
}

.wrap-pagination{
  width: 800px;
  margin:20px auto;
  content: ""; 
  display: table; 
  clear: both; 
}
.pagination {
  float: right;
  text-align: center;
}
.list{
    width: 800px;
    margin: 10px auto;
    display: flex;
    flex-wrap: wrap; /* 自动换行 */
    gap: 10px; /* 控制组件间距 */
}
</style>
