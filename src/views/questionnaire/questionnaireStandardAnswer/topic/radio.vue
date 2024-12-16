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
                <el-radio-group v-model="radio" v-for="(item, i) in optionsArr" :key="item.id" class="radiogroup">
                    <el-radio :label="i" style="width: calc(50% - 4rem);">{{ item.optionContent }}</el-radio>
                    <el-input v-model="scoreArr[i].score" placeholder="填写分值或权重" style="width: 10rem;margin-left: 5rem;"
                        @change="updateOptionScore(scoreArr[i])"></el-input>
                </el-radio-group>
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
            radio: null
        }
    },
    props: {
        id: Number,
        topicContent: String,
        orderId: Number,
        answerArr: Array
    },
    // watch: {
    //     radio: {
    //         handler(newRadio, oldRadio) {
    //             //已有选项时,改变选项交换两者的分数
    //             if (oldRadio != null) {
    //                 let temp = this.scoreArr[oldRadio].score
    //                 updateQuestionnaireStandardAnswer({ id: this.scoreArr[oldRadio].id, score: 0, }).then(res => {
    //                     if (res.code == 200) {
    //                         this.scoreArr[oldRadio].score = 0
    //                         updateQuestionnaireStandardAnswer({ id: this.scoreArr[newRadio].id, score: temp, }).then(res => {
    //                             if (res.code == 200) {
    //                                 this.scoreArr[newRadio].score = temp
    //                             }
    //                         })
    //                     }

    //                 })
    //             } else {
    //                 updateQuestionnaireStandardAnswer({ id: this.scoreArr[newRadio].id, score: this.score.score, }).then(res => {
    //                     if (res.code == 200) {
    //                         this.scoreArr[newRadio].score = this.score.score
    //                     }
    //                 })
    //             }
    //         },
    //     }
    // },

//     watch: { // watch 是一个对象，用于定义响应式数据的变化监听
//     radio: { // radio 是被监听的属性
//         handler(newRadio, oldRadio) { // handler 是当 radio 属性变化时执行的函数，接收新值 newRadio 和旧值 oldRadio 作为参数
//             console.log('newRadio, oldRadio:'+newRadio+' '+oldRadio)
//             // 已有选项时,改变选项交换两者的分数
//             if (oldRadio != null) { // 如果之前有选中的选项（即 oldRadio 不为 null）
//                 let temp = this.scoreArr[oldRadio].score; // 将原来选中选项的分数存储到临时变量 temp 中
//                 // updateQuestionnaireStandardAnswer({ // 调用 updateQuestionnaireStandardAnswer 函数，将原来选中选项的分数设置为 0
//                 //     id: this.scoreArr[oldRadio].id,
//                 //     score: 0,
//                 // }).then(res => { // 处理异步操作的结果
//                 //     if (res.code == 200) { // 如果操作成功（HTTP 状态码为 200）
//                 //         this.scoreArr[oldRadio].score = 0; // 在本地更新原来选中选项的分数为 0
//                 //         updateQuestionnaireStandardAnswer({ // 调用 updateQuestionnaireStandardAnswer 函数，将新选中选项的分数设置为原来选项的分数
//                 //             id: this.scoreArr[newRadio].id,
//                 //             score: temp,
//                 //         }).then(res => { // 处理异步操作的结果
//                 //             if (res.code == 200) { // 如果操作成功
//                 //                 this.scoreArr[newRadio].score = temp; // 在本地更新新选中选项的分数为原来的分数
//                 //             }
//                 //         });
//                 //     }
//                 // });
//                 console.log('temp: '+temp)
//                 updateQuestionnaireStandardAnswer({ // 调用 updateQuestionnaireStandardAnswer 函数，将新选中选项的分数设置为原来选项的分数
//                             id: this.scoreArr[newRadio].id,
//                             score: this.score.score,
//                         }).then(res => { // 处理异步操作的结果
//                             if (res.code == 200) { // 如果操作成功
//                                 this.scoreArr[newRadio].score = this.score.score; // 在本地更新新选中选项的分数为原来的分数
//                             }
//                         });
//             } else { // 如果之前没有选中的选项（即 oldRadio 为 null）
//                 updateQuestionnaireStandardAnswer({ // 调用 updateQuestionnaireStandardAnswer 函数，将新选中选项的分数设置为当前分数
//                     id: this.scoreArr[newRadio].id,
//                     score: this.score.score,
//                 }).then(res => { // 处理异步操作的结果
//                     if (res.code == 200) { // 如果操作成功
//                         this.scoreArr[newRadio].score = this.score.score; // 在本地更新新选中选项的分数为当前的分数
//                     }
//                 });
//             }
//         },
//     }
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
        // updateOptionScore(scoreObject) {
        //     console.log(scoreObject.score)
        //     console.log('this.scoreArr.length: '+this.scoreArr.length)
        //     let count = 0
        //     for (let i = 0; i < this.scoreArr.length; i++) {
        //         if (this.scoreArr[i].score > 0) count++
        //     }
        //     console.log('count: '+count)
        //     if (count <= 1 && scoreObject.score >= 0) {
        //         let params = {
        //             id: scoreObject.id,
        //             score: scoreObject.score,
        //         }
        //         updateQuestionnaireStandardAnswer(params).then(res => {
        //             if (res.code == 200) {
        //                 //回显正确选项
        //                 for (let i = 0; i < this.scoreArr.length; i++) {
        //                     if (this.scoreArr[i].score > 0) {
        //                         this.radio = i
        //                     }
        //                 }
        //             }

        //         })
        //     } else if (count == 2 && scoreObject.score >= 0) {
        //         for (let i = 0; i < this.scoreArr.length; i++) {
        //             if (scoreObject != this.scoreArr[i] && this.scoreArr[i].score != 0) {
        //                 updateQuestionnaireStandardAnswer({
        //                     id: this.scoreArr[i].id,
        //                     score: 0,
        //                 }).then(res => {
        //                     if (res.code == 200) this.scoreArr[i].score = 0
        //                 })
        //             }
        //         }
        //         let params = {
        //             id: scoreObject.id,
        //             score: scoreObject.score,
        //         }
        //         updateQuestionnaireStandardAnswer(params).then(res => {
        //             if (res.code == 200) {
        //                 //回显正确选项
        //                 for (let i = 0; i < this.scoreArr.length; i++) {
        //                     if (this.scoreArr[i].score > 0) {
        //                         this.radio = i
        //                     }
        //                 }
        //             }

        //         })
        //     }

        // },

         //修改题目选项分数
        updateOptionScore(scoreObject) { // 定义一个名为 updateOptionScore 的方法，接收一个参数 scoreObject
              let count = 0; // 初始化计数器 count 为 0，用于统计分数大于 0 的选项数量
            for (let i = 0; i < this.scoreArr.length; i++) { // 遍历 this.scoreArr 数组，这个数组应该包含了所有选项的分数信息
                console.log('this.scoreArr[i].score: '+this.scoreArr[i].score)
                if (this.scoreArr[i].score > 0) count++; // 如果当前遍历到的选项分数大于 0，则计数器 count 加 1
                console.log('count: '+count)
            }
            if (count <= 1 && scoreObject.score >= 0) { // 如果分数大于 0 的选项数量小于等于 1，并且传入的 scoreObject 的分数大于等于 0
                 let params = { // 创建一个包含 id 和 score 的对象 params，用于更新标准答案
                    id: scoreObject.id,
                    score: scoreObject.score,
                };
                updateQuestionnaireStandardAnswer(params).then(res => { // 调用 updateQuestionnaireStandardAnswer 函数更新标准答案，并处理返回结果
                    if (res.code == 200) { // 如果返回结果的 code 是 200，表示成功
                        // 回显正确选项
                        for (let i = 0; i < this.scoreArr.length; i++) { // 再次遍历 this.scoreArr 数组
                            if (this.scoreArr[i].score > 0) { // 如果当前选项的分数大于 0
                                this.radio = i; // 设置 this.radio 为当前索引，可能是用来标记或显示正确的选项
                            }
                        }
                    }
                });
            } else if (count > 1 && scoreObject.score >= 0) { // 如果分数大于 0 的选项数量等于 2，并且传入的 scoreObject 的分数大于等于 0
                //  for (let i = 0; i < this.scoreArr.length; i++) { // 遍历 this.scoreArr 数组
                //     if (scoreObject != this.scoreArr[i] && this.scoreArr[i].score != 0) { // 如果当前选项不是传入的 scoreObject 且分数不为 0
                //         updateQuestionnaireStandardAnswer({ // 调用 updateQuestionnaireStandardAnswer 函数将其他非零分数的选项分数设置为 0
                //             id: this.scoreArr[i].id,
                //             score: 0,
                //         }).then(res => { // 处理返回结果
                //             if (res.code == 200) this.scoreArr[i].score = 0; // 如果返回结果的 code 是 200，表示成功，将当前选项的分数设置为 0
                //         });
                //     }
                // }
                 let params = { // 创建一个包含 id 和 score 的对象 params，用于更新标准答案
                    id: scoreObject.id,
                    score: scoreObject.score,
                };
                updateQuestionnaireStandardAnswer(params).then(res => { // 调用 updateQuestionnaireStandardAnswer 函数更新标准答案，并处理返回结果
                    if (res.code == 200) { // 如果返回结果的 code 是 200，表示成功
                        // 回显正确选项
                        for (let i = 0; i < this.scoreArr.length; i++) { // 再次遍历 this.scoreArr 数组
                            if (this.scoreArr[i].score > 0) { // 如果当前选项的分数大于 0
                                this.radio = i; // 设置 this.radio 为当前索引，可能是用来标记或显示正确的选项
                            }
                        }
                    }
                });
            }
        },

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
        //加载本题选项的数据
        for (let i = 0; i < this.answerArr.length; i++) {
            if (this.answerArr[i].topicId == this.id && this.answerArr[i].optionId != null) {
                this.scoreArr.push(this.answerArr[i])

            }
        }
        //回显正确选项
        for (let i = 0; i < this.scoreArr.length; i++) {
            if (this.scoreArr[i].score > 0) {
                this.radio = i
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
    //         .radiogroup {
    //             width: 60%;
    //             display: flex;
    //             justify-content: space-between;
    //             align-items: center;
    //         }
    //     }
    // }

}


::v-deep .el-radio {
    display: block;
    margin: 1rem 2rem;
}

::v-deep .el-radio-group {
    display: flex
}

::v-deep .el-radio__label {
    text-overflow: ellipsis;
    white-space: normal;
    vertical-align: middle;
    display: inline-block;
    line-height: 18px;
    word-break: break-all;
}
</style>