<template>
  <div class="job-container">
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
        <WarehouseCardList :cards="cardData" />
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
import { products } from '@/api/job/jobsearch';
import JobFilter from "@/components/Job/JobFilter.vue";
import JobCard from "@/components/Job/JobCard.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue'
import WarehouseCardList from "@/components/resume/WarehouseCardList.vue";


export default {
  components: {
    JobFilter,
    JobCard,
    MyHeader,
    MyFoots,
    WarehouseCardList
  },
  data() {
    return {
        cardData: [],
      filters: [
      {
        title: "不限类别",
        key: "arr1",
        values: ["信息基础设施", "数字化硬件设备", "数字技术与软件应用", "数据要素", "系统集成与平台服务", "解决方案及咨询服务"],
        mapping: {
          "信息基础设施": 1,
          "数字化硬件设备": 2,
          "数字技术与软件应用": 3,
          "数据要素": 4,
          "系统集成与平台服务": 5,
          "解决方案及咨询服务": 6
        }
      },
      {
        title: "不限领域",
        key: "arr2",
        values: ["数字化营销", "数字化生产", "数字化研发设计", "数字化经营管理", "数字化供应链", "数字技术应用", "数字资产管理", "数字能源管理", "数字化战略"],
        mapping: {
          "数字化营销": 1,
          "数字化生产": 2,
          "数字化研发设计": 3,
          "数字化经营管理": 4,
          "数字化供应链": 5,
          "数字技术应用": 6,
          "数字资产管理": 7,
          "数字能源管理": 8,
          "数字化战略": 9
        }
      },
      {
        title: "不限行业",
        key: "arr3",
        values: ["高端装备", "生物医药及健康", "新材料", "绿色能源", "通信设备制造", "轨道交通", "航空航天", "船舶", "汽车零部件"],
        mapping: {
          "高端装备": 1,
          "生物医药及健康": 2,
          "新材料": 3,
          "绿色能源": 4,
          "通信设备制造": 5,
          "轨道交通": 6,
          "航空航天": 7,
          "船舶": 8,
          "汽车零部件": 9
        }
      }
    ],

      selectedFilters: {
        arr1: "",
        arr2: "",
        arr3: "",
      },

     
      total: 0, // 总记录数
      queryParams: {
        pageNum: 1,
        pageSize: 9,
        arr1: [],
        arr2: [],
        arr3: [],
      },

    };
  },
  methods: {
    fetchJobs() {
      products(this.queryParams)
        .then((res) => {
          this.total = res.total
           this.cardData = res.rows.map(row => {
            return {
              imageUrl: row.image,  // 获取图片URL
              title: row.productName,  // 获取产品名称
              company: row.companyName,  // 获取公司名称
              tags: row.productLabeling ? row.productLabeling.split(",").map(item => item.trim()) : [],  // 处理标签字段，避免为空值时出错
              link: "/companyService/productInfo?id="+ row.id,  // 链接到产品详情页
          };

      })
        })
        .catch((error) => {
          console.error("接口请求失败：", error);
        });
    },

   

   handleFilterChange(updatedFilters) {
  // 获取映射
  const arr1Mapping = this.filters.find(f => f.key === 'arr1').mapping;
  const arr2Mapping = this.filters.find(f => f.key === 'arr2').mapping;
  const arr3Mapping = this.filters.find(f => f.key === 'arr3').mapping;

  // 更新 queryParams，传数组
  this.queryParams.arr1 = updatedFilters.arr1 ? [arr1Mapping[updatedFilters.arr1]] : [];
  this.queryParams.arr2 = updatedFilters.arr2 ? [arr2Mapping[updatedFilters.arr2]] : [];
  this.queryParams.arr3 = updatedFilters.arr3 ? [arr3Mapping[updatedFilters.arr3]] : [];

  this.queryParams.pageNum = 1; // 筛选后从第一页开始
  this.fetchJobs();
},


    handlePageChange(page) {
      this.queryParams.pageNum = page; // 更新页码
      this.fetchJobs(); // 获取分页数据
    },
    handleJobClick(id) {
      // 根据id 跳转到详情页
    this.$router.push({ name: "expertDetails", params: { id: id } });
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
