<template>
    <div class="app-container">
        <div class="f1">
             <button class="f12" @click="changeActive(12)">+ 添加投资进度</button>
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


        <div class="f5">
            <div class="title">投资过程管理</div>
        </div>

        <div class="f6">
            <div class="f24">
                根据企业实际投资进度进行填报，包含投资使用资金金额、资金用途、资金使用凭证（可以上传附件）。
            </div>
            <!-- <div class="f25" @click="changeActive(12)">添加投资进度</div> -->
        </div>

        <el-table :data="projectInvestDetailList" :key="rendertable2">
            <el-table-column label="投入时间（年月）" align="center" prop="month">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_year_month" :value="scope.row.month" />
                </template>
            </el-table-column>
            <el-table-column label="资金来源" align="center" prop="fundSource">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.app_fund_source" :value="scope.row.fundSource" />
                </template>
            </el-table-column>
            <el-table-column label="投入内容（资金用途）" align="center" prop="fundUse" />
            <el-table-column label="投入金额（万元）" align="center" prop="fundAmount" />
            <el-table-column label="发票号码" align="center" prop="invoice" />
            <!-- <el-table-column label="上传资料" align="center" prop="file" /> -->
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit"
                        @click="changeActive(12, scope.row)">编辑</el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete"
                        @click="handleDelete2(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>

        <pagination v-show="total2 > 0" :total="total2" :page.sync="queryParams2.pageNum"
            :limit.sync="queryParams2.pageSize" @pagination="getList2" />


    </div>
</template>
  
<script>
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { listProjectBaseInfo, listProjectCompanyLabel } from '@/api/menhu/industrialProject.js'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import { listProjectInvestDetail, getProjectInvestDetail, delProjectInvestDetail, addProjectInvestDetail, updateProjectInvestDetail } from "@/api/project/projectInvestDetail";
import { listProjectInvestPlan, getProjectInvestPlan, delProjectInvestPlan, addProjectInvestPlan, updateProjectInvestPlan } from "@/api/project/projectInvestPlan";



import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

export default {
    dicts: ['app_project_type', 'app_project_nature', 'app_year', 'app_year_month', 'app_fund_source'],
    data() {
        return {
            creditCode: null,
            projectBaseInfo: {},

            rendertable2: null,


            // 遮罩层
            loading2: true,
            // 总条数
            total2: 0,
            // 建设进度管理表格数据
            projectInvestDetailList: [],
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
                month: null,
                fundSource: null,
                fundAmount: null,
                fundUse: null,
                invoice: null,
                clickCount: null
            },
            // 表单参数
            form2: {},
            // 表单校验
            rules2: {
            }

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


        //回显投资过程
        this.getList2()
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


        /** 查询投资过程表 */
        getList2() {
            getInfo().then(res => {
                this.queryParams2.creditCode = res.user.creditCode
                this.queryParams2.projectId = this.$route.query.id

                return listProjectInvestDetail(this.queryParams2)

            }).then(response => {
                this.projectInvestDetailList = response.rows;
                this.total2 = response.total;


                //回显附件
                listProjectAttachFile({ creditCode: this.queryParams2.creditCode, projectId: this.$route.query.id }).then(res => {
                    for (let i = 0; i < this.projectInvestDetailList.length; i++) {
                        this.projectInvestDetailList[i].file = ''
                        for (let j = 0; j < res.rows.length; j++) {
                            if (res.rows[j].createTime.slice(0, 4) == this.projectInvestDetailList[i].year && (res.rows[j].fileType == 5 || res.rows[j].fileType == 6)) {
                                this.projectInvestDetailList[i].file += res.rows[j].fileName;
                                this.projectInvestDetailList[i].file += '\n';
                                //为了更新视图
                                this.rendertable2 = Math.random()
                            }
                        }
                    }
                });
            })
        },

        /** 删除投资过程按钮操作 */
        handleDelete2(row) {
            const IDs = row.id || this.ids;
            this.$modal.confirm('是否确认删除投资过程管理编号为"' + IDs + '"的数据项？').then(function () {
                return delProjectInvestDetail(IDs);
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


.f5 {
    width: 100%;

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }
}

.f6 {
    width: 100%;
    display: flex;
    justify-content: right;
    align-items: center;
    margin-bottom: 3rem;


    .f24 {
        width: 90%;
        font-size: 1.3rem;
        padding-left: 3rem;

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