<template>
    <div class="app-container" v-if="active == 0">

        <div class="f1">
            <button class="f11" @click="goAdd">+ 添加评估</button>
            <button class="f12" @click="goDetail">+ 编辑评估</button>
        </div>
        

        <el-table v-loading="loading" :data="tableList">
            <el-table-column label="序号" align="center" prop="id" />
            <el-table-column label="一级指标" align="center" prop="indicatorType" />
            <el-table-column label="二级指标" align="center" prop="indicatorName" />
            <el-table-column label="申报初评" align="center" prop="evaluation0" />
            <el-table-column label="第一次评估" align="center" prop="evaluation1" />
            <el-table-column label="第二次评估" align="center" prop="evaluation2" />
            <el-table-column label="第三次评估" align="center" prop="evaluation3" />
            <!-- <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" @click="goDetail(scope.row)">编辑</el-button>
       
                </template>
            </el-table-column> -->

        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
            @pagination="getList" />

        <div class="f2">
            <div class="f21">项目整体评价</div>
            <div class="f22">{{ evaluationDescription }} </div>
        </div>

        <!-- <div class="f3">
            <div class="f31">项目评估附件</div>
            <div class="f32">
                <file-upload v-model="file" :fileType="['xls', 'doc', 'jpg', 'pdf', 'pdf']" :fileSize="10" :limit="3" />
            </div>
        </div> -->


    </div>

    <div class="app-container" v-else-if="active == 1">
        <myProjectEvaluateAdd @changeActive="changeActive"></myProjectEvaluateAdd>
    </div>
    <div class="app-container" v-else-if="active == 2">
        <myProjectEvaluateUpdate @changeActive="changeActive"></myProjectEvaluateUpdate>
    </div>
</template>
  
<script>
import { listProjectEvaluationTemplate } from "@/api/project/projectEvaluationTemplate";

import { listProjectEvaluationDetails } from "@/api/project/projectEvaluationDetails";

import { listProjectEvaluation } from "@/api/project/projectEvaluation";

import { getProjectBaseInfo } from "@/api/project/projectBaseInfo";


import myProjectEvaluateAdd from '@/components/menhu/project/myProjectEvaluateAdd'
import myProjectEvaluateUpdate from '@/components/menhu/project/myProjectEvaluateUpdate'

import { getInfo } from '@/api/login'

export default {
    dicts: ['app_project_file_type'],
    data() {
        return {
            creditCode: null,
            projectTypeId: null,
            tableList: [],
            loading: true,
            total: 0,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                creditCode: null,
                projectId: null,
            },
            evaluationDescription:'',
            file: '',
            active: 0,
        };
    },
    components: {
        myProjectEvaluateAdd,
        myProjectEvaluateUpdate,
    },
    created() {
        this.getList();

        //项目整体评价
        listProjectEvaluation({projectId:this.$route.query.id}).then(res=>{
            this.evaluationDescription=res.rows[0].expertEvaluationDescription
        })
    },
    methods: {
        //子组件调用 改变active
        changeActive(x) {
            this.active = x
        },

        /** 查询列表 */
        getList() {
            this.loading = true;

            getInfo().then(res => {
                this.creditCode = res.user.creditCode

                getProjectBaseInfo(this.$route.query.id).then(res => {
                    this.projectTypeId = res.data.projectId

                    listProjectEvaluationTemplate({
                        pageNum: this.queryParams.pageNum,
                        pageSize: this.queryParams.pageSize,
                        projectTypeId: this.projectTypeId
                    }).then(response => {
                        this.tableList = response.rows;
                        this.total = response.total;

                        listProjectEvaluationDetails({
                            pageNum: this.queryParams.pageNum,
                            pageSize: this.queryParams.pageSize,
                            projectId: this.$route.query.id
                        }).then(res => {

                            //循环每行
                            for (let i = 0; i < this.tableList.length; i++) {
                                //循环4列
                                for (let j = 0; j < 4; j++) {
                                    //循环查到的评估
                                    for (let k = 0; k < res.rows.length; k++) {
                                        if (res.rows[k].indicatorName == this.tableList[i].indicatorName && res.rows[k].evaluationBatch == j) {
                                            if(j==0){
                                                this.$set(this.tableList[i], "evaluation0", res.rows[k].expertEvaluationDescription);
                                            }else if(j==1){
                                                this.$set(this.tableList[i], "evaluation1", res.rows[k].expertEvaluationDescription);
                                            }else if(j==2){
                                                this.$set(this.tableList[i], "evaluation2", res.rows[k].expertEvaluationDescription);
                                            }else if(j==3){
                                                this.$set(this.tableList[i], "evaluation3", res.rows[k].expertEvaluationDescription);
                                            }
                                            
                                        }
                                    }

                                }
                            }


                        })

                        this.loading = false;
                    })
                })
            })
        },

        goAdd() {
            this.active = 1
        },
        goDetail() {
            this.active = 2
        },
        del(row) {

        }


    }
};
</script>
  

<style lang="scss" scoped>
.f1 {
    width: 100%;

    display: flex;
    justify-content: right;

    button {
        background-color: white;
        color: rgb(20, 146, 255);
        border: 1px solid rgb(20, 146, 255);
        width: 10%;
        margin-right: 1%;
        margin-bottom: 2rem;
        height: 3.5rem;
        font-size: 1.5rem;
        border-radius: 1rem;
    }
}

.f2 {
    width: 100%;

    .f21 {

        color: rgb(85, 85, 85);
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }

    .f22 {
        text-indent: 2rem;
        font-size: 1.3rem;
    }

}

.f3 {
    width: 100%;
    margin-top: 3rem;

    .f31 {
        color: rgb(85, 85, 85);
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 2rem;
    }



}
</style>