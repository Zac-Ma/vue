<template>
    <div class="container" v-loading="loading">
        <MyHeader />

        <div class="content">
            <LoanProductCard
                :title="title"
                :bankBranch="bankBranch"
                :loanAmountRange="loanAmountRange"
                :annualInterestRange="annualInterestRange"
                :guaranteeType="guaranteeType"
                :loanTerm="loanTerm"
                :logoUrl="logoUrl"
                :loanAmountRangeLabel="loanAmountRangeLabel"
                :annualInterestRangeLabel="annualInterestRangeLabel"
                :guaranteeTypeLabel="guaranteeTypeLabel"
                :loanTermLabel="loanTermLabel"
                :consultButtonText="consultButtonText"
                :id="id"
                :tenantId="tenantId"
            />

            <LoanTypeComponent
                v-for="(loanData, index) in loanDataList"
                :key="index"
                :title="loanData.title"
                :subtitle="loanData.subtitle"
            />
        </div>

        <MyFoots />
    </div>
</template>

<script>
import { companyLoanListInfo } from "@/api/myselfService/getlist"; 
import MyHeader from '@/components/menhu/MyHeader.vue';
import MyFoots from '@/components/menhu/MyFoots.vue';
import LoanProductCard from "@/components/resume/LoanProductCard.vue";
import LoanTypeComponent from "@/components/resume/text.vue";

export default {
    components: {
        MyHeader,
        MyFoots,
        LoanProductCard,
        LoanTypeComponent
    },
    data() {
        return {
            title: "",
            bankBranch: "",
            loanAmountRange: "",
            annualInterestRange: "",
            guaranteeType: "",
            loanTerm: "",
            logoUrl: "",
            id: "",
            tenantId: "",
            loanAmountRangeLabel: "贷款额度",
            annualInterestRangeLabel: "年化利率",
            guaranteeTypeLabel: "担保方式",
            loanTermLabel: "贷款期限",
            consultButtonText: "产品咨询",

    

            
            loanDataList: [
                { title: "贷款类型", subtitle: "" },
                { title: "产品介绍", subtitle: "" },
                { title: "还款方式", subtitle: "" },
                { title: "申请条件", subtitle: "" },
                { title: "申请材料", subtitle: "" }
            ],

            loading: false 
        };
    },

    created() {
        const id = this.$route.params.id;
      
        this.loading = true;  

        companyLoanListInfo(id)
            .then(res => {
                const data = res.data;
                this.title = data.productName;
                this.bankBranch = data.bankName;
                this.loanAmountRange = `${data.minLimit} - ${data.maxLimit}万元`;
                this.annualInterestRange = `${data.minLimit}% - ${data.maxLimit}%`;
                this.guaranteeType = this.formatGuarantyMode(data.guarantyMode);
                this.loanTerm = `${data.duration}月`;
                this.logoUrl = data.bankBigLogo;
                this.id = data.id;
                this.tenantId = data.tenantId;
               
                this.loanDataList[0].subtitle = this.formatProductType(data.productType);
                this.loanDataList[1].subtitle = data.productInfo;
                this.loanDataList[2].subtitle = this.formatRepayMode(data.repayMode);
                this.loanDataList[3].subtitle = data.applyCondition;
                this.loanDataList[4].subtitle = data.requiredDocuments;

                this.loading = false;  
            })
            .catch(err => {
                console.log("数据请求失败", err);
                this.loading = false; 
            });
    },

    methods: {
        formatGuarantyMode(mode) {
            const modeMap = {
                1: "信用",
                2: "抵押",
                4: "质押",
                8: "第三方保证",
                16: "担保公司担保"
            };
            return modeMap[mode] || "其他";
        },

        formatProductType(type) {
            const modeMap = {
                1: "科技金融",
                2: "首贷金融",
                3: "绿色金融",
                4: "乡村振兴",
                5: "人才扶持"
            };
            return modeMap[type] || "其他";
        },

        formatRepayMode(type) {
            const modeMap = {
                1: "分期还款",
                2: "到期还款",
                4: "随借随还",
                8: "等额本金",
                16: "等额本息",
                32: "按期付息到期还本"
            };
            return modeMap[type] || "其他";
        }
    }
}
</script>



<style scope>
/* 整体布局 */
.container {
 margin: 0 auto;
}
.content{
    width: 800px;
    margin: 20px auto 50px;
}

</style>