<template>
    <div class="app-container">

        <!-- <div class="f1">
            <div class="left" ref="nav">
                <div class="active" @click="changeActive(0)">全部</div>
                <div @click="changeActive(1)">待处理</div>
                <div @click="changeActive(2)">办理中</div>
                <div @click="changeActive(3)">已完成</div>
            </div>
            <div class="right">
                <div class="cg">我的草稿</div>
                <div class="gd">查看更多></div>
            </div>
        </div> -->

        <el-table v-loading="loading" :data="projectBaseInfoList">
            <el-table-column label="申报人" align="center" prop="createBy" />
            <el-table-column label="办件单号" align="center" prop="id" />
            <el-table-column label="事项名称" align="center" prop="projectName" />

            <el-table-column label="办件时间" align="center" prop="createTime" width="180">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
                </template>
            </el-table-column>

            <el-table-column label="状态" align="center" prop="" />

            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="gotoDetail(scope.row)">详情</el-button>
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="gotoAgain(scope.row)">再办一单</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />


    </div>
</template>
  
<script>
import { listProjectBaseInfo, getProjectBaseInfo, delProjectBaseInfo, addProjectBaseInfo, updateProjectBaseInfo } from "@/api/project/projectBaseInfo";

import { getInfo } from '@/api/login'
import { listCompanyInformation } from "@/api/company/CompanyInformation";

export default {
    name: "ProjectBaseInfo",
    dicts: ['app_project_type', 'app_province', 'app_company_type', 'app_company_level', 'app_county', 'app_project_nature', 'app_unit_type', 'app_city', 'app_relevant_department'],
    data() {
        return {
            // 遮罩层
            loading: true,
            // 选中数组
            ids: [],
            // 非单个禁用
            single: true,
            // 非多个禁用
            multiple: true,
            // 显示搜索条件
            showSearch: true,
            // 总条数
            total: 0,
            // 项目管理表格数据
            projectBaseInfoList: [],
            // 弹出层标题
            title: "",
            // 是否显示弹出层
            open: false,
            // 数字化现状时间范围
            daterangeBeginTime: [],
            // 数字化现状时间范围
            daterangeEndTime: [],
            // 数字化现状时间范围
            daterangeRegistrTime: [],
            // 数字化现状时间范围
            daterangeCreateTime: [],
            // 数字化现状时间范围
            daterangeUpdateTime: [],
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                projectCode: null,
                companyName: null,
                creditCode: null,
                projectName: null,
                projectType: null,
                projectNature: null,
                beginTime: null,
                endTime: null,
                expectedInvestment: null,
                city: null,
                relevantDepartment: null,
                unitType: null,
                companyType: null,
                registrTime: null,
                companyLevel: null,
                operatingRevenue: null,
                productValue: null,
                rdCost: null,
                informationSystemCost: null,
                contacts: null,
                contactNumber: null,
                contactsEmail: null,
                businessAddress: null,
                constructionAddress: null,
                peopleNumber: null,
                computerPeopleNumber: null,
                bachelorDegreeNumber: null,
                intermediateTitleNumber: null,
                basicInformation: null,
                digitalTransformation: null,
                digitalSituation: null,
                createTime: null,
            },
            // 表单参数
            form: {},

        };
    },
    created() {
        this.getList();
    },
    methods: {
        changeActive(x) {
            for (let i = 0; i < this.$refs['nav'].children.length; i++) {
                if (i != x) {
                    this.$refs['nav'].children[i].className = ''
                } else {
                    this.$refs['nav'].children[i].className = 'active'
                }

            }

        },

        gotoDetail(row) {
            // console.log(row);
            this.$route.query.id = row.id
            // this.$emit('changeNav',true)
            this.$router.push(`/industrialProject/projectAllInfo?id=${row.id}`)
        },

        gotoAgain(row) {
            this.$route.query.projectId = row.id
            this.$router.push(`/industrialProject/projectApplicationFill?id=${row.projectId}&projectCode=${row.projectCode}&projectId=${row.id}`)
        },

        /** 查询项目管理列表 */
        getList() {
            this.loading = true;
            this.queryParams.params = {};

            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode

                return listProjectBaseInfo(this.queryParams)

            }).then(response => {
                this.projectBaseInfoList = response.rows;
                this.total = response.total;
                this.loading = false;
            })

            // listProjectBaseInfo(this.queryParams).then(response => {
            //     this.projectBaseInfoList = response.rows;
            //     this.total = response.total;
            //     this.loading = false;
            // });
        },


        /** 删除按钮操作 */
        handleDelete(row) {
            const ids = row.id || this.ids;
            this.$modal.confirm('是否确认删除项目管理编号为"' + ids + '"的数据项？').then(function () {
                return delProjectBaseInfo(ids);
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
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3rem;

    .left {
        width: 25%;
        height: 5rem;
        background-color: rgb(243, 245, 249);
        display: flex;
        justify-content: space-evenly;
        align-items: center;

        >div {
            width: 25%;
            font-size: 1.1rem;
            line-height: 5rem;
            text-align: center;
            padding: 0 1rem;
            cursor: pointer;
        }

        .active {
            background-color: rgb(3, 102, 241);
            color: white;
            border-radius: 1rem;
        }
    }

    .right {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;

        .cg {
            border: 1px solid rgb(147, 189, 249);
            border-radius: 1rem;
            text-align: center;
            padding: 0.5rem 1rem;
            cursor: pointer;
            color: rgb(3, 102, 241);
            margin-bottom: 2rem;
        }

        .gd {
            cursor: pointer;
        }

    }

}
</style>