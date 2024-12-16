<template>
    <div class="app-container">
        <div class="f1">
            <div class="t">{{ title }}</div>
            <div class="b">
                <button class="f11" @click="submitData">保存</button>
                <button class="f12" @click="changeActive(1)">返回</button>
            </div>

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
            <div class="title">投资计划管理</div>
        </div>

        <div class="f4">
            <div class="title">投资年份</div>
            <el-select v-model="year" placeholder="请选择年份" @change="changeYear">
                <el-option v-for="dict in dict.type.app_year" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
            </el-select>
        </div>

        <div class="f5">
            <el-table :data="tableData" border style="width: 100%;">
                <el-table-column label="资金来源" align="center" prop="fundSource" />
                <el-table-column prop="fundAmount" label="计划投资（万元）" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.fundAmount" placeholder="计划投资（万元）"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="remark" label="投资计划说明" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.remark" placeholder="投资计划说明"></el-input>
                    </template>
                </el-table-column>

            </el-table>

        </div>

        <div class="f6">
            <button class="f11" @click="submitData">保存</button>
            <button class="f12" @click="changeActive(1)">返回</button>
        </div>



    </div>
</template>
  
<script>

import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { listProjectBaseInfo, listProjectCompanyLabel } from '@/api/menhu/industrialProject.js'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import { listProjectInvestPlan, getProjectInvestPlan, delProjectInvestPlan, addProjectInvestPlan, updateProjectInvestPlan } from "@/api/project/projectInvestPlan";


export default {
    dicts: ['app_project_type', 'app_project_nature', 'app_year', 'app_year_month', 'app_fund_source'],
    data() {
        return {
            title: '',
            companyName: null,
            creditCode: null,
            projectBaseInfo: {},
            year: '',
            tableData: [
                {
                    value: 1,
                    fundSource: '财政部资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 2,
                    fundSource: '省财政厅资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 3,
                    fundSource: '市级财政局资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 4,
                    fundSource: '区县财政',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 5,
                    fundSource: '乡镇街道资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 6,
                    fundSource: '企业自筹资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 7,
                    fundSource: '企业资金来源',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 8,
                    fundSource: '银行贷款',
                    fundAmount: null,
                    remark: null,
                },

            ],
        };
    },
    created() {
        if (this.$route.query.rowid) {
            this.title = '修改投资计划'

            getProjectInvestPlan(this.$route.query.rowid).then(res => {

                this.year = res.data.year

                listProjectInvestPlan({ creditCode: this.creditCode, projectId: this.$route.query.id, year: this.year }).then(res => {
                    for (let i = 0; i < res.rows.length; i++) {
                        for (let j = 0; j < this.tableData.length; j++) {
                            if (this.tableData[j].value == res.rows[i].fundSource) {
                                this.tableData[j].fundAmount = res.rows[i].fundAmount
                                this.tableData[j].remark = res.rows[i].remark
                            }
                        }

                    }
                })

            })
        } else {
            this.title = '新增投资计划'
        }

        //回显基本信息
        getInfo().then(res => {
            this.companyName = res.user.companyName
            this.creditCode = res.user.creditCode


            return getProjectBaseInfo(this.$route.query.id)

        }).then(res => {
            this.projectBaseInfo = res.data
        })
    },
    methods: {
        changeActive(x) {
            delete this.$route.query.rowid

            this.$emit('changeActive', x)
        },

        changeYear() {
            //重置tableData
            this.tableData = [
                {
                    value: 1,
                    fundSource: '财政部资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 2,
                    fundSource: '省财政厅资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 3,
                    fundSource: '市级财政局资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 4,
                    fundSource: '区县财政',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 5,
                    fundSource: '乡镇街道资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 6,
                    fundSource: '企业自筹资金',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 7,
                    fundSource: '企业资金来源',
                    fundAmount: null,
                    remark: null,
                },
                {
                    value: 8,
                    fundSource: '银行贷款',
                    fundAmount: null,
                    remark: null,
                },

            ],
                listProjectInvestPlan({ creditCode: this.creditCode, projectId: this.$route.query.id, year: this.year }).then(res => {
                    if (res.rows.length == 0) {
                        for (let i = 0; i < this.tableData.length; i++) {
                            this.tableData[i].fundAmount = null
                            this.tableData[i].remark = null
                        }
                    }
                    else {
                        for (let i = 0; i < res.rows.length; i++) {
                            for (let j = 0; j < this.tableData.length; j++) {
                                if (this.tableData[j].value == res.rows[i].fundSource) {
                                    this.tableData[j].fundAmount = res.rows[i].fundAmount
                                    this.tableData[j].remark = res.rows[i].remark
                                }
                            }

                        }
                    }

                })
        },


        submitData() {
            if (this.year) {
                let succ = true
                for (let i = 0; i < this.tableData.length; i++) {
                    //是否填写
                    if (this.tableData[i].fundAmount) {
                        //验证是否已存在
                        listProjectInvestPlan({ creditCode: this.creditCode, projectId: this.$route.query.id, year: this.year, fundSource: this.tableData[i].value }).then(res => {
                            if (res.rows.length == 0) {
                                //新增
                                addProjectInvestPlan({ companyName: this.companyName, creditCode: this.creditCode, projectId: this.$route.query.id, projectCode: this.projectBaseInfo.projectCode, projectName: this.projectBaseInfo.projectName, year: this.year, fundSource: this.tableData[i].value, fundAmount: this.tableData[i].fundAmount, remark: this.tableData[i].remark }).then(res => {
                                    if (res.code != 200) succ = false
                                })
                            }
                            else {
                                //修改
                                updateProjectInvestPlan({ id: res.rows[0].id, fundAmount: this.tableData[i].fundAmount, remark: this.tableData[i].remark }).then(res => {
                                    if (res.code != 200) succ = false
                                })
                            }
                        })
                    }

                }
                if (succ) alert('保存成功!')
                else alert('保存失败!')

            } else {
                alert('未选择年份!')
            }

        }

    }
};
</script>
  

<style lang="scss" scoped>
.f1 {
    display: flex;
    justify-content: space-between;

    .t {
        width: 50%;
        font-size: 1.5rem;
        margin-bottom: 2rem;
    }

    .b {
        width: 25%;

        button {
            background-color: white;
            color: rgb(20, 146, 255);
            border: 1px solid rgb(20, 146, 255);
            width: 40%;
            margin: 0 1rem;
            height: 3.5rem;
            font-size: 1.5rem;
            border-radius: 1rem;
        }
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
    display: flex;
    justify-content: start;
    align-items: center;

    .title {
        margin: 2rem 2rem;
        font-size: 1.5rem;
    }


}

.f5 {
    width: 100%;


}

.f6 {
    width: 20%;
    margin: 5rem auto 0;
    display: flex;
    justify-content: space-between;

    button {
        background-color: white;
        color: rgb(20, 146, 255);
        border: 1px solid rgb(20, 146, 255);
        width: 40%;
        margin: 0 1rem;
        height: 3.5rem;
        font-size: 1.5rem;
        border-radius: 1rem;
    }
}
</style>