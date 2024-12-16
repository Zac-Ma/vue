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
            <div class="t">合同信息</div>
            <el-form ref="form" :model="form" :rules="rules" label-width="180px" :inline="true">
                <el-form-item label="合同名称" prop="contractName" style="width: 49%;">
                    <el-input v-model="form.contractName" placeholder="请输入合同名称" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="合同编码" prop="contractCode" style="width: 49%;">
                    <el-input v-model="form.contractCode" placeholder="请输入合同编码" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="甲方名称" prop="partyAName" style="width: 49%;">
                    <el-input v-model="form.partyAName" placeholder="请输入甲方名称" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="乙方名称" prop="partyBName" style="width: 49%;">
                    <el-input v-model="form.partyBName" placeholder="请输入乙方名称" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="签订时间" prop="signingTime" style="width: 49%;">
                    <el-date-picker clearable v-model="form.signingTime" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择签订时间" style="width: 30rem;">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="合同金额" prop="contractAmount" style="width: 49%;">
                    <el-input v-model="form.contractAmount" placeholder="请输入合同金额" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="合同开始时间" prop="beginTime" style="width: 49%;">
                    <el-date-picker clearable v-model="form.beginTime" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择合同开始时间" style="width: 30rem;">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="合同结束时间" prop="endTime" style="width: 49%;">
                    <el-date-picker clearable v-model="form.endTime" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择合同结束时间" style="width: 30rem;">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="甲方地址" prop="partyAAddr" style="width: 49%;">
                    <el-input v-model="form.partyAAddr" placeholder="请输入甲方地址" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="乙方地址" prop="partyBAddr" style="width: 49%;">
                    <el-input v-model="form.partyBAddr" placeholder="请输入乙方地址" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="甲方联系人" prop="partyAContacts" style="width: 49%;">
                    <el-input v-model="form.partyAContacts" placeholder="请输入甲方联系人" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="乙方联系人" prop="partyBContacts" style="width: 49%;">
                    <el-input v-model="form.partyBContacts" placeholder="请输入乙方联系人" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="甲方联系电话" prop="partyAContactsPhone" style="width: 49%;">
                    <el-input v-model="form.partyAContactsPhone" placeholder="请输入甲方联系电话" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="乙方联系电话" prop="partyBContactsPhone" style="width: 49%;">
                    <el-input v-model="form.partyBContactsPhone" placeholder="请输入乙方联系电话" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="采购方式" prop="procurementMethod" style="width: 49%;">
                    <el-select v-model="form.procurementMethod" placeholder="请选择采购方式" style="width: 30rem;">
                        <el-option v-for="dict in dict.type.app_procurement_method" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="采购时间" prop="procurementTime" style="width: 49%;">
                    <el-date-picker clearable v-model="form.procurementTime" type="date" value-format="yyyy-MM-dd"
                        placeholder="请选择采购时间" style="width: 30rem;">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="采购平台" prop="procurementPlatform" style="width: 49%;">
                    <el-input v-model="form.procurementPlatform" placeholder="请输入采购平台" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="代理机构" prop="agent" style="width: 49%;">
                    <el-input v-model="form.agent" placeholder="请输入代理机构" style="width: 30rem;" />
                </el-form-item>
                <el-form-item label="交付条款" prop="deliveryTerms" style="width: 100%;">
                    <el-input v-model="form.deliveryTerms" type="textarea" placeholder="请输入内容" style="width: 90rem;" />
                </el-form-item>
                <el-form-item label="付款条款" prop="paymentProvision" style="width: 100%;">
                    <el-input v-model="form.paymentProvision" type="textarea" placeholder="请输入内容" style="width: 90rem;" />
                </el-form-item>
                <!-- <el-form-item label="附件" prop="file">
                    <file-upload v-model="form.file" :fileType="['jpg', 'png', 'pdf']" :fileSize="10"
                        :limit="1" />
                </el-form-item> -->
                <el-form-item label="合同文件" prop="file" style="width: 100%;">
                    <div class="img" style="width: 100%;">
                        <image-upload v-model="form.file" :limit="1" :fileType="['pdf']" />
                        <el-progress type="circle" :percentage="percent"></el-progress>
                        <el-input class="text" v-model="ocrStr" type="textarea" :rows="10" placeholder="识别内容" />
                    </div>
                </el-form-item>

            </el-form>
        </div>

        <div class="f6">
            <button class="f11" @click="submitData">保存</button>
            <button class="f12" @click="changeActive(0)">返回</button>
        </div>
    </div>
</template>
  
<script>
import { listContract, getContract, delContract, addContract, updateContract } from "@/api/contract/contract";

import { getInfo } from '@/api/login'
import { listProjectBaseInfo, listProjectCompanyLabel } from '@/api/menhu/industrialProject.js'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

import Tesseract from 'tesseract.js'

export default {
    dicts: ['app_project_type', 'app_procurement_method', 'app_project_nature'],
    data() {
        return {
            title: '',
            companyName: null,
            creditCode: null,
            projectBaseInfo: {},
            form: {},
            rules: {

            },
            ocrStr: '',
            percent: 0,
        };
    },
    watch: {
        'form.file': {
            handler(newVal, oldVal) {
                // console.log(newVal);
                // console.log(oldVal);
                if (newVal) {
                    this.ocr()
                } else {
                    this.ocrStr = ''
                    this.percent = 0
                }

            },
            deep: true,
        }
    },
    created() {
        if (this.$route.query.rowid) {
            this.title = '修改合同信息'

            getContract(this.$route.query.rowid).then(res => {
                this.form = res.data


                //回显附件
                listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 5, businessId: this.$route.query.rowid, fileType: 8 }).then(res => {
                    // if (res.rows.length == 1) {
                    //     this.form.file = res.rows[0].filePath
                    // } else {
                    //     for (let i = 0; i < res.rows.length; i++) {
                    //         if (i == 0) {
                    //             this.form.file = res.rows[i].filePath
                    //             this.form.file += ','
                    //         } else if (i == res.rows.length - 1) {
                    //             this.form.file += res.rows[i].filePath
                    //         } else {
                    //             this.form.file += res.rows[i].filePath
                    //             this.form.file += ','
                    //         }
                    //     }
                    // }
                    if (res.rows.length == 1) {
                        this.$set(this.form, "file", res.rows[0].filePath);
                    }
                })
            })
        } else {
            this.title = '新增合同信息'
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

        submitData() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.$route.query.rowid != null) {
                        updateContract({
                            id: this.$route.query.rowid, //合同id  需要传递
                            contractName: this.form.contractName,//合同名称
                            contractCode: this.form.contractCode,//合同编码
                            companyName: this.companyName,//公司名称
                            creditCode: this.creditCode,//统一社会信用代码
                            projectId: this.$route.query.id,//项目id
                            projectCode: this.projectBaseInfo.projectCode,//项目编码
                            projectName: this.projectBaseInfo.projectName,//项目名称
                            projectType: this.projectBaseInfo.projectType,//项目类型
                            projectNature: this.projectBaseInfo.projectNature,//项目性质
                            signingTime: this.form.signingTime,//签订时间
                            beginTime: this.form.beginTime,//合同开始时间
                            endTime: this.form.endTime,//合同结束时间
                            contractAmount: this.form.contractAmount,//合同金额
                            partyAName: this.form.partyAName,//甲方名称
                            partyAAddr: this.form.partyAAddr,//甲方地址
                            partyAContacts: this.form.partyAContacts,//甲方联系人
                            partyAContactsPhone: this.form.partyAContactsPhone,//甲方联系人电话
                            partyBName: this.form.partyBName,//乙方名称
                            partyBAddr: this.form.partyBAddr,//乙方地址
                            partyBContacts: this.form.partyBContacts,//乙方联系人
                            partyBContactsPhone: this.form.partyBContactsPhone,//乙方联系人电话
                            procurementMethod: this.form.procurementMethod,//招标方式
                            procurementTime: this.form.procurementTime,//招标时间
                            procurementPlatform: this.form.procurementPlatform,//招标服务平台
                            agent: this.form.agent,//招标代理机构名称
                            agentContacts: this.form.agentContacts,//招标代理机构联系人
                            agentContactsPhone: this.form.agentContactsPhone,//招标代理机构联系人电话
                            contractInformation: this.form.contractInformation,//合同详情
                            deliveryTerms: this.form.deliveryTerms,//交付条款
                            paymentProvision: this.form.paymentProvision,//付款条款
                            state: 1,//合同状态
                            approvalTime: this.form.approvalTime,//审核时间
                        }).then(response => {
                            this.$modal.msgSuccess("修改成功");

                            //删除所有相关附件
                            listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 5, businessId: this.$route.query.rowid }).then(res => {
                                for (let i = 0; i < res.rows.length; i++) {
                                    delProjectAttachFile(res.rows[i].id)
                                }
                            }).then(res => { //新增相关附件

                                //新增附件
                                if (this.form.file != '') {
                                    let fileArr = []
                                    if (this.form.file && this.form.file.includes(',')) {
                                        fileArr = this.form.file.split(',')
                                    } else {
                                        fileArr[0] = this.form.file
                                    }
                                    for (let i = 0; i < fileArr.length; i++) {
                                        addProjectAttachFile({
                                            companyName: this.companyName,
                                            creditCode: this.creditCode,
                                            projectId: this.$route.query.id,
                                            projectCode: this.projectBaseInfo.projectCode,
                                            projectName: this.projectBaseInfo.projectName,
                                            fileName: fileArr[i].split('/')[fileArr[i].split('/').length - 1],
                                            filePath: fileArr[i],
                                            fileType: 8,
                                            businessType: 5,
                                            businessId: this.$route.query.rowid,
                                        })
                                    }
                                }

                            })

                        });
                    } else {
                        addContract({
                            contractName: this.form.contractName,//合同名称
                            contractCode: this.form.contractCode,//合同编码
                            companyName: this.companyName,//公司名称
                            creditCode: this.creditCode,//统一社会信用代码
                            projectId: this.$route.query.id,//项目id
                            projectCode: this.projectBaseInfo.projectCode,//项目编码
                            projectName: this.projectBaseInfo.projectName,//项目名称
                            projectType: this.projectBaseInfo.projectType,//项目类型
                            projectNature: this.projectBaseInfo.projectNature,//项目性质
                            signingTime: this.form.signingTime,//签订时间
                            beginTime: this.form.beginTime,//合同开始时间
                            endTime: this.form.endTime,//合同结束时间
                            contractAmount: this.form.contractAmount,//合同金额
                            partyAName: this.form.partyAName,//甲方名称
                            partyAAddr: this.form.partyAAddr,//甲方地址
                            partyAContacts: this.form.partyAContacts,//甲方联系人
                            partyAContactsPhone: this.form.partyAContactsPhone,//甲方联系人电话
                            partyBName: this.form.partyBName,//乙方名称
                            partyBAddr: this.form.partyBAddr,//乙方地址
                            partyBContacts: this.form.partyBContacts,//乙方联系人
                            partyBContactsPhone: this.form.partyBContactsPhone,//乙方联系人电话
                            procurementMethod: this.form.procurementMethod,//招标方式
                            procurementTime: this.form.procurementTime,//招标时间
                            procurementPlatform: this.form.procurementPlatform,//招标服务平台
                            agent: this.form.agent,//招标代理机构名称
                            agentContacts: this.form.agentContacts,//招标代理机构联系人
                            agentContactsPhone: this.form.agentContactsPhone,//招标代理机构联系人电话
                            contractInformation: this.form.contractInformation,//合同详情
                            deliveryTerms: this.form.deliveryTerms,//交付条款
                            paymentProvision: this.form.paymentProvision,//付款条款
                            state: 1,//合同状态
                            approvalTime: this.form.approvalTime,//审核时间
                        }).then(response => {
                            this.$modal.msgSuccess("新增成功");

                            //查到id
                            listContract({ creditCode: this.creditCode, projectId: this.$route.query.id, contractCode: this.form.contractCode }).then(res => {
                                let businessId = res.rows[0].id

                                //删除所有相关附件
                                listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 5, businessId: businessId }).then(res => {
                                    for (let i = 0; i < res.rows.length; i++) {
                                        delProjectAttachFile(res.rows[i].id)
                                    }
                                }).then(res => { //新增相关附件                                 
                                    //新增附件
                                    if (this.form.file != '') {
                                        let fileArr = []
                                        if (this.form.file && this.form.file.includes(',')) {
                                            fileArr = this.form.file.split(',')
                                        } else {
                                            fileArr[0] = this.form.file
                                        }
                                        for (let i = 0; i < fileArr.length; i++) {
                                            addProjectAttachFile({
                                                companyName: this.companyName,
                                                creditCode: this.creditCode,
                                                projectId: this.$route.query.id,
                                                projectCode: this.projectBaseInfo.projectCode,
                                                projectName: this.projectBaseInfo.projectName,
                                                fileName: fileArr[i].split('/')[fileArr[i].split('/').length - 1],
                                                filePath: fileArr[i],
                                                fileType: 8,
                                                businessType: 5,
                                                businessId: businessId,
                                            })
                                        }
                                    }

                                })
                            })
                        });
                    }
                }
            });
        },

        ocr() {
            Tesseract.recognize(
                '/api' + this.form.file,
                'chi_sim',
                {
                    logger: m => {
                        if (m.status == 'recognizing text')
                            this.percent = 100 * m.progress.toFixed(2);
                    }
                }
            ).then((d) => {
                this.ocrStr = d.data.text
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
    .t {
        margin: 2rem 0;
        font-size: 1.5rem;
        font-weight: bold;
    }

    .img {
        width: 90rem !important;
        display: flex;
        justify-content: start;
        align-items: center;

        .text {
            margin-left: 5rem;
            width: 80%;
        }
    }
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