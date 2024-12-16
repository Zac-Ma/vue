<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="topicTitle" :readonly="true" style="width: 50%;"></el-input>
            <div class="cz">
                <el-input v-model="score" :readonly="true"></el-input>
            </div>


        </div>

        <div class="f2">
            <div class="xx">
                <el-checkbox-group v-model="checkList" v-for="(item, i) in optionsArr" :key="item.id" class="checkboxgroup" disabled>
                    <el-checkbox :label="item.id" style="width: calc(50% - 4rem);">{{ item.optionContent }}</el-checkbox>
                    <!-- <el-input v-model="scoreArr[i].score" placeholder="填写分值或权重" style="width: 10rem;margin-left: 5rem;"
                        @change="updateOptionScore(scoreArr[i])"></el-input> -->
                </el-checkbox-group>
            </div>
        </div>


    </div>
</template>

<script>
import { getTopicOption } from "@/api/questionnaire/questionnaireTopicScore";
export default {
    data() {
        return {
            topicTitle: '',
            optionsId: 1,
            orderid: 1,
            score: 0,
            optionsArr: [],
            checkList: []
        }
    },
    props: {
        id: Number,
        topicContent: String,
        orderId: Number,
        answerArr: Array,
        userAnswerArr: Array,
        scoreArr: Array,
    },

    methods: {
        //查询题目选项列表
        searchTopicOptions() {
            let params = {
                questionnaireId: this.$route.query.id,
                topicId: this.id,
                pageSize: 1000
            }
            getTopicOption(params).then(res => {
                //找当前最大的id和orderId
                for (let i = 0; i < res.rows.length; i++) {
                    if (res.rows[i].id > this.optionsId) {
                        this.optionsId = res.rows[i].id
                    }
                    if (res.rows[i].orderId > this.orderid) {
                        this.orderid = res.rows[i].orderId
                    }
                }

                this.optionsArr = res.rows

                //排序
                this.optionsArr.sort((a, b) => {
                    return (a.orderId - b.orderId)
                })
            })
        },

  
    },
    mounted() {
        this.topicTitle = this.topicContent

        this.searchTopicOptions()

        //回显用户选项
        for (let i = 0; i < this.userAnswerArr.length; i++) {
            if (this.userAnswerArr[i].topicId == this.id && this.userAnswerArr[i].optionId != null) {
                this.checkList.push(this.userAnswerArr[i].optionId) 
            }
        }

        //回显用户得分
        for (let i = 0; i < this.scoreArr.length; i++) {
            if (this.scoreArr[i].id == this.id) {
                this.score = this.scoreArr[i].score
            }
        }
    }
}
</script>

<style lang="scss" scoped>
.main {
    margin: 2rem 3rem;

    .f1 {
        display: flex;

        .cz {
            width: 10rem;
            margin-left: 5rem;

            img {
                width: 3rem;

            }
        }
    }

    // .f2 {
    //     .xx {
    //         .checkboxgroup {
    //             width: 60%;
    //             display: flex;
    //             justify-content: space-between;
    //             align-items: center;
    //         }
    //     }


    // }

}


::v-deep .el-checkbox {
    display: block;
    margin: 1rem 2rem;
}

::v-deep .el-checkbox-group {
    display: flex
}


::v-deep .el-checkbox__label {
    text-overflow: ellipsis;
    white-space: normal;
    vertical-align: middle;
    display: inline-block;
    line-height: 18px;
    word-break:break-all;
}


//选项禁用状态颜色
::v-deep .el-checkbox__input.is-checked + .el-checkbox__label{
    color: #1890ff !important;
}
::v-deep .el-checkbox__input.is-checked .el-checkbox__inner{
    border-color: #1890ff !important;
}
::v-deep .el-checkbox__input.is-disabled.is-checked .el-checkbox__inner::after{
    border-color: #1890ff !important;
}
</style>