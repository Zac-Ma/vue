<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="topicTitle" placeholder="请输入单选题题目" style="width: 50%;"
                @change="updateTopicContent(topicTitle)"></el-input>
            <div class="cz">
                <!-- <img src="@/assets/img/jia.png" alt="" @click="add">
                <img src="@/assets/img/jian.png" alt="" @click="del">
                <img src="@/assets/img/shang.png" alt="" @click="top">
                <img src="@/assets/img/xia.png" alt="" @click="bottom"> -->
                <div @click="add"><i class="el-icon-plus" style="font-size: 1.5rem;color: #1890ff;"></i><span>新增</span></div>
                <div @click="del"><i class="el-icon-minus" style="font-size: 1.5rem;color: #1890ff;"></i><span>删除</span></div>
                <div @click="top"><i class="el-icon-top" style="font-size: 1.5rem;color: #1890ff;"></i><span>上移</span></div>
                <div @click="bottom"><i class="el-icon-bottom" style="font-size: 1.5rem;color: #1890ff;"></i><span>下移</span></div>

            </div>


        </div>
        <div v-for="item in optionsArr" :key="item.id" class="f2">
            <div class="xx">
                <img src="@/assets/img/radio.png" alt="">
                <el-input v-model="item.optionContent" placeholder="请输入选项"
                    @change="updateOptionContent(item.optionContent, item.id)"></el-input>
            </div>
            <div class="cz">
                <!-- <img src="@/assets/img/jian.png" alt="" @click="optionsDel(item.id)">
                <img src="@/assets/img/shang.png" alt="" @click="optionsTop(item.orderId, item.id)">
                <img src="@/assets/img/xia.png" alt="" @click="optionsBottom(item.orderId, item.id)"> -->
                <div  style="cursor:default;"><i class="el-icon-plus" style="font-size: 1.5rem;color: #c5c5c5;"></i><span style="color: #c5c5c5;">新增</span></div>
                <div @click="optionsDel(item.id)"><i class="el-icon-minus" style="font-size: 1.5rem;color: #1890ff;"></i><span>删除</span></div>
                <div @click="optionsTop(item.orderId, item.id)"><i class="el-icon-top" style="font-size: 1.5rem;color: #1890ff;"></i><span>上移</span></div>
                <div @click="optionsBottom(item.orderId, item.id)"><i class="el-icon-bottom" style="font-size: 1.5rem;color: #1890ff;"></i><span>下移</span></div>
            </div>
        </div>


    </div>
</template>

<script>
import { getTopicOption, addQuestionnaireTopicOption, delQuestionnaireTopicOption, updateQuestionnaireTopicOption, updateQuestionnaire_topic, addQuestionnaireStandardAnswer, delTopicOptionAnswer } from "@/api/questionnaire/questionnaire_topic";
export default {
    data() {
        return {
            topicTitle: '',
            optionsId: 1,
            orderid: 1,
            optionsArr: [],

        }
    },
    props: {
        id: Number,
        topicContent: String,
        orderId: Number,
    },

    methods: {
        add() {
            // this.optionsArr.push({ id: this.optionsId, optionContent: null, orderId: this.orderid })
            // this.optionsId++
            // this.orderid++
            let params = {
                questionnaireId: this.$route.query.id,
                topicId: this.id,
                optionContent: null,
                orderId: this.orderid,
            }
            addQuestionnaireTopicOption(params).then(res => {
                if (res.code == 200) {
                    this.searchTopicOptions()
                    this.optionsId++
                    this.orderid++

                    //新增一个空答案,为了标准答案页的修改
                    let params = {
                        questionnaireId: this.$route.query.id,
                        topicId: res.data.topicId,
                        optionId: res.data.id,
                    }
                    addQuestionnaireStandardAnswer(params)
                }
            })
        },
        del() {
            this.$emit("delTopic", this.id)
        },
        top() {
            this.$emit("topTopic", this.orderId, this.id)
        },
        bottom() {
            this.$emit("bottomTopic", this.orderId, this.id)
        },


        optionsDel(i) {
            // this.optionsArr.splice(this.optionsArr.findIndex(item => item.id === i), 1)
            delQuestionnaireTopicOption(i).then(res => {
                if (res.code == 200) {
                    this.searchTopicOptions()

                    //删除对应题目选项的答案
                    // delTopicOptionAnswer(res.data.id[0])
                }
            })
        },
        optionsTop(i, id) {
            // let index = this.optionsArr.findIndex(item => item.orderId === i)
            // if (index != 0) {
            //     this.optionsArr[index] = this.optionsArr.splice(index - 1, 1, this.optionsArr[index])[0]
            // }
            //判断是否在最上方
            let isTop = true
            for (let x = 0; x < this.optionsArr.length; x++) {
                if (this.optionsArr[x].orderId < i) isTop = false
            }
            //不在最上方就上升
            if (isTop == false) {
                //先找所有在它上面的
                let topArr = []
                for (let x = 0; x < this.optionsArr.length; x++) {
                    if (this.optionsArr[x].orderId < i) {
                        topArr.push(this.optionsArr[x])
                    }
                }
                //再找所有在它上面的里最近的
                let nearTopic = topArr[0]
                for (let x = 0; x < topArr.length; x++) {
                    if (topArr[x].orderId > nearTopic.orderId) {
                        nearTopic = topArr[x]
                    }
                }
                //再交换两人的orderId
                let temp = i
                let params = {
                    questionnaireId: this.$route.query.id,
                    id: id,
                    topicId: this.id,
                    orderId: nearTopic.orderId,
                }
                updateQuestionnaireTopicOption(params).then(res => {
                    if (res.code == 200) {
                        params = {
                            questionnaireId: this.$route.query.id,
                            id: nearTopic.id,
                            topicId: this.id,
                            orderId: temp
                        }
                        updateQuestionnaireTopicOption(params).then(res => {
                            if (res.code == 200) {
                                this.searchTopicOptions()
                            }

                        })
                    }
                })

            }
        },
        optionsBottom(i, id) {
            // let index = this.optionsArr.findIndex(item => item.orderId === i)
            // if (index != this.optionsArr.length - 1) {
            //     this.optionsArr[index] = this.optionsArr.splice(index + 1, 1, this.optionsArr[index])[0];
            // }
            //判断是否在最下方
            let isBottom = true
            for (let x = 0; x < this.optionsArr.length; x++) {
                if (this.optionsArr[x].orderId > i) isBottom = false
            }
            //不在最下方就下降
            if (isBottom == false) {
                //先找所有在它下面的
                let bottomArr = []
                for (let x = 0; x < this.optionsArr.length; x++) {
                    if (this.optionsArr[x].orderId > i) {
                        bottomArr.push(this.optionsArr[x])
                    }
                }
                //再找所有在它下面的里最近的
                let nearTopic = bottomArr[0]
                for (let x = 0; x < bottomArr.length; x++) {
                    if (bottomArr[x].orderId < nearTopic.orderId) {
                        nearTopic = bottomArr[x]
                    }
                }
                //再交换两人的orderId
                let temp = i
                let params = {
                    questionnaireId: this.$route.query.id,
                    id: id,
                    topicId: this.id,
                    orderId: nearTopic.orderId,
                }
                updateQuestionnaireTopicOption(params).then(res => {
                    if (res.code == 200) {
                        params = {
                            questionnaireId: this.$route.query.id,
                            id: nearTopic.id,
                            topicId: this.id,
                            orderId: temp
                        }
                        updateQuestionnaireTopicOption(params).then(res => {
                            if (res.code == 200) {
                                this.searchTopicOptions()
                            }

                        })
                    }
                })

            }
        },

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

                // this.optionsArr.splice(0)
                // for (let i = 0; i < res.rows.length; i++) {
                //     if (res.rows[i].topicId == this.id) {
                //         this.optionsArr.push(res.rows[i])
                //     }
                // }
                this.optionsArr = res.rows

                //排序
                this.optionsArr.sort((a, b) => {
                    return (a.orderId - b.orderId)
                })

            })
        },
        //修改选项内容
        updateOptionContent(optionContent, id) {
            let params = {
                id: id,
                questionnaireId: this.$route.query.id,
                topicId: this.id,
                optionContent: optionContent,
            }
            updateQuestionnaireTopicOption(params)
        },
        //修改题目内容
        updateTopicContent(topicContent) {
            let params = {
                questionnaireId: this.$route.query.id,
                id: this.id,
                topicContent: topicContent,
            }
            updateQuestionnaire_topic(params)
        }
    },
    mounted() {
        this.topicTitle = this.topicContent

        this.searchTopicOptions()

    }
}
</script>

<style lang="scss" scoped>
.main {
    margin: 2rem 3rem;

    .f1 {
        display: flex;

        .cz {
            display: flex;
            align-items: center;
            margin-left: 5rem;

            >div{
                cursor: pointer;
                margin-right: 0.8rem;
                margin-left: 2rem;
                >span{
                    font-size: 1.5rem;
                    color: #1890ff;
                }
            }


        }
    }

    .f2 {
        display: flex;

        .xx {
            width: 40%;
            display: flex;
            align-items: center;
            margin-left: 10%;
            margin-top: 5px;

            img {
                width: 2rem;
                height: 2rem;

            }
        }

        .cz {
            display: flex;
            align-items: center;
            margin-left: 5rem;

            >div{
                cursor: pointer;
                margin-right: 0.8rem;
                margin-left: 2rem;
                >span{
                    font-size: 1.5rem;
                    color: #1890ff;
                }
            }
        }
    }

}
</style>