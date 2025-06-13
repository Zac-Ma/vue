<template>
    <div v-loading = "loading" >
        <MyHeader/>
       <!-- 传递背景图片、标题和公司名称给子组件 -->
    <navHeader
      title="金融产品咨询"
      :companyName="companyName"
    />

     <ProductInfoTable 
     :title="productTitle" 
     :tableData="productData" />

     <LoanForm
      :title="title"
      :companyList="companyList"
      :productId = "productId"
      @submit="handleFormSubmit"
      @back="handleBackClick"
    />
    <MyFoots/>
    </div>
</template>

<script>
import Cookies from "js-cookie";
import { productInfo } from'@/api/job/jobsearch';
import navHeader from "@/components/resume/navHeader.vue";
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue'
import ProductInfoTable from "@/components/resume/ProductInfoTable.vue";
import LoanForm from "@/components/resume/LoanForm.vue";

export default{
    components:{
        MyHeader,
        navHeader,
        ProductInfoTable,
        LoanForm,
        MyFoots
    },
    data(){
        return{
          loading:true,
          productTitle: "产品信息",
          companyName: Cookies.get('companyName'),
          id:null,
          productId:null,
             // 表格数据
            productData: [
              {
                label1: "产品名称",
                value1: "",
                label2: "所属银行",
                value2: "",
              },
              {
                label1: "贷款额度",
                value1: "",
                label2: "贷款期限",
                value2: "",
              },
              {
                label1: "年化利率",
                value1: "",
                label2: "担保方式",
                value2: "",
              },
              {
                label1: "还款方式",
                value1: "",
                label2: "贷款类型",
                value2: "",
              },
            ],
            repayModeMap: {
              1: '分期还款',     
              2: '到期还款',      
              4: '随借随还',      
              8: '等额本金',      
              16: '等额本息',     
              32: '按期付息到期还本', 
          },
          productTypeMap: {
            1: '科技金融',      
            2: '首贷金融',     
            3: '绿色金融',      
            4: '乡村振兴',      
            5: '人才扶持',      
          },

        }
    },
    created() {
    const id = this.$route.params.id;
    this.id = id
    const productId = this.$route.params.productId;
    this.productId = productId
    productInfo(id)
    .then(res => {
      this.loading = false;
      const data = res.data;
      const guarantyModes = {
                  1: '信用',
                  2: '抵押',
                  4: '质押',
                  8: '第三方保证',
                  16: '担保公司担保'
                };
      this.productData[0].value1 = data.productName
      this.productData[0].value2 = data.bankName

      this.productData[1].value1 = `${data.minLimit || 0}-${data.maxLimit || 0}万`;
      this.productData[1].value2 = `${data.maxDuration || 0}个月`;

      this.productData[2].value1 = `${data.minRate || 0}-${data.maxRate || 0}%`;
      this.productData[2].value2 = guarantyModes[res.data.guarantyMode]|| '未知担保方式',

      this.productData[3].value1 = this.repayModeMap[data.repayMode] || '未知还款方式';
      this.productData[3].value2 = this.productTypeMap[data.productType] || '未知产品类型';
    })
  }
}




</script>
