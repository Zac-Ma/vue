<template>
    <div class="app-container" >

        <div class="f1">
            <div class="t"></div>
            <div class="b">
                <button class="f11" @click="submitData">再次申报</button>
                <button class="f12" @click="changeActive(0)">返回</button>
            </div>

        </div>
        <div class="f2">
            <div class="title">基本信息</div>

            <table align="center" class="xx">
                <tr>
                    <td class="t">政策名称</td>
                    <td class="c">{{ projectBaseInfo.name }}</td>
                    <td class="t">企业名称</td>
                    <td class="c">{{ companyName }}</td>
                </tr>
                <tr>
                    <td class="t">牵头单位</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_leading_department, projectBaseInfo.leading) }}</td>
                    <td class="t">统一社会信用代码</td>
                    <td class="c">{{ creditCode }}</td>
                </tr>
                <tr>
                    <td class="t">联系人</td>
                    <td class="c">{{ projectBaseInfo.contact }}</td>
                    <td class="t">结束时间</td>
                    <td class="c">{{ projectBaseInfo.indate }}</td>
                </tr>

            </table>

        </div>

        <div class="f3">
            <div class="t">申报填报</div>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px" style="width: 95%;">
                <el-form-item label="申报理由" prop="applicationDescription">
                    <el-input v-model="form.applicationDescription" type="textarea" placeholder="请输入内容" />
                </el-form-item>
                <el-form-item label="现场照片" prop="photo">
                    <image-upload v-model="form.photo" />
                </el-form-item>
                <el-form-item label="附件" prop="file">
                    <el-table :data="tableData" border style="width: 100%;">
                        <el-table-column label="序号" align="center" prop="value" />
                        <el-table-column label="附件类型" align="center" prop="fileType" />
                        <el-table-column label="模板下载" align="center" prop="down" />
                        <el-table-column label="附件上传" align="center" prop="file" />
                        <el-table-column label="上传时间" align="center" prop="createTime" />
                        <el-table-column label="操作" align="center">
                            <template slot-scope="scope">
                                <el-button size="mini" type="text" icon="el-icon-edit"
                                    @click="openDialog(scope.row)">上传附件</el-button>
                                <el-button size="mini" type="text" icon="el-icon-delete"
                                    @click="openDialog2(scope.row)">删除附件</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-form-item>


            </el-form>

        </div>

        <div class="f5">
            <div class="t">审批信息</div>
            <projectIndexView   class="FillDetail"/>

        </div>

        <!-- <div class="f6">
            <div class="t">打款信息</div>


        </div> -->

        <div class="f4">
            <button class="f41" @click="submitData">再次申报</button>
            <button class="f43" @click="changeActive(0)">返回</button>
        </div>

        <!-- 上传附件对话框 -->
        <el-dialog title="上传附件" :visible.sync="open" width="30%" append-to-body>
            <el-form ref="form" :model="fileForm" label-width="120px">
                <el-form-item label="资料类型" prop="fileType">
                    <el-select v-model="fileForm.fileType" placeholder="请选择资料类型">
                        <el-option v-for="dict in dict.type.app_project_file_type" :key="dict.value" :label="dict.label"
                            :value="parseInt(dict.value)"></el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="添加附件" prop="file">
                    <file-upload v-model="fileForm.file" :fileType="['jpg', 'png', 'pdf']" :fileSize="10" :limit="1" />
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
                <!-- <el-button @click="cancel2">取 消</el-button> -->
            </div>
        </el-dialog>

    </div>
</template>
  
<script>
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { listProjectBaseInfo, listProjectCompanyLabel } from '@/api/menhu/industrialProject.js'

import { listPolicyManage, getPolicyManage, delPolicyManage, addPolicyManage, updatePolicyManage } from "@/api/policy/PolicyManage";
import { listPolicyDeclaration, getPolicyDeclaration, delPolicyDeclaration, addPolicyDeclaration, updatePolicyDeclaration } from "@/api/policy/policyDeclaration";

import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

import projectIndexView from '@/views/flowable/task/todo/detail/projectIndexView.vue';

export default {
    dicts: ['app_leading_department', 'app_project_file_type'],
    components: {
        projectIndexView,
    },
    data() {
        return {
            companyName: null,
            creditCode: null,
            projectBaseInfo: {},
            form: {},
            rules: {},
            tableData2: [],
            tableData: [
                {
                    value: 1,
                    fileType: '补助申请表',
                    fileTypeId: 12,
                    down: null,
                    file: '',
                    createTime: null,
                },
                {
                    value: 2,
                    fileType: '合同验收统计表',
                    fileTypeId: 13,
                    down: null,
                    file: '',
                    createTime: null,
                },
                {
                    value: 3,
                    fileType: '合同验收证明材料',
                    fileTypeId: 14,
                    down: null,
                    file: '',
                    createTime: null,
                },
                {
                    value: 4,
                    fileType: '承诺书',
                    fileTypeId: 15,
                    down: null,
                    file: '',
                    createTime: null,
                },

            ],
            open: false,
            open2: false,
            openid: null,
            isadd: true,//是否为新增
            fileForm: {
                fileType: null
            }
        };
    },
    created() {
        //回显基本信息
        getInfo().then(res => {
            this.companyName = res.user.companyName
            this.creditCode = res.user.creditCode


            return getPolicyManage(this.$route.query.policyId)

        }).then(res => {
            this.projectBaseInfo = res.data

            //回显表单
            listPolicyDeclaration({ creditCode: this.creditCode, projectId: this.$route.query.id, policyId: this.$route.query.policyId }).then(res => {
                if (res.rows.length != 0) {
                    this.isadd = false
                    this.form = res.rows[0]

                    //回显文件           
                    for (let i = 0; i < this.tableData.length; i++) {
                        listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 4, businessId: this.form.id, fileType: this.tableData[i].fileTypeId, }).then(res => {
                            if (res.rows.length != 0) {
                                let createTime = null
                                for (let j = 0; j < res.rows.length; j++) {
                                    this.tableData[i].file += res.rows[j].fileName;
                                    this.tableData[i].file += '\n';

                                    //取最晚的上传时间
                                    if (new Date(res.rows[j].createTime) > new Date(createTime)) {
                                        createTime = res.rows[j].createTime
                                    }
                                }
                                this.tableData[i].createTime = createTime
                            }

                        })
                    }
                }
            })

        })


    },
    methods: {
        changeActive(x) {
            delete this.$route.query.policyId

            this.$emit('changeActive', x)
        },

        //提交
        submitData() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    //新增
                    if (this.isadd) {
                        addPolicyDeclaration({
                            name: this.projectBaseInfo.name,//政策名称
                            companyName: this.companyName,//公司名称
                            creditCode: this.creditCode,//统一社会信用代码
                            projectId: this.$route.query.id,//项目id
                            policyId: this.$route.query.policyId,//政策编码
                            applicationDescription: this.form.applicationDescription,//申报理由
                            photo: this.form.photo,//现场照片
                            commitmentFlag: true,//承诺函状态
                            state: 0,//审批状态，-1：草稿，0：提交审批，1：审批通过；2审批未通过；
                        }).then(res => {
                            this.$modal.msgSuccess("新增成功");
                        })

                    } else { //修改
                        updatePolicyDeclaration({
                            id: this.form.id,
                            applicationDescription: this.form.applicationDescription,
                            photo: this.form.photo,
                            commitmentFlag: true,
                            state: 0
                        }).then(res => {
                            this.$modal.msgSuccess("修改成功");
                        })
                    }
                }
            });
        },

        openDialog(row) {
            this.openid = row.value
            this.open = true

            this.fileForm = {}
            this.fileForm.fileType = this.tableData[this.openid - 1].fileTypeId
        },

        openDialog2(row) {
            this.open2 = true
            this.openid = row.value
            //重置tableData
            this.tableData2 = []

            listPolicyDeclaration({ creditCode: this.creditCode, projectId: this.$route.query.id, policyId: this.$route.query.policyId }).then(res => {
                if (res.rows.length != 0) {
                    listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 4, businessId: res.rows[0].id, fileType: this.tableData[this.openid - 1].fileTypeId }).then(res => {
                        this.tableData2 = res.rows
                    })
                }

            })

        },

        cancel() {
            this.open = false
            this.fileForm = {}
        },


        uploadfile() {
            if (this.isadd) {
                //不存在政策申报字段则先新增
                addPolicyDeclaration({ name: this.projectBaseInfo.name, companyName: this.companyName, creditCode: this.creditCode, projectId: this.$route.query.id, policyId: this.$route.query.policyId }).then(res => {
                    this.isadd = false
                    //新增后再次查询
                    listPolicyDeclaration({ creditCode: this.creditCode, projectId: this.$route.query.id, policyId: this.$route.query.policyId }).then(res => {
                        let businessId = res.rows[0].id

                        let params = {
                            companyName: this.companyName,
                            creditCode: this.creditCode,
                            projectId: this.$route.query.id,
                            fileName: this.fileForm.file.split('/')[this.fileForm.file.split('/').length - 1],
                            filePath: this.fileForm.file,
                            fileType: this.fileForm.fileType,
                            businessType: 4,
                            businessId: businessId,
                        }
                        addProjectAttachFile(params).then(response => {
                            this.$modal.msgSuccess("上传成功");
                            this.open = false;

                            //回显文件           
                            for (let i = 0; i < this.tableData.length; i++) {
                                this.tableData[i].file = ''
                                this.tableData[i].createTime = ''
                            }

                            for (let i = 0; i < this.tableData.length; i++) {
                                listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 4, businessId: businessId, fileType: this.tableData[i].fileTypeId, }).then(res => {
                                    if (res.rows.length != 0) {
                                        let createTime = null
                                        for (let j = 0; j < res.rows.length; j++) {
                                            this.tableData[i].file += res.rows[j].fileName;
                                            this.tableData[i].file += '\n';

                                            //取最晚的上传时间
                                            if (new Date(res.rows[j].createTime) > new Date(createTime)) {
                                                createTime = res.rows[j].createTime
                                            }
                                        }
                                        this.tableData[i].createTime = createTime
                                    }

                                })
                            }
                        });
                    })
                })
            } else {
                listPolicyDeclaration({ creditCode: this.creditCode, projectId: this.$route.query.id, policyId: this.$route.query.policyId }).then(res => {
                    let businessId = res.rows[0].id

                    let params = {
                        companyName: this.companyName,
                        creditCode: this.creditCode,
                        projectId: this.$route.query.id,
                        fileName: this.fileForm.file.split('/')[this.fileForm.file.split('/').length - 1],
                        filePath: this.fileForm.file,
                        fileType: this.fileForm.fileType,
                        businessType: 4,
                        businessId: businessId,
                    }
                    addProjectAttachFile(params).then(response => {
                        this.$modal.msgSuccess("上传成功");
                        this.open = false;

                        //回显文件           
                        for (let i = 0; i < this.tableData.length; i++) {
                            this.tableData[i].file = ''
                            this.tableData[i].createTime = ''
                        }

                        for (let i = 0; i < this.tableData.length; i++) {
                            listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 4, businessId: businessId, fileType: this.tableData[i].fileTypeId, }).then(res => {
                                if (res.rows.length != 0) {
                                    let createTime = null
                                    for (let j = 0; j < res.rows.length; j++) {
                                        this.tableData[i].file += res.rows[j].fileName;
                                        this.tableData[i].file += '\n';

                                        //取最晚的上传时间
                                        if (new Date(res.rows[j].createTime) > new Date(createTime)) {
                                            createTime = res.rows[j].createTime
                                        }
                                    }
                                    this.tableData[i].createTime = createTime
                                }

                            })
                        }
                    });
                })
            }


        },


        delFile(id) {
            delProjectAttachFile(id).then(res => {
                listPolicyDeclaration({ creditCode: this.creditCode, projectId: this.$route.query.id, policyId: this.$route.query.policyId }).then(res => {
                    if (res.rows.length != 0) {
                        listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 4, businessId: res.rows[0].id, fileType: this.tableData[this.openid - 1].fileTypeId }).then(res => {
                            this.tableData2 = res.rows
                        })
                    }

                })
            })
        },

        deletefile() {
            this.open2 = false

            listPolicyDeclaration({ creditCode: this.creditCode, projectId: this.$route.query.id, policyId: this.$route.query.policyId }).then(res => {
                //回显文件
                for (let i = 0; i < this.tableData.length; i++) {
                    this.tableData[i].file = ''
                    this.tableData[i].createTime = ''
                }

                for (let i = 0; i < this.tableData.length; i++) {
                    listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 4, businessId: this.form.id, fileType: this.tableData[i].fileTypeId, }).then(res => {
                        if (res.rows.length != 0) {
                            let createTime = null
                            for (let j = 0; j < res.rows.length; j++) {
                                this.tableData[i].file += res.rows[j].fileName;
                                this.tableData[i].file += '\n';

                                //取最晚的上传时间
                                if (new Date(res.rows[j].createTime) > new Date(createTime)) {
                                    createTime = res.rows[j].createTime
                                }
                            }
                            this.tableData[i].createTime = createTime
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

    .t {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

}

.f4 {
    width: 25%;
    margin: 0 auto;

    button {
        background-color: white;
        color: rgb(20, 146, 255);
        border: 1px solid rgb(20, 146, 255);
        width: 35%;
        margin: 0 1rem;
        height: 3.5rem;
        font-size: 1.5rem;
        border-radius: 1rem;
    }


}

.f5 {
    width: 100%;

    .t {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

}

.f6 {
    width: 100%;

    .t {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

}

.del {
    width: 80%;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
}

::v-deep .el-table .cell {
    white-space: pre-line;
}
</style>