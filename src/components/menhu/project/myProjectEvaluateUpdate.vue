<template>
    <div class="app-container">

        <div class="f1">
            <div class="t">{{ title }}</div>
            <div class="b">
                <button class="f11" @click="submitData">保存</button>
                <button class="f12" @click="changeActive(0)">返回</button>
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
            <div class="title">请选择</div>
            <el-select v-model="evaluationBatch" placeholder="请选择" @change="changeEvaluationBatch">
                <el-option v-for="item in options" :key="item.value" :label="item.evaluationBatch" :value="item.value">
                </el-option>
            </el-select>
        </div>

        <div class="f4">
            <div class="title">整体成效描述</div>

            <div class="f41">
                <div class="t">整体成效描述</div>
                <el-input v-model="evaluationDescription" placeholder="整体成效描述" type="textarea" :rows="5"
                    style="width: 90%;"></el-input>
            </div>

            <div class="f42">
                <div class="t">项目成效指标</div>
                <button class="b" @click="add">添加一行指标</button>
            </div>

            <div class="f43">
                <el-table :data="tableData" border style="width: 100%;" :key="rendertable">
                    <!-- <el-table-column prop="id" label="序号" align="center">
                    </el-table-column> -->
                    <el-table-column prop="indicatorType" label="指标分类" align="center">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.indicatorType" placeholder="指标分类"
                                :disabled="scope.row.isAdd ? false : true"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column prop="indicatorName" label="指标名称" align="center">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.indicatorName" placeholder="指标名称"
                                :disabled="scope.row.isAdd ? false : true"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column prop=" indicatorValue" label="当期完成值" align="center">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.indicatorValue" placeholder="当期完成值"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column prop="increase" label="同比波动" align="center">
                        <template slot-scope="scope">
                            <el-input v-model="scope.row.increase" placeholder="同比波动"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label="附件上传" align="center" prop="file" />
                    <el-table-column label="操作" align="center">
                        <template slot-scope="scope">
                            <el-button size="mini" type="text" icon="el-icon-edit"
                                @click="openDialog(scope.row, scope.$index)">上传附件</el-button>
                            <el-button size="mini" type="text" icon="el-icon-delete"
                                @click="openDialog2(scope.row, scope.$index)">删除附件</el-button>
                            <el-button size="mini" type="text" icon="el-icon-delete" @click="del(scope.row, scope.$index)"
                                :disabled="scope.row.isAdd ? false : true">删除</el-button>
                        </template>
                    </el-table-column>

                </el-table>

            </div>


        </div>


        <!-- 上传附件对话框 -->
        <el-dialog title="上传附件" :visible.sync="open" width="30%" append-to-body>
            <el-form ref="form" :model="form" label-width="120px">

                <el-form-item label="添加附件" prop="file">
                    <file-upload v-model="form.file" :fileType="['jpg', 'png', 'pdf']" :fileSize="10" :limit="1" />
                </el-form-item>

            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="uploadfile">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>
        <!-- 删除附件对话框 -->
        <el-dialog title="删除附件" :visible.sync="open2" width="30%" append-to-body>
            <div v-for="item in tableData2" class="del">
                <div class="fname">{{ item.fileName }}</div>
                <el-button size="mini" type="text" icon="el-icon-delete" @click="delFile(item.id)">删除</el-button>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="deletefile">返 回</el-button>
            </div>
        </el-dialog>

        <div class="f5">
            <button class="f11" @click="submitData">保存</button>
            <button class="f12" @click="changeActive(0)">返回</button>
        </div>

    </div>
</template>
  
<script>
import { getInfo } from '@/api/login'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";

import { listProjectEvaluationTemplate } from "@/api/project/projectEvaluationTemplate";

import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

import { listProjectEvaluationDetails, getProjectEvaluationDetails, delProjectEvaluationDetails, addProjectEvaluationDetails, updateProjectEvaluationDetails } from "@/api/project/projectEvaluationDetails";

export default {
    dicts: ['app_project_type', 'app_project_nature'],
    data() {
        return {
            title: '编辑评估',
            companyName: null,
            creditCode: null,
            projectBaseInfo: {},

            evaluationBatch: null,
            options: [
                {
                    value: 0,
                    evaluationBatch: '申报初评',

                },
                {
                    value: 1,
                    evaluationBatch: '第一次评估',
                },
                {
                    value: 2,
                    evaluationBatch: '第二次评估',
                },
                {
                    value: 3,
                    evaluationBatch: '第三次评估',
                },
            ],
            evaluationDescription: null,
            tableData: [],
            rendertable: 0,

            tableData2: [],

            open: false,
            open2: false,
            row: null,//暂存打开弹框行的数据
            index: null,
            form: {},
        };
    },
    created() {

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
    mounted() {
        listProjectEvaluationTemplate({
            pageNum: 1,
            pageSize: 1000,
            projectTypeId: this.projectBaseInfo.projectId
        }).then(res => {
            this.tableData = res.rows;

        })

    },
    methods: {
        changeActive(x) {
            this.$emit('changeActive', x)
        },

        changeEvaluationBatch(value) {
            //先加载指标模板
            listProjectEvaluationTemplate({
                pageNum: 1,
                pageSize: 1000,
                projectTypeId: this.projectBaseInfo.projectId
            }).then(res => {
                this.tableData = res.rows;


                listProjectEvaluationDetails({ creditCode: this.creditCode, projectId: this.$route.query.id, evaluationBatch: this.evaluationBatch }).then(res => {
                    if (res.rows.length != 0) {
                        //加载模板有的指标数据
                        for (let i = 0; i < res.rows.length; i++) {
                            for (let j = 0; j < this.tableData.length; j++) {
                                if (this.tableData[j].indicatorName == res.rows[i].indicatorName) {
                                    this.$set(this.tableData[j], "indicatorValue", res.rows[i].indicatorValue);
                                    this.$set(this.tableData[j], "increase", res.rows[i].increase);

                                    this.$set(this.tableData[j], "businessId", res.rows[i].id);
                                }
                            }

                        }
                        //加载模板没的指标数据
                        for (let i = 0; i < res.rows.length; i++) {
                            let flag = true //是否为自定义指标
                            for (let j = 0; j < this.tableData.length; j++) {
                                if (this.tableData[j].indicatorName == res.rows[i].indicatorName) {
                                    flag = false
                                }
                            }
                            if (flag == true) {
                                this.$set(res.rows[i], "isAdd", true);
                                this.tableData.push(res.rows[i])
                            }

                        }

                        //回显文件
                        for (let i = 0; i < this.tableData.length; i++) {
                            this.tableData[i].file = ''
                        }
                        for (let i = 0; i < res.rows.length; i++) {
                            listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 7, businessId: res.rows[i].id }).then(res => {

                                for (let j = 0; j < res.rows.length; j++) {
                                    for (let k = 0; k < this.tableData.length; k++) {
                                        if (res.rows[j].businessId == this.tableData[k].businessId) {
                                            this.tableData[k].file += res.rows[j].fileName;
                                            this.tableData[k].file += '\n';
                                        }
                                    }
                                }
                                this.rendertable = Math.random()

                            })
                        }


                    }

                })

            })



        },

        submitData() {
            if (this.evaluationBatch != null) {
                let succ = true
                for (let i = 0; i < this.tableData.length; i++) {
                    //是否填写
                    if (this.tableData[i].indicatorValue || this.tableData[i].increase) {
                        //验证是否已存在
                        listProjectEvaluationDetails({ creditCode: this.creditCode, projectId: this.$route.query.id, evaluationBatch: this.evaluationBatch, indicatorName: this.tableData[i].indicatorName }).then(res => {
                            if (res.rows.length == 0) {
                                //新增
                                addProjectEvaluationDetails({ companyName: this.companyName, creditCode: this.creditCode, projectId: this.$route.query.id, projectTypeId: this.projectBaseInfo.projectId, projectName: this.projectBaseInfo.projectName, evaluationBatch: this.evaluationBatch, evaluationDescription: this.evaluationDescription, indicatorType: this.tableData[i].indicatorType, indicatorName: this.tableData[i].indicatorName, indicatorValue: this.tableData[i].indicatorValue, increase: this.tableData[i].increase }).then(res => {
                                    if (res.code != 200) succ = false
                                })
                            }
                            else {
                                //修改
                                updateProjectEvaluationDetails({ id: res.rows[0].id, indicatorType: this.tableData[i].indicatorType, indicatorName: this.tableData[i].indicatorName, indicatorValue: this.tableData[i].indicatorValue, increase: this.tableData[i].increase }).then(res => {
                                    if (res.code != 200) succ = false
                                })
                            }
                        })


                    }

                }
                if (succ) alert('保存成功!')
                else alert('保存失败!')
            } else {
                alert('未选择评估批次!')
            }

        },

        add() {
            this.tableData.push({
                indicatorName: "",
                indicatorType: "",
                indicatorValue: "",
                increase: "",
                isAdd: true, //新增的
            })


        },
        del(row, index) {
            this.tableData.splice(index, 1)

            if (row.id)
                delProjectEvaluationDetails(row.id)
        },

        openDialog(row, index) {
            if (this.evaluationBatch != null) {
                this.open = true
                this.row = row
                this.index = index
            } else {
                alert('未选择评估批次!')
            }
        },

        openDialog2(row, index) {
            if (this.evaluationBatch != null) {
                this.open2 = true
                this.row = row
                this.index = index
                //重置tableData
                this.tableData2 = []

                listProjectEvaluationDetails({ creditCode: this.creditCode, projectId: this.$route.query.id, evaluationBatch: this.evaluationBatch, indicatorName: this.row.indicatorName }).then(res => {
                    if (res.rows.length != 0) {
                        listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 7, businessId: res.rows[0].id }).then(res => {
                            this.tableData2 = res.rows
                        })
                    }

                })


            } else {
                alert('未选择评估批次!')
            }

        },

        cancel() {
            this.open = false
            this.form = {}
        },

        cancel2() {
            this.open2 = false
        },

        uploadfile() {
            if (this.evaluationBatch != null) {
                listProjectEvaluationDetails({ creditCode: this.creditCode, projectId: this.$route.query.id, evaluationBatch: this.evaluationBatch, indicatorName: this.row.indicatorName }).then(res => {
                    //不存在该文件对应的评估详情字段则先新增
                    if (res.rows.length == 0) {
                        addProjectEvaluationDetails({ companyName: this.companyName, creditCode: this.creditCode, projectId: this.$route.query.id, projectTypeId: this.projectBaseInfo.projectId, projectName: this.projectBaseInfo.projectName, evaluationBatch: this.evaluationBatch, evaluationDescription: this.evaluationDescription, indicatorType: this.row.indicatorType, indicatorName: this.row.indicatorName, indicatorValue: this.row.indicatorValue, increase: this.row.increase }).then(res => {
                            //新增后再次查询
                            listProjectEvaluationDetails({ creditCode: this.creditCode, projectId: this.$route.query.id, evaluationBatch: this.evaluationBatch, indicatorName: this.row.indicatorName }).then(res => {
                                //更新新增的那条businessId
                                for (let i = 0; i < res.rows.length; i++) {
                                    for (let j = 0; j < this.tableData.length; j++) {
                                        if (this.tableData[j].indicatorName == res.rows[i].indicatorName) {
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
                                    fileType: 16,
                                    businessType: 7,
                                    businessId: res.rows[0].id,
                                }
                                addProjectAttachFile(params).then(response => {
                                    this.$modal.msgSuccess("上传成功");
                                    this.open = false;

                                    //回显文件      

                                    this.tableData[this.index].file = ''
                                    for (let i = 0; i < res.rows.length; i++) {
                                        listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 7, businessId: res.rows[i].id }).then(res => {
                                            for (let j = 0; j < res.rows.length; j++) {
                                                if (res.rows[j].businessId == this.tableData[this.index].businessId) {
                                                    this.tableData[this.index].file += res.rows[j].fileName;
                                                    this.tableData[this.index].file += '\n';
                                                }

                                            }

                                            this.rendertable = Math.random()
                                        })
                                    }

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
                            fileType: 16,
                            businessType: 7,
                            businessId: res.rows[0].id,
                        }
                        addProjectAttachFile(params).then(response => {
                            this.$modal.msgSuccess("上传成功");
                            this.open = false;

                            //回显文件      
                            this.tableData[this.index].file = ''
                            listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 7 }).then(res => {
                                for (let j = 0; j < res.rows.length; j++) {
                                    if (res.rows[j].businessId == this.tableData[this.index].businessId) {
                                        this.tableData[this.index].file += res.rows[j].fileName;
                                        this.tableData[this.index].file += '\n';
                                    }

                                }

                                this.rendertable = Math.random()
                            })

                        });
                    }
                })

            } else {
                alert('未选择评估批次!')
            }
        },

        delFile(id) {
            delProjectAttachFile(id).then(res => {
                listProjectEvaluationDetails({ creditCode: this.creditCode, projectId: this.$route.query.id, evaluationBatch: this.evaluationBatch, indicatorName: this.row.indicatorName }).then(res => {
                    if (res.rows.length != 0) {
                        listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 7, businessId: res.rows[0].id }).then(res => {
                            this.tableData2 = res.rows
                        })
                    }

                })
            })
        },

        deletefile() {
            this.open2 = false

            //回显文件      
            this.tableData[this.index].file = ''
            listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 7 }).then(res => {
                for (let j = 0; j < res.rows.length; j++) {
                    if (res.rows[j].businessId == this.tableData[this.index].businessId) {
                        this.tableData[this.index].file += res.rows[j].fileName;
                        this.tableData[this.index].file += '\n';
                    }

                }

                this.rendertable = Math.random()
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
    display: flex;
    justify-content: start;
    align-items: center;

    .title {
        margin: 2rem 2rem;
        font-size: 1.5rem;
    }


}

.f4 {
    width: 100%;
    margin-bottom: 3rem;

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

    .f41 {
        .t {
            font-size: 1.5rem;
            margin-left: 2rem;
            margin-bottom: 2rem;
        }
    }

    .f42 {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .t {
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

    .f43 {
        width: 100%;

    }


}

.f5 {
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

::v-deep .el-table .cell {
    white-space: pre-line;
}
</style>