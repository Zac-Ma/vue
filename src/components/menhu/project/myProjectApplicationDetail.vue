<template>
    <div class="app-container">

        <div class="f1">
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

        <div class="f2">
            <div class="title">企业情况</div>

            <table align="center" class="xx">
                <tr>
                    <td class="t">公司名称</td>
                    <td class="c">{{ projectBaseInfo.companyName }}</td>
                    <td class="t">统一社会信用代码</td>
                    <td class="c">{{ projectBaseInfo.creditCode }}</td>
                </tr>
                <tr>
                    <td class="t">省</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_province, projectBaseInfo.province) }}</td>
                    <td class="t">市</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_city, projectBaseInfo.city) }}</td>
                </tr>
                <tr>
                    <td class="t">区县</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_county, projectBaseInfo.county) }}</td>
                    <td class="t">归口部门</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_relevant_department, projectBaseInfo.relevantDepartment)
                    }}
                    </td>
                </tr>
                <tr>
                    <td class="t">单位类型</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_unit_type, projectBaseInfo.unitType) }}</td>
                    <td class="t">企业类型</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_company_type, projectBaseInfo.companyType) }}</td>
                </tr>
                <tr>
                    <td class="t">注册时间</td>
                    <td class="c">{{ projectBaseInfo.registrTime }}</td>
                    <td class="t">企业规模</td>
                    <td class="c">{{ selectDictLabel(dict.type.app_company_level, projectBaseInfo.companyLevel) }}</td>
                </tr>
                <tr>
                    <td class="t">上一年度营业收入(万元)</td>
                    <td class="c">{{ projectBaseInfo.operatingRevenue }}</td>
                    <td class="t">上一年度产值(万元)</td>
                    <td class="c">{{ projectBaseInfo.productValue }}</td>
                </tr>
                <tr>
                    <td class="t">上一年度研发费用(万元)</td>
                    <td class="c">{{ projectBaseInfo.rdCost }}</td>
                    <td class="t">上一年度信息化费用(万元)</td>
                    <td class="c">{{ projectBaseInfo.informationSystemCost }}</td>
                </tr>
                <tr>
                    <td class="t">联系人</td>
                    <td class="c">{{ projectBaseInfo.contacts }}</td>
                    <td class="t">联系电话</td>
                    <td class="c">{{ projectBaseInfo.contactNumber }}</td>
                </tr>
                <tr>
                    <td class="t">实际经营地址</td>
                    <td class="c">{{ projectBaseInfo.businessAddress }}</td>
                    <td class="t">项目实施地址</td>
                    <td class="c">{{ projectBaseInfo.constructionAddress }}</td>
                </tr>
                <tr>
                    <td class="t">企业人数</td>
                    <td class="c">{{ projectBaseInfo.peopleNumber }}</td>
                    <td class="t">信息化人数</td>
                    <td class="c">{{ projectBaseInfo.computerPeopleNumber }}</td>
                </tr>
                <tr>
                    <td class="t">本科以上人数</td>
                    <td class="c">{{ projectBaseInfo.bachelorDegreeNumber }}</td>
                    <td class="t">中级职称以上人数</td>
                    <td class="c">{{ projectBaseInfo.intermediateTitleNumber }}</td>
                </tr>
            </table>

        </div>

        <div class="f3">
            <div class="title">企业评定</div>
            <div class="lab">{{ label }}</div>
        </div>

        <div class="f4">
            <div class="title">企业基本情况</div>
            <div class="con">{{ projectBaseInfo.basicInformation }}</div>
        </div>
        <div class="f5">
            <div class="title">数字化改造项目描述</div>
            <div class="con">{{ projectBaseInfo.digitalTransformation }}</div>
        </div>
        <div class="f6">
            <div class="title">已经购买数字化赋能服务或产品情况</div>
            <div class="con">{{ projectBaseInfo.digitalSituation }}</div>
        </div>

        <div class="f7">
            <div class="title">附件</div>

            <div class="bottom">
                <div class="f71">
                    <div class="t">数字现状诊断报告</div>
                    <div class="c" v-if="file1.filePath" @click="download(file1.filePath)">{{ file1.fileName }}</div>
                    <div class="e" v-else>暂无附件</div>
                </div>
                <div class="f72">
                    <div class="t">营业执照</div>
                    <div class="c" v-if="file2.filePath" @click="download(file2.filePath)">{{ file2.fileName }}</div>
                    <div class="e" v-else>暂无附件</div>
                </div>
                <div class="f73">
                    <div class="t">项目改造实施方案</div>
                    <div class="c" v-if="file3.filePath" @click="download(file3.filePath)">{{ file3.fileName }}</div>
                    <div class="e" v-else>暂无附件</div>
                </div>
                <div class="f74">
                    <div class="t">其他附件</div>
                    <div class="c" v-if="file4.length != 0" v-for="(item, i) in file4" @click="download(item.filePath)">{{
                        item.fileName }}</div>
                    <div class="e" v-else>暂无附件</div>
                </div>
            </div>
        </div>


    </div>
</template>
  
<script>
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import { listCompanyInformation } from "@/api/company/CompanyInformation";
import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";
import { listProjectBaseInfo, listProjectCompanyLabel, listProjectAttachFile } from '@/api/menhu/industrialProject.js'

export default {
    dicts: ['app_project_type', 'app_province', 'app_company_type', 'app_company_level', 'app_county', 'app_project_nature', 'app_unit_type', 'app_city', 'app_relevant_department', 'app_particular_year', 'app_company_label'],
    data() {
        return {
            creditCode: null,
            projectBaseInfo: {},
            projectLabelInfo: {},
            projectFileInfo: {},
            label: '',
            file1: {},
            file2: {},
            file3: {},
            file4: [],
        };
    },

    methods: {
        download(url) {
            window.open(url, '_target')
        }

    },

    mounted() {
        getInfo().then(res => {
            this.creditCode = res.user.creditCode


            return getProjectBaseInfo( this.$route.query.id )

        }).then(res => {
            this.projectBaseInfo = res.data

            return listProjectCompanyLabel({ creditCode: this.creditCode, projectId: this.$route.query.id })
        }).then(res => {
            this.projectLabelInfo = res.rows[0]
            if (this.projectLabelInfo) {
                this.label = this.projectLabelInfo.labelId.split(',')

                for (let i = 0; i < this.label.length; i++) {
                    this.label[i] = selectDictLabel(this.dict.type.app_company_label, this.label[i])
                }
                this.label = this.label.join(',')

            }
            return listProjectAttachFile({ creditCode: this.creditCode, projectId: this.$route.query.id })
        }).then(res => {
            this.projectFileInfo = res.rows

            if (this.projectFileInfo) {
                for (let i = 0; i < this.projectFileInfo.length; i++) {
                    if (this.projectFileInfo[i].fileType == 2) {
                        this.file1.fileName = this.projectFileInfo[i].fileName
                        this.file1.filePath = this.projectFileInfo[i].filePath
                    } else if (this.projectFileInfo[i].fileType == 3) {
                        this.file2.fileName = this.projectFileInfo[i].fileName
                        this.file2.filePath = this.projectFileInfo[i].filePath
                    } else if (this.projectFileInfo[i].fileType == 1) {
                        this.file3.fileName = this.projectFileInfo[i].fileName
                        this.file3.filePath = this.projectFileInfo[i].filePath
                    } else if (this.projectFileInfo[i].fileType == 10) {
                        this.file4.push(this.projectFileInfo[i])
                    }
                }
            }

        })
    },
};
</script>
  

<style lang="scss" scoped>
table {
    border-collapse: collapse;
}

table,
table tr th,
table tr td {
    border: 1px solid rgb(215, 215, 215);
}

.f1 {
    width: 100%;
    margin-bottom: 3rem;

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
        }

        .c {
            width: 40%;
            padding: 1rem;
            text-align: center;
        }
    }
}

.f2 {
    width: 100%;
    margin-bottom: 3rem;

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
    margin-bottom: 3rem;

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

    .lab {
        font-size: 1.2rem;
        margin-left: 2rem;
        color: rgb(0, 128, 255);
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

    .con {
        font-size: 1.2rem;
        margin-left: 2rem;
    }

}

.f5 {
    width: 100%;
    margin-bottom: 3rem;

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

    .con {
        font-size: 1.2rem;
        margin-left: 2rem;
    }

}

.f6 {
    width: 100%;
    margin-bottom: 3rem;

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

    .con {
        font-size: 1.2rem;
        margin-left: 2rem;
    }

}

.f7 {
    width: 100%;
    margin-bottom: 3rem;

    .title {
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

    .bottom {
        .f71 {
            .t {
                font-size: 1.2rem;
                margin-left: 2rem;
                margin-bottom: 2rem;

            }

            .c {
                font-size: 1.2rem;
                margin-left: 4rem;
                margin-bottom: 2rem;
                color: rgb(0, 128, 255);
                cursor: pointer;
            }

            .e {
                font-size: 1.2rem;
                margin-left: 4rem;
                margin-bottom: 2rem;
            }
        }

        .f72 {
            .t {
                font-size: 1.2rem;
                margin-left: 2rem;
                margin-bottom: 2rem;

            }

            .c {
                font-size: 1.2rem;
                margin-left: 4rem;
                margin-bottom: 2rem;
                color: rgb(0, 128, 255);
                cursor: pointer;
            }

            .e {
                font-size: 1.2rem;
                margin-left: 4rem;
                margin-bottom: 2rem;
            }
        }

        .f73 {
            .t {
                font-size: 1.2rem;
                margin-left: 2rem;
                margin-bottom: 2rem;

            }

            .c {
                font-size: 1.2rem;
                margin-left: 4rem;
                margin-bottom: 2rem;
                color: rgb(0, 128, 255);
                cursor: pointer;
            }

            .e {
                font-size: 1.2rem;
                margin-left: 4rem;
                margin-bottom: 2rem;
            }

        }

        .f74 {
            .t {
                font-size: 1.2rem;
                margin-left: 2rem;
                margin-bottom: 2rem;

            }

            .c {
                font-size: 1.2rem;
                margin-left: 4rem;
                margin-bottom: 2rem;
                color: rgb(0, 128, 255);
                cursor: pointer;
            }

            .e {
                font-size: 1.2rem;
                margin-left: 4rem;
                margin-bottom: 2rem;
            }
        }
    }

}
</style>