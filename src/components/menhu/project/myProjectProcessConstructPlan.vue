<template>
    <div class="app-container">
        <div class="f1">
            <div class="t">{{ title }}</div>
            <div class="b">
                <button class="f11" @click="submitData">保存</button>
                <button class="f12" @click="changeActive(3)">返回</button>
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
            <div class="title">建设计划管理</div>
        </div>

        <div class="f4">
            <div class="title">建设年份</div>
            <el-select v-model="year" placeholder="请选择年份" @change="changeYear">
                <el-option v-for="dict in dict.type.app_year" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
            </el-select>
            <button class="b" @click="add">添加一行里程碑计划</button>
        </div>

        <div class="f5">
            <el-table :data="tableData" border style="width: 100%;">
                <el-table-column prop="milestoneDate" label="里程碑时间" align="center">
                    <template slot-scope="scope">
                        <el-date-picker clearable v-model="scope.row.milestoneDate" type="date" value-format="yyyy-MM-dd"
                            placeholder="请选择里程碑日期">
                        </el-date-picker>
                    </template>
                </el-table-column>
                <el-table-column prop="milestoneObject" label="里程碑目标" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.milestoneObject" placeholder="里程碑目标"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="milestoneContent" label="里程碑内容" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.milestoneContent" placeholder="里程碑内容"></el-input>
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button size="mini" type="text" icon="el-icon-delete" @click="del(scope.row)">删除</el-button>
                    </template>
                </el-table-column>

            </el-table>

        </div>

        <div class="f6">
            <button class="f11" @click="submitData">保存</button>
            <button class="f12" @click="changeActive(3)">返回</button>
        </div>



    </div>
</template>
  
<script>

import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { listProjectBaseInfo, listProjectCompanyLabel } from '@/api/menhu/industrialProject.js'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import { listProjectConstructPlan, getProjectConstructPlan, delProjectConstructPlan, addProjectConstructPlan, updateProjectConstructPlan } from "@/api/project/projectConstructPlan";

export default {
    dicts: ['app_project_type', 'app_project_nature', 'app_year', 'app_year_month', 'app_fund_source'],
    data() {
        return {
            title: '',
            companyName: null,
            creditCode: null,
            projectBaseInfo: {},
            year: '',
            tableData: [],
        };
    },
    created() {
        if (this.$route.query.rowid) {
            this.title = '修改建设计划'

            getProjectConstructPlan(this.$route.query.rowid).then(res => {

                this.year = res.data.year

                listProjectConstructPlan({ creditCode: this.creditCode, projectId: this.$route.query.id, year: this.year }).then(res => {
                    this.tableData = res.rows
                })

            })
        } else {
            this.title = '新增建设计划'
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
            listProjectConstructPlan({ creditCode: this.creditCode, projectId: this.$route.query.id, year: this.year }).then(res => {
                this.tableData = res.rows
            })
        },

        add() {
            if (this.year) {
                this.submitData('noalert') //新增前先保存
                addProjectConstructPlan({ companyName: this.companyName, creditCode: this.creditCode, projectId: this.$route.query.id, projectCode: this.projectBaseInfo.projectCode, projectName: this.projectBaseInfo.projectName, year: this.year }).then(res => {
                    listProjectConstructPlan({ creditCode: this.creditCode, projectId: this.$route.query.id, year: this.year }).then(res => {
                        this.tableData = res.rows
                    })
                })
            } else {
                alert('未选择年份!')
            }

        },

        del(row) {
            this.submitData('noalert') //删除前先保存
            delProjectConstructPlan(row.id).then(res => {
                listProjectConstructPlan({ creditCode: this.creditCode, projectId: this.$route.query.id, year: this.year }).then(res => {
                    this.tableData = res.rows
                })
            })
        },


        submitData(isalert) {
            if (this.year) {
                let succ = true
                for (let i = 0; i < this.tableData.length; i++) {
                    updateProjectConstructPlan({ id: this.tableData[i].id, milestoneDate: this.tableData[i].milestoneDate, milestoneObject: this.tableData[i].milestoneObject, milestoneContent: this.tableData[i].milestoneContent }).then(res => {
                        if (res.code != 200) succ = false
                    })
                }
                if (isalert != 'noalert') {
                    if (succ) alert('保存成功!')
                    else alert('保存失败!')
                }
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
            border-radius: 0.5rem;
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

    .b {
        width: 15%;

        background-color: white;
        color: rgb(20, 146, 255);
        border: 1px solid rgb(20, 146, 255);
        margin-left: 58%;
        height: 3.5rem;
        font-size: 1.5rem;
        border-radius: 0.5rem;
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
        border-radius: 0.5rem;
    }
}
</style>