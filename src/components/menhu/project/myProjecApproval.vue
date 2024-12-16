<template>
    <div class="app-container">
     
        <projectIndexView   class="FillDetail"/>

        <!-- <div class="f1">修改此处</div>

        <el-table v-loading="loading" :data="tableList">
            <el-table-column label="审批节点" align="center" prop="" />
            <el-table-column label="审批情况" align="center" prop="" />
            <el-table-column label="审批资料" align="center" prop="" />
            <el-table-column label="审批时间" align="center" prop="" />
            <el-table-column label="审批单位和审批人" align="center" prop="" />
            <el-table-column label="审批状态" align="center" prop="" />
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" @click="goDetail(scope.row)">详情</el-button>
                </template>
            </el-table-column>

        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />
-->

    </div> 
</template>
  
<script>
import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";
import projectIndexView from '@/views/flowable/task/todo/detail/projectIndexView.vue';

import { getInfo } from '@/api/login';

export default {
  name: "myProjectApproval",
  components: {
    projectIndexView,
  },
    dicts: ['app_project_file_type'],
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

        };
    },
    created() {
        // this.getList();
    },
    methods: {

        /** 查询项目档案列表 */
        // getList() {
        //     this.loading = true;

        //     getInfo().then(res => {
        //         this.creditCode = res.user.creditCode
        //         this.queryParams.creditCode = res.user.creditCode
        //         this.queryParams.projectId = this.$route.query.id

        //         return listProjectAttachFile(this.queryParams)

        //     }).then(response => {
        //         this.tableList = response.rows;
        //         this.total = response.total;
        //         this.loading = false;
        //     })

        // },

        goDetail(row) {
            console.log(row);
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