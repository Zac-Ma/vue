<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="groupTitle" :readonly="true" style="width: 50%;"></el-input>
            <div class="cz">
                <el-input v-model="score" :readonly="true"></el-input>
            </div>
        </div>


        <div v-for="(item, i) in topicArr" :key="item.id">
            <div v-if="item.topicType == 1">
                <radio :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0"
                    :id="item.id" :orderId="item.orderId" :answerArr="answerArr" :userAnswerArr="userAnswerArr"
                    :scoreArr="scoreArr">
                </radio>
            </div>
            <div v-else-if="item.topicType == 2">
                <checkbox :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0"
                    :id="item.id" :orderId="item.orderId" :answerArr="answerArr" :userAnswerArr="userAnswerArr"
                    :scoreArr="scoreArr">
                </checkbox>
            </div>
            <div v-else-if="item.topicType == 3">
                <single :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0"
                    :id="item.id" :orderId="item.orderId" :answerArr="answerArr" :userAnswerArr="userAnswerArr"
                    :scoreArr="scoreArr" @searchScoreArr="searchScoreArr">
                </single>
            </div>
            <div v-else-if="item.topicType == 4">
                <multiple :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0"
                    :id="item.id" :orderId="item.orderId" :answerArr="answerArr" :userAnswerArr="userAnswerArr"
                    :scoreArr="scoreArr" @searchScoreArr="searchScoreArr">
                </multiple>
            </div>
            <div v-else-if="item.topicType == 5">
                <group :topicContent="item.topicContent" v-if="userAnswerArr.length > 0 && scoreArr.length > 0"
                    :topicType="topicType" :groupId="item.id" :orderId="item.orderId" :answerArr="answerArr"
                    :userAnswerArr="userAnswerArr" :scoreArr="scoreArr" @searchScoreArr="searchScoreArr">
                </group>
            </div>
        </div>




    </div>
</template>

<script>
import { listQuestionnaire_topic, listQuestionnaire_topicScore } from "@/api/questionnaire/questionnaireTopicScore";
import radio from '@/views/questionnaire/questionnaireTopicScore/topic/radio'
import checkbox from '@/views/questionnaire/questionnaireTopicScore/topic/checkbox'
import single from '@/views/questionnaire/questionnaireTopicScore/topic/single'
import multiple from '@/views/questionnaire/questionnaireTopicScore/topic/multiple'
import group from '@/views/questionnaire/questionnaireTopicScore/topic/group'
export default {
    name: "group",
    components: { radio, checkbox, single, multiple, group },
    data() {
        return {
            groupTitle: '',
            id: 1,
            orderid: 1,
            topicArr: [],
            score: 0,
        }
    },
    props: {
        groupId: Number,
        topicType: String,
        topicContent: String,
        orderId: Number,
        answerArr: Array,
        userAnswerArr: Array,
        scoreArr: Array,
    },

    watch: {
        scoreArr: {
            handler(val) {
                //回显用户得分
                for (let i = 0; i < this.scoreArr.length; i++) {
                    if (this.scoreArr[i].id == this.groupId) {
                        this.score = this.scoreArr[i].score
                    }
                }
            }
        }
    },

    methods: {
        //查询题目列表
        searchTopic() {
            let params = {
                questionnaireId: this.$route.query.id,
                pageSize: 1000,
                createBy: this.$route.query.uid
            }
            listQuestionnaire_topic(params).then(res => {
                //找当前最大的id和orderId
                for (let i = 0; i < res.rows.length; i++) {
                    if (res.rows[i].id > this.id) {
                        this.id = res.rows[i].id
                    }
                    if (res.rows[i].orderId > this.orderid) {
                        this.orderid = res.rows[i].orderId
                    }
                }

                this.topicArr.splice(0)
                for (let i = 0; i < res.rows.length; i++) {
                    if (res.rows[i].sumTopicId == this.groupId) {
                        this.topicArr.push(res.rows[i])
                    }
                }

                //排序
                this.topicArr.sort((a, b) => {
                    return (a.orderId - b.orderId)
                })


            })

        },

        //查用户得分
        searchScoreArr() {
            this.$emit('searchScoreArr')
        },


    },

    mounted() {
        this.groupTitle = this.topicContent

        this.searchTopic()


        //回显用户得分
        for (let i = 0; i < this.scoreArr.length; i++) {
            if (this.scoreArr[i].id == this.groupId) {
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



}
</style>