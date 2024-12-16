<template>
    <div class="app-container" v-if="active == 0">

        <!-- <div class="f1">
            <div class="title">投资计划</div>
        </div>

        <div class="f2">
            <div class="f21">
                <div class="top" v-if="projectInvestPlanList[0]">{{ sum1 }}万元</div>
                <div class="bottom">总投资</div>
            </div>
            <div class="f21">
                <div class="top" v-if="projectInvestPlanList[0]">{{ sum2 }}万元</div>
                <div class="bottom">累计投资</div>
            </div>
            <div class="f21">
                <div class="top" v-if="projectInvestPlanList[0]">{{ sum3 }}万元</div>
                <div class="bottom">本年投资</div>
            </div>
            <div class="f24">
                <div class="top">总投资进度</div>
                <el-progress class="bottom" v-if="!isNaN(Math.round(sum2 / sum1 * 100))"
                    :percentage="Math.round(sum2 / sum1 * 100)"></el-progress>
            </div>
            <div class="f25" @click="active = 1">投资计划管理</div>
            <div class="f25" @click="active = 2">投资过程管理</div>
        </div> -->
<!-- 
        <el-table :data="projectInvestPlanList" :key="rendertable">
            <el-table-column label="资金来源" align="center" prop="fundSource">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_fund_source" :value="scope.row.fundSource" />
                </template>
            </el-table-column>

            <el-table-column label="投资时间" align="center" prop="year">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_year" :value="scope.row.year" />
                </template>
            </el-table-column>

            <el-table-column label="计划投资" align="center" prop="fundAmount" />
            <el-table-column label="实际投资" align="center" prop="fundAmountSum" />
            <el-table-column label="投资进展说明" align="center" prop="remark" />
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
               
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>

        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" /> -->


        <div class="f3">
            <div class="title">建设计划</div>
        </div>

        <div class="f4">
            <div class="f24">
                <div class="top">总建设进度</div>
                <el-progress class="bottom" v-if="!isNaN(Math.round(sum4 * 100))"
                    :percentage="Math.round(sum4 * 100)"></el-progress>
            </div>
            <div class="f25" @click="active = 3">建设计划管理</div>
            <div class="f25" @click="active = 4">建设过程管理</div>
        </div>

        <el-table :data="projectConstructPlanList" :key="rendertable2">
            <el-table-column label="计划时间" align="center" prop="year" />
            <el-table-column label="计划内容" align="center" prop="milestoneObject" />
            <el-table-column label="完成时间" align="center" prop="milestoneDate" />
            <el-table-column label="完成情况" align="center" prop="progressSum" />
            <!-- <el-table-column label="上传资料" align="center" prop="file" /> -->
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <!-- <el-button size="mini" type="text" icon="el-icon-edit" @click="">编辑</el-button> -->
                    <el-button size="mini" type="text" icon="el-icon-delete"
                        @click="handleDelete2(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>

        <pagination v-show="total > 0" :total="total2" :page.sync="queryParams2.pageNum" :limit.sync="queryParams2.pageSize"
            @pagination="getList2" />

    </div>

    <div class="app-container" v-else-if="active == 1">
        <myProjectProcessInvest @changeActive="changeActive"></myProjectProcessInvest>
    </div>
    <div class="app-container" v-else-if="active == 2">
        <myProjectProcessInvest2 @changeActive="changeActive"></myProjectProcessInvest2>
    </div>
    <div class="app-container" v-else-if="active == 11">
        <myProjectProcessInvestPlan @changeActive="changeActive"></myProjectProcessInvestPlan>
    </div>
    <div class="app-container" v-else-if="active == 12">
        <myProjectProcessInvestDetail @changeActive="changeActive"></myProjectProcessInvestDetail>
    </div>


    <div class="app-container" v-else-if="active == 3">
        <myProjectProcessConstruct @changeActive="changeActive"></myProjectProcessConstruct>
    </div>
    <div class="app-container" v-else-if="active == 4">
        <myProjectProcessConstruct2 @changeActive="changeActive"></myProjectProcessConstruct2>
    </div>
    <div class="app-container" v-else-if="active == 21">
        <myProjectProcessConstructPlan @changeActive="changeActive"></myProjectProcessConstructPlan>
    </div>
    <div class="app-container" v-else-if="active == 22">
        <myProjectProcessConstructDetail @changeActive="changeActive"></myProjectProcessConstructDetail>
    </div>
    <div class="app-container" v-else-if="active == 23">
        <myProjectProcessConstructDetail2 @changeActive="changeActive"></myProjectProcessConstructDetail2>
    </div>
</template>
  
<script>
import { getInfo } from '@/api/login'
import { listCompanyInformation } from "@/api/company/CompanyInformation";
import { listProjectInvestDetail, getProjectInvestDetail, delProjectInvestDetail, addProjectInvestDetail, updateProjectInvestDetail } from "@/api/project/projectInvestDetail";
import { listProjectInvestPlan, getProjectInvestPlan, delProjectInvestPlan, addProjectInvestPlan, updateProjectInvestPlan } from "@/api/project/projectInvestPlan";

import { listProjectConstructPlan, getProjectConstructPlan, delProjectConstructPlan, addProjectConstructPlan, updateProjectConstructPlan } from "@/api/project/projectConstructPlan";
import { listProjectConstructDetail, getProjectConstructDetail, delProjectConstructDetail, addProjectConstructDetail, updateProjectConstructDetail } from "@/api/project/projectConstructDetail";
import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

import myProjectProcessInvest from '@/components/menhu/project/myProjectProcessInvest'
import myProjectProcessConstruct from '@/components/menhu/project/myProjectProcessConstruct'
import myProjectProcessInvest2 from '@/components/menhu/project/myProjectProcessInvest2'
import myProjectProcessConstruct2 from '@/components/menhu/project/myProjectProcessConstruct2'

import myProjectProcessInvestPlan from '@/components/menhu/project/myProjectProcessInvestPlan'
import myProjectProcessInvestDetail from '@/components/menhu/project/myProjectProcessInvestDetail'

import myProjectProcessConstructPlan from '@/components/menhu/project/myProjectProcessConstructPlan'
import myProjectProcessConstructDetail from '@/components/menhu/project/myProjectProcessConstructDetail'
import myProjectProcessConstructDetail2 from '@/components/menhu/project/myProjectProcessConstructDetail2'

export default {
    dicts: ['app_year', 'app_year_month', 'app_fund_source'],
    data() {
        return {
            active: 0,
            rendertable: null,
            rendertable2: null,
            sum1: 0,
            sum2: 0,
            sum3: 0,
            sum4: 0,
            // 遮罩层
            loading: true,
            // 总条数
            total: 0,
            // 投资计划管理表格数据
            projectInvestPlanList: [],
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
                fundSource: null,
                fundAmount: null,
                clickCount: null
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {

            },


            // 遮罩层
            loading2: true,
            // 总条数
            total2: 0,
            // 建设进度管理表格数据
            projectConstructPlanList: [],
            // 弹出层标题
            title2: "",
            // 是否显示弹出层
            open2: false,
            // 查询参数
            queryParams2: {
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
            form2: {},
            // 表单校验
            rules2: {
            }
        };
    },
    components: {
        myProjectProcessInvest,
        myProjectProcessConstruct,
        myProjectProcessInvest2,
        myProjectProcessConstruct2,
        myProjectProcessInvestPlan,
        myProjectProcessInvestDetail,
        myProjectProcessConstructPlan,
        myProjectProcessConstructDetail,
        myProjectProcessConstructDetail2,
    },
    created() {
        //回显投资计划
        this.getList()

        //回显建设计划
        this.getList2()
    },
    methods: {
        //子组件调用 改变active
        changeActive(x) {
            this.active = x
        },

        /** 查询投资计划列表 */
        getList() {
            getInfo().then(res => {
                this.queryParams.creditCode = res.user.creditCode
                this.queryParams.projectId = this.$route.query.id

                return listProjectInvestPlan(this.queryParams)

            }).then(response => {
                this.projectInvestPlanList = response.rows;
                this.total = response.total;

                //计算每一年每个资金来源的实际投资
                for (let i = 0; i < this.projectInvestPlanList.length; i++) {
                    this.projectInvestPlanList[i].fundAmountSum = 0;
                }
                listProjectInvestDetail(this.queryParams).then(res => {
                    for (let i = 0; i < this.projectInvestPlanList.length; i++) {
                        for (let j = 0; j < res.rows.length; j++) {
                            if (res.rows[j].year == this.projectInvestPlanList[i].year && res.rows[j].fundSource == this.projectInvestPlanList[i].fundSource) {
                                this.projectInvestPlanList[i].fundAmountSum += res.rows[j].fundAmount;

                                //为了更新视图
                                this.rendertable = Math.random()
                            }

                        }
                    }

                    this.loading = false;

                    //计算三个值
                    for (let i = 0; i < this.projectInvestPlanList.length; i++) {
                        this.sum1 += this.projectInvestPlanList[i].fundAmount;
                    }
                    for (let i = 0; i < this.projectInvestPlanList.length; i++) {
                        this.sum2 += this.projectInvestPlanList[i].fundAmountSum;
                    }

                    var currentTime = new Date();
                    var year = currentTime.getFullYear()
                    for (let i = 0; i < this.projectInvestPlanList.length; i++) {
                        if (this.projectInvestPlanList[i].year == year)
                            this.sum3 += this.projectInvestPlanList[i].fundAmountSum;
                    }

                });

            })
        },

        /** 查询建设计划列表 */
        getList2() {
            getInfo().then(res => {
                this.queryParams2.creditCode = res.user.creditCode
                this.queryParams2.projectId = this.$route.query.id

                return listProjectConstructPlan(this.queryParams2)

            }).then(response => {
                this.projectConstructPlanList = response.rows;
                this.total2 = response.total;

                //计算每一年的完成进度
                for (let i = 0; i < this.projectConstructPlanList.length; i++) {
                    this.projectConstructPlanList[i].progressSum = 0;
                }
                listProjectConstructDetail(this.queryParams2).then(res => {

                    for (let i = 0; i < this.projectConstructPlanList.length; i++) {
                        let count = 0
                        for (let j = 0; j < res.rows.length; j++) {
                            if (res.rows[j].year == this.projectConstructPlanList[i].year) {
                                this.projectConstructPlanList[i].progressSum += res.rows[j].progress;
                                count++

                                //为了更新视图
                                this.rendertable2 = Math.random()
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
                                this.rendertable2 = Math.random()
                            }
                        }
                    }
                });
            })
        },


        /** 删除投资计划按钮操作 */
        handleDelete(row) {
            const IDs = row.id;
            this.$modal.confirm('是否确认删除投资计划管理编号为"' + IDs + '"的数据项？').then(function () {
                return delProjectInvestPlan(IDs);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },

        /** 删除按钮操作 */
        handleDelete2(row) {
            const IDs = row.id
            this.$modal.confirm('是否确认删除建设计划管理编号为"' + IDs + '"的数据项？').then(function () {
                return delProjectConstructPlan(IDs);
            }).then(() => {
                this.getList2();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },
    }
};
</script>
  

<style lang="scss" scoped>
.f1 {
    width: 100%;

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }
}

.f2 {
    width: 100%;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    margin-bottom: 3rem;

    .f21 {
        width: 10%;
        border: 1px solid #999;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 0;
        border-radius: 0.5rem;
        /* background-color: rgb(244, 155, 123); */
        // background-color: rgb(184, 54, 7);
        background-color: rgb(33, 66, 231);
        
        .top {
            /* color: rgb(0, 128, 255); */
            color: rgb(250, 233, 151);
            font-size: 1.3rem;
        }

        .bottom {
            font-size: 0.8rem;
            color: rgb(242, 242, 242);
        }
    }

    .f24 {
        width: 30%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 1rem 0;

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
        width: 30%;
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