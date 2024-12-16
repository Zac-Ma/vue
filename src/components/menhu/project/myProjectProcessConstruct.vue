<template>
    <div class="app-container">
        <div class="f1">
            <button class="f11" @click="changeActive(21)">+ 添加建设计划</button>
            <button class="f13" @click="changeActive(0)">返回</button>
        </div>

        <div class="f2">
            <div class="title">基本信息</div>

            <table align="center" class="xx">
                <tr>
                    <td class="t">项目名称</td>
                    <td class="c">{{ projectBaseInfo.projectName }}</td>
                    <td class="t">项目地址</td>
                    <td class="c">{{ projectBaseInfo.constructionAddress }}</td>
                </tr>
                <tr>
                    <td class="t">项目类型</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_project_type, projectBaseInfo.projectType) }}</td>
                    <td class="t">项目性质</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_project_nature, projectBaseInfo.projectNature) }}</td>
                </tr>
                <tr>
                    <td class="t">开始时间</td>
                    <td class="c">{{ projectBaseInfo.beginTime }}</td>
                    <td class="t">完成时间</td>
                    <td class="c">{{ projectBaseInfo.endTime }}</td>
                </tr>
                <tr>
                    <td class="t">预计投资</td>
                    <td class="c">{{ projectBaseInfo.expectedInvestment }}</td>
                    <td class="t">自筹资金</td>
                    <td class="c"></td>
                </tr>
            </table>

        </div>

        <div class="f3">
            <div class="title">建设计划管理</div>
        </div>

        <div class="f4">
            <div class="f24">
                <div class="top">总投资进度</div>
                <el-progress class="bottom" v-if="!isNaN(Math.round(sum4 * 100))"
                    :percentage="Math.round(sum4 * 100)"></el-progress>
            </div>
            <!-- <div class="f25" @click="changeActive(21)">添加建设计划</div> -->
        </div>

        <el-table :data="projectConstructPlanList" :key="rendertable">
            <el-table-column label="年份" align="center" prop="year" />
            <el-table-column label="里程碑时间" align="center" prop="milestoneDate" />
            <el-table-column label="建设目标内容" align="center" prop="milestoneObject" />
            <el-table-column label="实际完成情况" align="center" prop="progressSum" />
            <!-- <el-table-column label="上传资料" align="center" prop="file" /> -->
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit"
                        @click="changeActive(21, scope.row)">编辑</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />

    </div>
</template>
  
<script>
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { listProjectBaseInfo, listProjectCompanyLabel } from '@/api/menhu/industrialProject.js'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import { listProjectConstructPlan, getProjectConstructPlan, delProjectConstructPlan, addProjectConstructPlan, updateProjectConstructPlan } from "@/api/project/projectConstructPlan";
import { listProjectConstructDetail, getProjectConstructDetail, delProjectConstructDetail, addProjectConstructDetail, updateProjectConstructDetail } from "@/api/project/projectConstructDetail";

import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

export default {
    dicts: ['app_project_type', 'app_project_nature', 'app_year', 'app_year_month', 'app_fund_source'],
    data() {
        return {
            creditCode: null,
            projectBaseInfo: {},

            rendertable: null,
            rendertable2: null,
            sum4: 0,

            // 遮罩层
            loading: true,
            // 总条数
            total: 0,
            // 建设计划管理表格数据
            projectConstructPlanList: [],
            // 弹出层标题
            title: "",
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                companyName: null,
                creditCode: null,
                projectId: null,
                projectCode: null,
                projectName: null,
                year: null,
                milestoneDate: null,
                milestoneObject: null,
                milestoneContent: null,
                clickCount: null
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {
            },


        };
    },
    created() {
        //回显基本信息
        getInfo().then(res => {
            this.creditCode = res.user.creditCode


            return getProjectBaseInfo(this.$route.query.id)

        }).then(res => {
            this.projectBaseInfo = res.data
        })

        //回显建设计划
        this.getList()
    },
    methods: {
        changeActive(x, row) {
            if (row) {
                this.$route.query.rowid = row.id
            }
            else {
                delete this.$route.query.rowid
            }
            this.$emit('changeActive', x)
        },

        /** 查询建设计划列表 */
        getList() {
            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode
                this.queryParams.projectId = this.$route.query.id

                return listProjectConstructPlan(this.queryParams)

            }).then(response => {
                this.projectConstructPlanList = response.rows;
                this.total = response.total;

                //计算每一年的完成进度
                for (let i = 0; i < this.projectConstructPlanList.length; i++) {
                    this.projectConstructPlanList[i].progressSum = 0;
                }
                listProjectConstructDetail(this.queryParams).then(res => {

                    for (let i = 0; i < this.projectConstructPlanList.length; i++) {
                        let count = 0
                        for (let j = 0; j < res.rows.length; j++) {
                            if (res.rows[j].year == this.projectConstructPlanList[i].year) {
                                this.projectConstructPlanList[i].progressSum += res.rows[j].progress;
                                count++

                                //为了更新视图
                                this.rendertable = Math.random()
                            }
                        }
                        this.projectConstructPlanList[i].progressSum /= count
                    }

                    //计算
                    let count = 0
                    for (let i = 0; i < this.projectConstructPlanList.length; i++) {
                        this.sum4 += this.projectConstructPlanList[i].progressSum
                        count++
                    }
                    this.sum4 /= count

                });

                //回显附件
                listProjectAttachFile({ creditCode: this.queryParams.creditCode, projectId: this.$route.query.id }).then(res => {
                    for (let i = 0; i < this.projectConstructPlanList.length; i++) {
                        this.projectConstructPlanList[i].file = ''
                        for (let j = 0; j < res.rows.length; j++) {
                            if (res.rows[j].createTime.slice(0, 4) == this.projectConstructPlanList[i].year && (res.rows[j].fileType == 5 || res.rows[j].fileType == 6)) {
                                this.projectConstructPlanList[i].file += res.rows[j].fileName;
                                this.projectConstructPlanList[i].file += '\n';
                                //为了更新视图
                                this.rendertable = Math.random()
                            }
                        }
                    }
                });
            })
        },


        /** 删除建设计划按钮操作 */
        handleDelete(row) {
            const IDs = row.id
            this.$modal.confirm('是否确认删除建设计划管理编号为"' + IDs + '"的数据项？').then(function () {
                return delProjectConstructPlan(IDs);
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
    width: 30%;
    margin-left: auto;

    button {
        background-color: white;
        /* color: rgb(20, 146, 255); */
        border: 1px solid rgb(20, 146, 255);
        width: 40%;
        margin: 0 1rem;
        height: 3.5rem;
        font-size: 1.2rem;
        border-radius: 0.5rem;
        color: rgb(239, 239, 239);
        background-color: rgb(0, 128, 255);
        cursor: pointer;
    }
}

.f2 {
    width: 100%;
    margin-bottom: 3rem;

    table {
        border-collapse: collapse;
    }

    table,
    table tr th,
    table tr td {
        border: 1px solid rgb(215, 215, 215);
    }

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

    .xx {
        width: 95%;

        .t {
            width: 10%;
            padding: 1rem;
            text-align: center;
            background-color: rgb(242, 242, 242);
        }

        .c {
            width: 40%;
            padding: 1rem;
            text-align: center;
        }
    }
}



.f3 {
    width: 100%;

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }
}

.f4 {
    width: 100%;
    display: flex;
    justify-content: right;
    align-items: center;
    margin-bottom: 3rem;


    .f24 {
        width: 40%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 1rem 0;
        margin-right: 4rem;

        .top {
            font-size: 1.5rem;
        }


    }

    .f25 {
        width: 10%;
        border: 1px solid rgb(0, 128, 255);
        text-align: center;
        padding: 1rem 0;
        border-radius: 0.5rem;
        color: rgb(239, 239, 239);
        background-color: rgb(0, 128, 255);
        cursor: pointer;
        margin-right: 4rem;
    }
}




::v-deep .el-table .cell {
    white-space: pre-line;
}
</style>