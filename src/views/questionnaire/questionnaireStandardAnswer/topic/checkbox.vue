<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="topicTitle" :readonly="true" style="width: 50%;"></el-input>
            <div class="cz">
                <el-input v-model="score.score" placeholder="填写分值或权重" @change="updateTopicScore(score)"></el-input>
            </div>


        </div>

        <div class="f2">
            <div class="xx">
                <el-checkbox-group v-model="checkList" v-for="(item, i) in optionsArr" :key="item.id" class="checkboxgroup">
                    <el-checkbox :label="i" style="width: calc(50% - 4rem);">{{ item.optionContent }}</el-checkbox>
                    <el-input v-model="scoreArr[i].score" placeholder="填写分值或权重" style="width: 10rem;margin-left: 5rem;"
                        @change="updateOptionScore(scoreArr[i])"></el-input>
                </el-checkbox-group>
            </div>
        </div>


    </div>
</template>

<script>
import { getTopicOption, updateQuestionnaireStandardAnswer } from "@/api/questionnaire/questionnaireStandardAnswer";
export default {
    data() {
        return {
            topicTitle: '',
            optionsId: 1,
            orderid: 1,
            score: 0,
            scoreArr: [],
            optionsArr: [],
            checkList: []
        }
    },
    props: {
        id: Number,
        topicContent: String,
        orderId: Number,
        answerArr: Array
    },

    // watch: {
    //     checkList: {
    //         handler(newRadio, oldRadio) {
    //             for (let i = 0; i < this.scoreArr.length; i++) {
    //                 if (this.checkList.includes(i)) {
    //                     updateQuestionnaireStandardAnswer({ id: this.scoreArr[i].id, score: this.score.score / this.checkList.length, }).then(res => {
    //                         if (res.code == 200) {
    //                             this.scoreArr[i].score = this.score.score / this.checkList.length
    //                         }
    //                     })
    //                 }else{
    //                     updateQuestionnaireStandardAnswer({ id: this.scoreArr[i].id, score: 0 }).then(res => {
    //                         if (res.code == 200) {
    //                             this.scoreArr[i].score = 0
    //                         }
    //                     })
    //                 }

    //             }
    //         },
    //     },
    //     deep: true
    // },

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

        //修改题目分数
        updateTopicScore(scoreObject) {
            let params = {
                id: scoreObject.id,
                score: scoreObject.score,
            }
            updateQuestionnaireStandardAnswer(params)
        },

        //修改题目选项分数
        updateOptionScore(scoreObject) {
            let params = {
                id: scoreObject.id,
                score: scoreObject.score,
            }
            updateQuestionnaireStandardAnswer(params).then(res => {
                if (res.code == 200) {
                    //回显正确选项
                    this.checkList.splice(0)
                    for (let i = 0; i < this.scoreArr.length; i++) {
                        if (this.scoreArr[i].score > 0) {
                            this.checkList.push(i)
                        }
                    }
                }
            })
        }
    },
    mounted() {
        this.topicTitle = this.topicContent

        this.searchTopicOptions()

        //加载本题数据
        for (let i = 0; i < this.answerArr.length; i++) {
            if (this.answerArr[i].topicId == this.id && this.answerArr[i].optionId == null) {
                this.score = this.answerArr[i]
            }
        }
        //加载本题的数据
        for (let i = 0; i < this.answerArr.length; i++) {
            if (this.answerArr[i].topicId == this.id && this.answerArr[i].optionId != null) {
                this.scoreArr.push(this.answerArr[i])
            }
        }
        //回显正确选项
        for (let i = 0; i < this.scoreArr.length; i++) {
            if (this.scoreArr[i].score > 0) {
                this.checkList.push(i)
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
</style>