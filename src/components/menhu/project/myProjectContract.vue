<template>
    <div class="app-container" v-if="active == 0">

        <div class="f1"><button class="f13" @click="goAdd">+ 添加合同</button></div>

        <el-table v-loading="loading" :data="tableList">
            <el-table-column label="序号" align="center" prop="id" />
            <el-table-column label="合同名称" align="center" prop="contractName" />
            <el-table-column label="合同编号" align="center" prop="contractCode" />
            <el-table-column label="采购主体" align="center" prop="agent" />
            <el-table-column label="供应商" align="center" prop="procurementPlatform" />
            <el-table-column label="签订日期" align="center" prop="signingTime" />
            <el-table-column label="合同金额" align="center" prop="contractAmount" />
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" @click="goDetail(scope.row)">详情</el-button>
                    <el-button size="mini" type="text" @click="goUpdate(scope.row)">修改</el-button>
                    <el-button size="mini" type="text" @click="del(scope.row)">删除</el-button>
                    <el-button size="mini" type="text" @click="goInvoice(scope.row)">发票</el-button>
                </template>
            </el-table-column>

        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />

    </div>

    <div class="app-container" v-else-if="active == 1">
        <myProjectContractUpdate @changeActive="changeActive"></myProjectContractUpdate>
    </div>
    <div class="app-container" v-else-if="active == 2">
        <myProjectContractDetail @changeActive="changeActive"></myProjectContractDetail>
    </div>
    <div class="app-container" v-else-if="active == 3">
        <myProjectContractInvoice @changeActive="changeActive"></myProjectContractInvoice>
    </div>
</template>
  
<script>
import { listContract, getContract, delContract, addContract, updateContract } from "@/api/contract/contract";

import { getInfo } from '@/api/login'

import myProjectContractUpdate from '@/components/menhu/project/myProjectContractUpdate'
import myProjectContractDetail from '@/components/menhu/project/myProjectContractDetail'
import myProjectContractInvoice from '@/components/menhu/project/myProjectContractInvoice'

export default {
    dicts: ['app_project_type', 'app_procurement_method', 'app_project_nature'],
    data() {
        return {
            creditCode: null,
            tableList: [],
            loading: true,
            total: 0,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                creditCode: null,
                projectId: null,
            },
            active: 0,
        };
    },
    components: {
        myProjectContractUpdate,
        myProjectContractDetail,
        myProjectContractInvoice,
    },
    created() {
        this.getList();
    },
    methods: {
        //子组件调用 改变active
        changeActive(x) {
            this.active = x
        },
        /** 查询项目档案列表 */
        getList() {
            this.loading = true;

            getInfo().then(res => {
                this.creditCode = res.user.creditCode
                this.queryParams.creditCode = res.user.creditCode
                this.queryParams.projectId = this.$route.query.id

                return listContract(this.queryParams)

            }).then(response => {
                this.tableList = response.rows;
                this.total = response.total;
                this.loading = false;
            })

        },

        goAdd() {
            this.active = 1
        },
        goDetail(row) {
            this.$route.query.rowid = row.id
            this.active = 2
        },
        goUpdate(row) {
            this.$route.query.rowid = row.id
            this.active = 1
        },
        goInvoice(row) {
            this.$route.query.rowid = row.id
            this.active = 3
        },
        del(row) {
            this.$modal.confirm('是否确认删除合同管理编号为"' + row.id + '"的数据项？').then(function () {
                return delContract(row.id);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },

    }
};
</script>
  

<style lang="scss" scoped>
.f1 {
    width: 100%;

    button {
        background-color: white;
        color: rgb(20, 146, 255);
        border: 1px solid rgb(20, 146, 255);
        width: 10%;
        margin-left: 85%;
        margin-bottom: 1rem;
        height: 3.5rem;
        font-size: 1.5rem;
        border-radius: 1rem;
    }
}
</style>