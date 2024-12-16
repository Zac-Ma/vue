<template>
    <div class="app-container">
        <div class="f1">
            <div class="t">{{ title }}</div>
            <div class="b">
                <button class="f11" @click="submitData">保存</button>
                <button class="f12" @click="changeActive(2)">返回</button>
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
            <div class="title">投资过程管理</div>
        </div>

        <div class="f4">
            <div class="title">投资年月</div>
            <el-select v-model="month" placeholder="请选择年月" @change="changeMonth">
                <el-option v-for="dict in dict.type.app_year_month" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
            </el-select>
        </div>

        <div class="f5">
            <el-table :data="tableData" border style="width: 100%;">
                <el-table-column label="资金来源" align="center" prop="fundSource" />
                <el-table-column prop="fundAmount" label="实际投资（万元）" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.fundAmount" placeholder="实际投资（万元）"></el-input>
                    </template>
                </el-table-column>
                <el-table-column prop="fundUse" label="投资进展说明" align="center">
                    <template slot-scope="scope">
                        <el-input v-model="scope.row.fundUse" placeholder="投资进展说明"></el-input>
                    </template>
                </el-table-column>
                <el-table-column label="投资凭证" align="center" prop="file" />
                <el-table-column label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button size="mini" type="text" icon="el-icon-edit"
                            @click="openDialog(scope.row)">上传凭证</el-button>
                        <el-button size="mini" type="text" icon="el-icon-delete"
                            @click="openDialog2(scope.row)">删除凭证</el-button>
                    </template>
                </el-table-column>
            </el-table>

        </div>

        <!-- 上传凭证对话框 -->
        <el-dialog title="上传凭证" :visible.sync="open" width="30%" append-to-body>
            <el-form ref="form" :model="form" label-width="120px">
                <el-form-item label="资料类型" prop="fileType">
                    <el-select v-model="form.fileType" placeholder="请选择资料类型">
                        <el-option v-for="dict in dict.type.app_project_file_type" :key="dict.value" :label="dict.label"
                            :value="parseInt(dict.value)"></el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="添加附件" prop="file">
                    <file-upload v-model="form.file" :fileType="['jpg', 'png', 'pdf']" :fileSize="10" :limit="1" />
                </el-form-item>

            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="uploadfile">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>
        <!-- 删除凭证对话框 -->
        <el-dialog title="删除凭证" :visible.sync="open2" width="30%" append-to-body>
            <div v-for="item in tableData2" class="del">
                <div class="fname">{{ item.fileName }}</div>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="delFile(item.id)">删除</el-button>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="deletefile">返 回</el-button>
                <!-- <el-button @click="cancel2">取 消</el-button> -->
            </div>
        </el-dialog>

        <div class="f6">
            <button class="f11" @click="submitData">保存</button>
            <button class="f12" @click="changeActive(2)">返回</button>
        </div>



    </div>
</template>
  
<script>
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { listProjectBaseInfo, listProjectCompanyLabel } from '@/api/menhu/industrialProject.js'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import { listProjectInvestDetail, getProjectInvestDetail, delProjectInvestDetail, addProjectInvestDetail, updateProjectInvestDetail } from "@/api/project/projectInvestDetail";

import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

export default {
    dicts: ['app_project_type', 'app_project_nature', 'app_year', 'app_year_month', 'app_fund_source', 'app_project_file_type'],
    data() {
        return {
            title: '',
            companyName: null,
            creditCode: null,
            projectBaseInfo: {},
            month: '',
            open: false,
            open2: false,
            openid: null, //判断打开了第几个上传文件按钮
            projectFileInfo: {},
            form: {
                fileType: null
            },
            tableData2: [],
            tableData: [
                {
                    value: 1,
                    fundSource: '财政部资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 2,
                    fundSource: '省财政厅资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 3,
                    fundSource: '市级财政局资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 4,
                    fundSource: '区县财政',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 5,
                    fundSource: '乡镇街道资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 6,
                    fundSource: '企业自筹资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 7,
                    fundSource: '企业资金来源',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 8,
                    fundSource: '银行贷款',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },

            ],
        };
    },

    created() {
        if (this.$route.query.rowid) {
            this.title = '修改投资过程'
            getProjectInvestDetail(this.$route.query.rowid).then(res => {

                this.month = res.data.month

                listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month }).then(res => {
                    for (let i = 0; i < res.rows.length; i++) {
                        for (let j = 0; j < this.tableData.length; j++) {
                            if (this.tableData[j].value == res.rows[i].fundSource) {
                                this.tableData[j].fundAmount = res.rows[i].fundAmount
                                this.tableData[j].fundUse = res.rows[i].fundUse
                                this.tableData[j].businessId = res.rows[i].id
                            }
                        }

                    }
                    //回显文件
                    for (let i = 0; i < this.tableData.length; i++) {
                        this.tableData[i].file = ''
                    }
                    for (let i = 0; i < res.rows.length; i++) {
                        listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 2, businessId: res.rows[i].id }).then(res => {
                            for (let j = 0; j < res.rows.length; j++) {
                                for (let k = 0; k < this.tableData.length; k++) {
                                    if (res.rows[j].businessId == this.tableData[k].businessId) {
                                        this.tableData[k].file += res.rows[j].fileName;
                                        this.tableData[k].file += '\n';
                                    }
                                }
                            }
                        })
                    }

                })

            })
        } else {
            this.title = '新增投资过程'
        }

        //回显基本信息
        getInfo().then(res => {
            this.companyName = res.user.companyName
            this.creditCode = res.user.creditCode

            this.projectFileInfo = { creditCode: res.user.creditCode, companyName: res.user.companyName, projectCode: this.$route.query.projectCode, projectId: this.$route.query.id }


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

        changeMonth() {
            //重置tableData
            this.tableData = [
                {
                    value: 1,
                    fundSource: '财政部资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 2,
                    fundSource: '省财政厅资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 3,
                    fundSource: '市级财政局资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 4,
                    fundSource: '区县财政',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 5,
                    fundSource: '乡镇街道资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 6,
                    fundSource: '企业自筹资金',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 7,
                    fundSource: '企业资金来源',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },
                {
                    value: 8,
                    fundSource: '银行贷款',
                    fundAmount: null,
                    fundUse: null,
                    file: '',
                    businessId: null,
                },

            ],
                listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month }).then(res => {
                    if (res.rows.length == 0) {
                        for (let i = 0; i < this.tableData.length; i++) {
                            this.tableData[i].fundAmount = null
                            this.tableData[i].fundUse = null
                            this.tableData[i].file = null
                        }
                    }
                    else {
                        for (let i = 0; i < res.rows.length; i++) {
                            for (let j = 0; j < this.tableData.length; j++) {
                                if (this.tableData[j].value == res.rows[i].fundSource) {
                                    this.tableData[j].fundAmount = res.rows[i].fundAmount
                                    this.tableData[j].fundUse = res.rows[i].fundUse
                                    this.tableData[j].businessId = res.rows[i].id
                                }
                            }

                        }
                        //回显文件
                        for (let i = 0; i < this.tableData.length; i++) {
                            this.tableData[i].file = ''
                        }
                        for (let i = 0; i < res.rows.length; i++) {
                            listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 2, businessId: res.rows[i].id }).then(res => {
                                for (let j = 0; j < res.rows.length; j++) {
                                    for (let k = 0; k < this.tableData.length; k++) {
                                        if (res.rows[j].businessId == this.tableData[k].businessId) {
                                            this.tableData[k].file += res.rows[j].fileName;
                                            this.tableData[k].file += '\n';
                                        }
                                    }
                                }
                            })
                        }
                    }

                })
        },


        submitData() {
            if (this.month) {
                let succ = true
                for (let i = 0; i < this.tableData.length; i++) {
                    //是否填写
                    if (this.tableData[i].fundAmount) {
                        //验证是否已存在
                        listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month, fundSource: this.tableData[i].value }).then(res => {
                            if (res.rows.length == 0) {
                                //新增
                                addProjectInvestDetail({ companyName: this.companyName, creditCode: this.creditCode, projectId: this.$route.query.id, projectCode: this.projectBaseInfo.projectCode, projectName: this.projectBaseInfo.projectName, year: this.month.slice(0, 4), month: this.month, fundSource: this.tableData[i].value, fundAmount: this.tableData[i].fundAmount, fundUse: this.tableData[i].fundUse }).then(res => {
                                    if (res.code != 200) succ = false
                                })
                            }
                            else {
                                //修改
                                updateProjectInvestDetail({ id: res.rows[0].id, fundAmount: this.tableData[i].fundAmount, fundUse: this.tableData[i].fundUse }).then(res => {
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
        },

        openDialog(row) {
            if (this.month) {
                this.open = true
                this.openid = row.value
            } else {
                alert('未选择年月!')
            }

        },

        openDialog2(row) {
            if (this.month) {
                this.open2 = true
                this.openid = row.value
                //重置tableData
                this.tableData2 = []

                listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month, fundSource: this.openid }).then(res => {
                    if (res.rows.length != 0) {
                        listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 2, businessId: res.rows[0].id }).then(res => {
                            this.tableData2 = res.rows
                        })
                    }

                })


            } else {
                alert('未选择年月!')
            }

        },

        delFile(id) {
            delProjectAttachFile(id).then(res => {
                listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month, fundSource: this.openid }).then(res => {
                    if (res.rows.length != 0) {
                        listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 2, businessId: res.rows[0].id }).then(res => {
                            this.tableData2 = res.rows
                        })
                    }

                })
            })
        },

        cancel() {
            this.open = false
            this.form = {}
        },

        cancel2() {
            this.open2 = false
        },

        uploadfile() {
            if (this.month) {
                listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month, fundSource: this.openid }).then(res => {
                    //不存在该文件对应的过程管理字段则先新增
                    if (res.rows.length == 0) {
                        addProjectInvestDetail({ companyName: this.companyName, creditCode: this.creditCode, projectId: this.$route.query.id, projectCode: this.projectBaseInfo.projectCode, projectName: this.projectBaseInfo.projectName, year: this.month.slice(0, 4), month: this.month, fundSource: this.openid, fundAmount: this.tableData[this.openid - 1].fundAmount, fundUse: this.tableData[this.openid - 1].fundUse }).then(res => {
                            //新增后再次查询
                            listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month, fundSource: this.openid }).then(res => {
                                //更新新增的那条businessId
                                for (let i = 0; i < res.rows.length; i++) {
                                    for (let j = 0; j < this.tableData.length; j++) {
                                        if (this.tableData[j].value == res.rows[i].fundSource) {
                                            this.tableData[j].businessId = res.rows[i].id
                                        }
                                    }

                                }

                                let params = {
                                    companyName: this.companyName,
                                    creditCode: this.creditCode,
                                    projectId: this.$route.query.id,
                                    projectCode: this.projectBaseInfo.projectCode,
                                    projectName: this.projectBaseInfo.projectName,
                                    fileName: this.form.file.split('/')[this.form.file.split('/').length - 1],
                                    filePath: this.form.file,
                                    fileType: this.form.fileType,
                                    businessType: 2,
                                    businessId: res.rows[0].id,
                                }
                                addProjectAttachFile(params).then(response => {
                                    this.$modal.msgSuccess("上传成功");
                                    this.open = false;
                                    listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month }).then(res => {
                                        //回显文件           
                                        this.tableData[this.openid - 1].file = ''
                                        for (let i = 0; i < res.rows.length; i++) {
                                            listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 2, businessId: res.rows[i].id }).then(res => {
                                                for (let j = 0; j < res.rows.length; j++) {
                                                    if (res.rows[j].businessId == this.tableData[this.openid - 1].businessId) {
                                                        this.tableData[this.openid - 1].file += res.rows[j].fileName;
                                                        this.tableData[this.openid - 1].file += '\n';
                                                    }

                                                }
                                            })
                                        }

                                    })
                                });
                            })
                        })
                    } else {
                        let params = {
                            companyName: this.companyName,
                            creditCode: this.creditCode,
                            projectId: this.$route.query.id,
                            projectCode: this.projectBaseInfo.projectCode,
                            projectName: this.projectBaseInfo.projectName,
                            fileName: this.form.file.split('/')[this.form.file.split('/').length - 1],
                            filePath: this.form.file,
                            fileType: this.form.fileType,
                            businessType: 2,
                            businessId: res.rows[0].id,
                        }
                        addProjectAttachFile(params).then(response => {
                            this.$modal.msgSuccess("上传成功");
                            this.open = false;
                            listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month }).then(res => {
                                //回显文件
                                this.tableData[this.openid - 1].file = ''
                                for (let i = 0; i < res.rows.length; i++) {
                                    listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 2, businessId: res.rows[i].id }).then(res => {
                                        for (let j = 0; j < res.rows.length; j++) {
                                            if (res.rows[j].businessId == this.tableData[this.openid - 1].businessId) {
                                                this.tableData[this.openid - 1].file += res.rows[j].fileName;
                                                this.tableData[this.openid - 1].file += '\n';
                                            }

                                        }
                                    })
                                }

                            })
                        });
                    }
                })
            } else {
                alert('未选择年月!')
            }

        },

        deletefile() {
            this.open2 = false

            listProjectInvestDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.month }).then(res => {
                //回显文件
                this.tableData[this.openid - 1].file = ''
                for (let i = 0; i < res.rows.length; i++) {
                    listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 2, businessId: res.rows[i].id }).then(res => {
                        for (let j = 0; j < res.rows.length; j++) {
                            if (res.rows[j].businessId == this.tableData[this.openid - 1].businessId) {
                                this.tableData[this.openid - 1].file += res.rows[j].fileName;
                                this.tableData[this.openid - 1].file += '\n';
                            }

                        }
                    })
                }

            })
        },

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

.del {
    width: 80%;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
}
</style>