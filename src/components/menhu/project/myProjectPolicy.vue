<template>
    <div class="app-container" v-if="active == 0">

        <div class="f1">政策匹配</div>

        <el-table v-loading="loading" :data="tableList">
            <el-table-column label="序号" align="center" prop="id" />
            <el-table-column label="政策名称" align="center" prop="name" />
            <el-table-column label="政策有效期" align="center" prop="indate" width="180">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.indate, '{y}-{m}-{d}') }}</span>
                </template>
            </el-table-column>
            <el-table-column label="牵头部门" align="center" prop="leading">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_leading_department" :value="scope.row.leading" />
                </template>
            </el-table-column>
            <el-table-column label="联系人" align="center" prop="contact" />
            <el-table-column label="资金范围" align="center" prop="foundRange" />
            <el-table-column label="匹配度" align="center" prop="" />
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" @click="goDetail(scope.row)">详情</el-button>
                    <el-button size="mini" type="text" @click="goDetail2(scope.row)">现在申报</el-button>
                    <!-- <el-button size="mini" type="text" @click="goDetail(scope.row)">模拟申报</el-button> -->
                </template>
            </el-table-column>

        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />


    </div>

    <div class="app-container" v-else-if="active == 2">
        <myProjectPolicyDetail2 @changeActive="changeActive"></myProjectPolicyDetail2>
    </div>
</template>
  
<script>
import { listPolicyManage, getPolicyManage, delPolicyManage, addPolicyManage, updatePolicyManage } from "@/api/policy/PolicyManage";

import myProjectPolicyDetail2 from '@/components/menhu/project/myProjectPolicyDetail2'

import { getInfo } from '@/api/login'

export default {
    dicts: ['app_leading_department', 'app_support', 'app_declaration_status', 'app_label', 'app_policy_area', 'app_special_fund', 'app_policy_classification'],
    data() {
        return {
            active: 0,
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

        };
    },
    components: {
        myProjectPolicyDetail2,
    },
    created() {
        this.getList();
    },
    methods: {
        //子组件调用 改变active
        changeActive(x) {
            this.active = x
        },

        /** 查询政策列表 */
        getList() {
            this.loading = true;

            getInfo().then(res => {
                this.creditCode = res.user.creditCode
                this.queryParams.creditCode = res.user.creditCode
                this.queryParams.projectId = this.$route.query.id

                return listPolicyManage(this.queryParams)

            }).then(response => {
                this.tableList = response.rows;
                this.total = response.total;
                this.loading = false;
            })

        },

        goDetail(row) {
            this.$router.push(`/publicService/policyDetail?id=${row.id}`)
        },
        goDetail2(row) {
            this.$route.query.policyId = row.id

            this.active = 2
        }


    }
};
</script>
  

<style lang="scss" scoped>
.f1 {
    width: 100%;
    color: rgb(85, 85, 85);
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 2rem;
}


</style>