<template>
    <div class="app-container">

        <div class="f1">

            <div class="ss">
                <el-input placeholder="请输入问卷名称" v-model="input" @keyup.native.enter="search">
                    <i slot="suffix" class="el-icon-search" @click="search"></i>
                </el-input>
            </div>

        </div>


        <el-table :data="projectQuestionnaireList">
            <el-table-column label="诊断内容" align="center" prop="title" />
            <el-table-column label="诊断时间" align="center" prop="createTime" />
            <el-table-column label="操作人" align="center" prop="answerBy" />
            <el-table-column label="得分" align="center" prop="scoreSum" />
            <el-table-column label="备注" align="center" prop="remark" />

            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit"
                        @click="$router.push(`/publicService/questionnaireLook?id=${scope.row.questionnaireId}`)">查看</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                        v-hasPermi="['company:CompanyOperate:remove']">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />




    </div>
</template>
  
<script>
import { getInfo } from '@/api/login'
import { listCompanyInformation } from "@/api/company/CompanyInformation";
import { listQuestionnaireUser, getQuestionnaireUser, delQuestionnaireUser, addQuestionnaireUser, updateQuestionnaireUser } from "@/api/questionnaire/questionnaireUser";

export default {
    dicts: ['questionnaire_type', 'questionnaire_scoring_type'],
    data() {
        return {
            input: '',
            form: {},
            projectQuestionnaireList: [],
            total: 0,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                companyName: null,
                creditCode: null,
            },
            rules: {
            },
        };
    },
    created() {
        //回显问卷答题情况表
        this.getList()
    },
    methods: {
        search() {
            this.queryParams.pageNum = 1;
            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode
                if (this.input) {
                    this.queryParams.title = this.input
                }
                else {
                    delete this.queryParams.title
                }

                return listQuestionnaireUser(this.queryParams)

            }).then(response => {
                this.projectQuestionnaireList = response.rows;
                this.total = response.total;
                this.loading = false;
            })
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.input = null
            this.search()
        },

        /** 查询问卷答题情况列表 */
        getList() {
            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode

                return listQuestionnaireUser(this.queryParams)

            }).then(response => {
                this.projectQuestionnaireList = response.rows;
                this.total = response.total;
                this.loading = false;
            })
        },

        /** 删除按钮操作 */
        handleDelete(row) {
            const ids = row.id || this.ids;
            this.$modal.confirm('是否确认删除？').then(function () {
                return delQuestionnaireUser(ids);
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

    .ss {
        width: 50%;
        margin: 0 auto 2rem;
        position: relative;

        i {
            position: absolute;
            top: 50%;
            left: -2rem;
            transform: translateY(-50%);
            display: block;
        }
    }
}
</style>