<template>
    <div v-loading = "loading">
        <MyHeader/>
         <!-- 顶部背景 -->
    <div class="top-background"></div>

    <!-- 搜索和筛选部分 -->
    <div class="filter-section">
      <!-- 搜索栏 -->
      <div class="search-bar">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="请输入金融产品名称"
          class="search-input"
        />
        <button class="search-button" @click="handleSearch">搜索产品</button>
       </div>
      </div>

        <!-- 筛选组件 -->
        <loan-filter 
        :filters="loanFilters" 
        @filter-change="handleFilterChange" 
        @request-sub-banks="fetchSubBanks"
        />

        <PatentCard
         v-for="(item, index) in parentPatentList"
         :key="index"
         :patent="item"
         :labels="patentLabels"
         @cooperation="handleCooperation"
         />

         <div class="wrap-pagination">
        <el-pagination
          @current-change="handlePageChange"
          :current-page="params.pageNum"
          :page-size="params.pageSize"
          :total="total"
          layout="prev, pager, next"
          background
        ></el-pagination>
      </div>
   
       <MyFoots/>
      </div>
</template>

<script>
import { getBusinessList,bankList } from '@/api/job/jobsearch';
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import LoanFilter from "@/components/Job/LoanFilter.vue";
import PatentCard from "@/components/resume/PatentCard.vue";

export default{
    components:{
        LoanFilter,
        PatentCard,
        MyHeader,
        MyFoots
    },
    data(){ 
        return{
          loading:true,
          parentPatentList:[],
      // list组件文字配置
      patentLabels: {
        applicationDate: '贷款额度',
        authorizationDate: '年化利率',
        expirationDate: '担保方式',
        inventor: '贷款期限',
        cooperationButton: '产品咨询'
      },
            loanFilters: [
        {
          title: "不限机构",
          key: "institutionType",
          values: [
            "国有商业银行",
            "股份制商业银行",
            "城市商业银行",
            "农村商业银行",
            "民营银行"
          ],
          children: {
            "国有商业银行": ["x", "xx"],
            "股份制商业银行": ["x", "xx", "兴业银行", "中信银行"],
            "城市商业银行": ["xx", "上海银行", "江苏银行", "宁波银行"],
            "农村商业银行": ["XX农商行1"],
            "民营银行": ["XX民营银行1"]
          }
        },
        {
          title: "不限类型",
          key: "productType",
          values: [
            { label: "科技金融", value: 1 },
            { label: "青岛金融", value: 2 },
            { label: "绿色金融", value: 3 },
            { label: "乡村振兴", value: 4 },
            { label: "人才扶持", value: 5 },
          ]

        },
        {
          title: "贷款期限",
          key: "loanTerm",
          values: ["3个月以下", "6个月以下", "12个月以下", "36个月以下", "36个月以上"]
        },
        {
          title: "贷款额度",
          key: "loanAmount",
          values: ["30万以下", "30-100万", "100-300万", "300-500万", "500万以上"],
           ranges: {
            "30万以下": { limitNum1: 0, limitNum2: 30 },
            "30-100万": { limitNum1: 30, limitNum2: 100 },
            "100-300万": { limitNum1: 100, limitNum2: 300 },
            "300-500万": { limitNum1: 300, limitNum2: 500 },
            "500万以上": { limitNum1: 500, limitNum2: 100000 },
          },
        }
      ],

       selectedFilters: {
        productType: "",
        loanAmount:"",
      },

      searchQuery:"",
      total:0,
      params:{
        pageNum: 1,
        pageSize: 10
      },

      
        }
    },
    
    methods: {
        fetchData(params){
            getBusinessList(params)
            .then((res) =>{
              this.loading = false;
              this.total = res.total;
              this.parentPatentList = res.rows.map((row) =>{
               const guarantyModes = {
                  1: '信用',
                  2: '抵押',
                  4: '质押',
                  8: '第三方保证',
                  16: '担保公司担保'
                };
                return{
                title : row.productName,
                applicationDate: `${row.minLimit} - ${row.maxLimit}万`,
                authorizationDate: `${row.minRate ?? '--'}% - ${row.maxRate ?? '--'}%`,
                expirationDate: guarantyModes[row.guarantyMode] || '未知担保方式',
                inventor: row.duration+"月",
                type: row.bankName,
                link: "/companyService/details",
                id: row.id,
                tenantId:row.tenantId,
               }
              })
            })
            .catch((err) =>{
                console.log("请求接口失败",err);
            })
        },


    handleFilterChange(updatedFilters) {
      // this.loading = true
      // this.params.productType = updatedFilters.productType || "";
      //  if (updatedFilters.loanAmount) {
      //   const { limitNum1, limitNum2 } = this.filters.find((f) => f.key === "loanAmount").ranges[updatedFilters.loanAmount];
      //   this.params.limitNum1 = limitNum1;
      //   this.params.limitNum2 = limitNum2;
      // } else {
      //   this.params.limitNum1 = null;
      //   this.params.limitNum2 = null;
      // }
      // this.params.pageNum = 1; // 筛选后从第一页开始
      // this.fetchData(this.params)
    },

    fetchSubBanks: function(payload) {
      this.loading = true;
      const { key, value } = payload;
      const param = {
        bankType: value
      };
  
      bankList(param)
      .then((response) => {
        if (response.code == 200) {
         const filterToUpdate = this.loanFilters.find(f => f.key === key);
         if (filterToUpdate) {
        filterToUpdate.children[value] = response.rows.map(bank => bank.bankName);
      }
        this.loading = false;
      }
      })
      .catch((err) => {
        console.log("数据获取失败", err);
        this.loading = false;
      });
},


    handleSearch(){

    },
    handleCooperation(rows){
     this.$router.push(`/companyService/productInquire/${rows.id}/${rows.tenantId}`);
    },
    handlePageChange(pageNum){
      const params = { ...(this.params || {}), pageNum };
      this.fetchData(params)
    },
  },
  created(){
    this.fetchData(this.params)
  }
}

</script>

<style scope>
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
.list{
    width: 800px;
    margin: 10px auto;
    display: flex;
    flex-wrap: wrap; /* 自动换行 */
     gap: 10px; /* 控制组件间距 */
}
.wrap-pagination{
  width: 800px;
  margin: 20px auto;
  text-align: right;
}
</style>