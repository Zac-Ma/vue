<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="groupTitle" :readonly="true" style="width: 50%;"></el-input>
            <div class="cz">
                <el-input v-model="score.score" placeholder="填写分值或权重" @change="updateTopicScore(score)"></el-input>
            </div>
        </div>


        <div v-for="(item, i) in topicArr" :key="item.id">
            <div v-if="item.topicType == 1">
                <radio :topicContent="item.topicContent" v-if="answerArr.length > 0" :id="item.id" :orderId="item.orderId"
                    :answerArr="answerArr"></radio>
            </div>
            <div v-else-if="item.topicType == 2">
                <checkbox :topicContent="item.topicContent" v-if="answerArr.length > 0" :id="item.id" :orderId="item.orderId"
                    :answerArr="answerArr"></checkbox>
            </div>
            <div v-else-if="item.topicType == 3">
                <single :topicContent="item.topicContent" v-if="answerArr.length > 0" :id="item.id" :orderId="item.orderId"
                    :answerArr="answerArr"></single>
            </div>
            <div v-else-if="item.topicType == 4">
                <multiple :topicContent="item.topicContent" v-if="answerArr.length > 0" :id="item.id" :orderId="item.orderId"
                    :answerArr="answerArr"></multiple>
            </div>
            <div v-else-if="item.topicType == 5">
                <group :topicContent="item.topicContent" v-if="answerArr.length > 0" :topicType="topicType" :groupId="item.id"
                    :orderId="item.orderId" :answerArr="answerArr">
                </group>
            </div>
        </div>




    </div>
</template>

<script>
import { listQuestionnaire_topic, updateQuestionnaireStandardAnswer } from "@/api/questionnaire/questionnaireStandardAnswer";
import radio from '@/views/questionnaire/questionnaireStandardAnswer/topic/radio'
import checkbox from '@/views/questionnaire/questionnaireStandardAnswer/topic/checkbox'
import single from '@/views/questionnaire/questionnaireStandardAnswer/topic/single'
import multiple from '@/views/questionnaire/questionnaireStandardAnswer/topic/multiple'
import group from '@/views/questionnaire/questionnaireStandardAnswer/topic/group'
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
        answerArr: Array
    },

    methods: {

        searchTopic() {
            let params = {
                questionnaireId: this.$route.query.id,
                pageSize: 1000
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

        //修改题目分数
        updateTopicScore(scoreObject) {
            console.log(scoreObject.score)
            let params = {
                id: scoreObject.id,
                score: scoreObject.score,
            }
            updateQuestionnaireStandardAnswer(params)
        },

    },

    mounted() {
        this.groupTitle = this.topicContent

        this.searchTopic()

        //加载本题数据
        for (let i = 0; i < this.answerArr.length; i++) {
            if (this.answerArr[i].topicId == this.groupId && this.answerArr[i].optionId == null) {
                this.score = this.answerArr[i]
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



}</style>