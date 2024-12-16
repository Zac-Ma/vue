<template>
    <div class="app-container">
        <div class="f1">
            <div class="t">{{ title }}</div>
            <div class="b">
                <button class="f11" @click="">保存</button>
                <button class="f12" @click="changeActive(22)">返回</button>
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
            <div class="title">建设过程管理</div>
        </div>

        <div class="f4">
            <el-form ref="form" :model="form" :rules="rules" label-width="100px">
                <el-form-item label="选择时间" prop="month">
                    <el-select v-model="form.month" placeholder="请选择年月">
                        <el-option v-for="dict in dict.type.app_year_month" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="总体进度" prop="progress">
                    <el-input v-model="form.progress" placeholder="请输入总体进度" />
                </el-form-item>
                <el-form-item label="完成内容" prop="completeContent">
                    <el-input v-model="form.completeContent" type="textarea" placeholder="请输入内容" />
                </el-form-item>
                <el-form-item label="现场图片" prop="image">
                    <image-upload v-model="form.image" />
                </el-form-item>
                <el-form-item label="附件" prop="file">
                    <file-upload v-model="form.file" :fileType="['xls', 'doc', 'jpg', 'png', 'pdf']" :fileSize="10"
                        :limit="3" />
                </el-form-item>
            </el-form>
        </div>



        <div class="f6">
            <button class="f11" @click="submit">保存</button>
            <button class="f12" @click="changeActive(22)">返回</button>
        </div>



    </div>
</template>
  
<script>

import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { listProjectBaseInfo, listProjectCompanyLabel } from '@/api/menhu/industrialProject.js'
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import { listProjectConstructDetail, getProjectConstructDetail, delProjectConstructDetail, addProjectConstructDetail, updateProjectConstructDetail } from "@/api/project/projectConstructDetail";

import { listProjectAttachFile, getProjectAttachFile, delProjectAttachFile, addProjectAttachFile, updateProjectAttachFile } from "@/api/project/projectAttachFile";

export default {
    dicts: ['app_project_type', 'app_project_nature', 'app_year', 'app_year_month', 'app_fund_source'],
    data() {
        return {
            title: '',
            companyName: null,
            creditCode: null,
            projectBaseInfo: {},
            form: {},
            rules: {
                month: [
                    { required: true, message: "年月不能为空", trigger: "blur" }
                ],
            }
        };
    },
    created() {
        if (this.$route.query.rowid) {
            this.title = '修改建设过程'

            getProjectConstructDetail(this.$route.query.rowid).then(res => {
                this.form = res.data

                //回显图片
                listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 3, businessId: this.$route.query.rowid, fileType: 11 }).then(res => {
                    if (res.rows.length == 1) {
                        this.form.image = res.rows[0].filePath
                    } else {
                        for (let i = 0; i < res.rows.length; i++) {
                            if (i == 0) {
                                this.form.image = res.rows[i].filePath
                                this.form.image += ','
                            } else if (i == res.rows.length - 1) {
                                this.form.image += res.rows[i].filePath
                            } else {
                                this.form.image += res.rows[i].filePath
                                this.form.image += ','
                            }
                        }
                    }
                    console.log(this.form.image);
                })

                //回显附件
                listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 3, businessId: this.$route.query.rowid, fileType: 6 }).then(res => {
                    if (res.rows.length == 1) {
                        this.form.file = res.rows[0].filePath
                    } else {
                        for (let i = 0; i < res.rows.length; i++) {
                            if (i == 0) {
                                this.form.file = res.rows[i].filePath
                                this.form.file += ','
                            } else if (i == res.rows.length - 1) {
                                this.form.file += res.rows[i].filePath
                            } else {
                                this.form.file += res.rows[i].filePath
                                this.form.file += ','
                            }
                        }
                    }
                })
            })
        } else {
            this.title = '新增建设过程'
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

        submit() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.$route.query.rowid != null) {
                        updateProjectConstructDetail({ id: this.$route.query.rowid, year: this.form.month.slice(0, 4), month: this.form.month, progress: this.form.progress, completeContent: this.form.completeContent }).then(response => {
                            this.$modal.msgSuccess("修改成功");

                            //删除所有相关附件
                            listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 3, businessId: this.$route.query.rowid }).then(res => {
                                for (let i = 0; i < res.rows.length; i++) {
                                    delProjectAttachFile(res.rows[i].id)
                                }
                            }).then(res => { //新增相关附件
                                //新增图片
                                if (this.form.image != '') {
                                    let imgArr = []
                                    if (this.form.image && this.form.image.includes(',')) {
                                        imgArr = this.form.image.split(',')
                                    } else {
                                        imgArr[0] = this.form.image
                                    }

                                    for (let i = 0; i < imgArr.length; i++) {
                                        addProjectAttachFile({
                                            companyName: this.companyName,
                                            creditCode: this.creditCode,
                                            projectId: this.$route.query.id,
                                            projectCode: this.projectBaseInfo.projectCode,
                                            projectName: this.projectBaseInfo.projectName,
                                            fileName: imgArr[i].split('/')[imgArr[i].split('/').length - 1],
                                            filePath: imgArr[i],
                                            fileType: 11,
                                            businessType: 3,
                                            businessId: this.$route.query.rowid,
                                        })
                                    }
                                }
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
                                            fileType: 6,
                                            businessType: 3,
                                            businessId: this.$route.query.rowid,
                                        })
                                    }
                                }

                            })
                        });
                    } else {
                        addProjectConstructDetail({
                            companyName: this.companyName, creditCode: this.creditCode, projectId: this.$route.query.id, projectCode: this.projectBaseInfo.projectCode, projectName: this.projectBaseInfo.projectName, year: this.form.month.slice(0, 4), month: this.form.month, progress: this.form.progress, completeContent: this.form.completeContent
                        }).then(response => {
                            this.$modal.msgSuccess("新增成功");

                            //查到id
                            listProjectConstructDetail({ creditCode: this.creditCode, projectId: this.$route.query.id, month: this.form.month }).then(res => {
                                let businessId = res.rows[0].id

                                //删除所有相关附件
                                listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id, businessType: 3, businessId: businessId }).then(res => {
                                    for (let i = 0; i < res.rows.length; i++) {
                                        delProjectAttachFile(res.rows[i].id)
                                    }
                                }).then(res => { //新增相关附件
                                    //新增图片
                                    if (this.form.image != '') {
                                        let imgArr = []
                                        if (this.form.image && this.form.image.includes(',')) {
                                            imgArr = this.form.image.split(',')
                                        } else {
                                            imgArr[0] = this.form.image
                                        }
                                        for (let i = 0; i < imgArr.length; i++) {
                                            addProjectAttachFile({
                                                companyName: this.companyName,
                                                creditCode: this.creditCode,
                                                projectId: this.$route.query.id,
                                                projectCode: this.projectBaseInfo.projectCode,
                                                projectName: this.projectBaseInfo.projectName,
                                                fileName: imgArr[i].split('/')[imgArr[i].split('/').length - 1],
                                                filePath: imgArr[i],
                                                fileType: 11,
                                                businessType: 3,
                                                businessId: businessId,
                                            })
                                        }
                                    }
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
                                                fileType: 6,
                                                businessType: 3,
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
    width: 80%;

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