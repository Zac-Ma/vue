<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="groupTitle" placeholder="请输入分组标题" style="width: 50%;"
                @change="updateTopicContent(groupTitle)"></el-input>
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


        <div v-for="(item, i) in topicArr" :key="item.id">
            <div v-if="item.topicType == 1">
                <radio :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" @delTopic="delTopic"
                    @topTopic="topTopic" @bottomTopic="bottomTopic"></radio>
            </div>
            <div v-else-if="item.topicType == 2">
                <checkbox :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" @delTopic="delTopic"
                    @topTopic="topTopic" @bottomTopic="bottomTopic"></checkbox>
            </div>
            <div v-else-if="item.topicType == 3">
                <single :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" @delTopic="delTopic"
                    @topTopic="topTopic" @bottomTopic="bottomTopic"></single>
            </div>
            <div v-else-if="item.topicType == 4">
                <multiple :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" @delTopic="delTopic"
                    @topTopic="topTopic" @bottomTopic="bottomTopic"></multiple>
            </div>
            <div v-else-if="item.topicType == 5">
                <group :topicContent="item.topicContent" :topicType="topicType" :groupId="item.id" :orderId="item.orderId"
                    @delTopic="delTopic" @topTopic="topTopic" @bottomTopic="bottomTopic"></group>
            </div>
        </div>




    </div>
</template>

<script>
import { listQuestionnaire_topic, addQuestionnaire_topic, delQuestionnaire_topic, updateQuestionnaire_topic, addQuestionnaireStandardAnswer, delTopicAnswer } from "@/api/questionnaire/questionnaire_topic";
import radio from '@/views/questionnaire/questionnaire_topic/topic/radio'
import checkbox from '@/views/questionnaire/questionnaire_topic/topic/checkbox'
import single from '@/views/questionnaire/questionnaire_topic/topic/single'
import multiple from '@/views/questionnaire/questionnaire_topic/topic/multiple'
import group from '@/views/questionnaire/questionnaire_topic/topic/group'
export default {
    name: "group",
    dicts: ['questionnaire_option_type'],
    components: { radio, checkbox, single, multiple, group },
    data() {
        return {
            groupTitle: '',
            id: 1,
            orderid: 1,
            topicArr: [],

        }
    },
    props: {
        groupId: Number,
        topicType: String,
        topicContent: String,
        orderId: Number,
    },

    methods: {
        add() {
            let params = {
                questionnaireId: this.$route.query.id,
                topicContent: null,
                topicType: this.topicType,
                sumTopicId: this.groupId,
                orderId: this.orderid,
            }
            addQuestionnaire_topic(params).then(res => {

                if (res.code == 200) {
                    this.searchTopic()
                    this.id++
                    this.orderid++

                    //新增一个空答案,为了标准答案页的修改
                    let params = {
                        questionnaireId: this.$route.query.id,
                        topicId: res.data.id,//问卷题目编码
                    }
                    addQuestionnaireStandardAnswer(params)
                }
            })
        },
        del() {
            this.$emit("delTopic", this.groupId)
        },
        top() {
            this.$emit("topTopic", this.orderId, this.groupId)
        },
        bottom() {
            this.$emit("bottomTopic", this.orderId, this.groupId)
        },



        //子组件删除
        delTopic(i) {
            delQuestionnaire_topic(i).then(res => {
                if (res.code == 200) {
                    this.searchTopic()

                    //删除对应题目的答案
                    // delTopicAnswer(res.data.id[0])
                }
            })
        },

        //子组件上升
        topTopic(i, id) {
            // let index = this.topicArr.findIndex(item => item.orderId === i)
            // if (index != 0) {
            //   this.topicArr[index] = this.topicArr.splice(index - 1, 1, this.topicArr[index])[0]
            // }
            //判断是否在最上方
            let isTop = true
            for (let x = 0; x < this.topicArr.length; x++) {
                if (this.topicArr[x].orderId < i) isTop = false
            }
            //不在最上方就上升
            if (isTop == false) {
                //先找所有在它上面的
                let topArr = []
                for (let x = 0; x < this.topicArr.length; x++) {
                    if (this.topicArr[x].orderId < i) {
                        topArr.push(this.topicArr[x])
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
                    orderId: nearTopic.orderId,
                }
                updateQuestionnaire_topic(params).then(res => {
                    if (res.code == 200) {
                        params = {
                            questionnaireId: this.$route.query.id,
                            id: nearTopic.id,
                            orderId: temp
                        }
                        updateQuestionnaire_topic(params).then(res => {
                            if (res.code == 200) {
                                this.searchTopic()
                            }

                        })
                    }
                })

            }


        },
        //子组件下降
        bottomTopic(i, id) {
            // let index = this.topicArr.findIndex(item => item.orderId === i)
            // if (index != this.topicArr.length - 1) {
            //   this.topicArr[index] = this.topicArr.splice(index + 1, 1, this.topicArr[index])[0];
            // }
            //判断是否在最下方
            let isBottom = true
            for (let x = 0; x < this.topicArr.length; x++) {
                if (this.topicArr[x].orderId > i) isBottom = false
            }
            //不在最下方就下降
            if (isBottom == false) {
                //先找所有在它下面的
                let bottomArr = []
                for (let x = 0; x < this.topicArr.length; x++) {
                    if (this.topicArr[x].orderId > i) {
                        bottomArr.push(this.topicArr[x])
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
                    orderId: nearTopic.orderId,
                }
                updateQuestionnaire_topic(params).then(res => {
                    if (res.code == 200) {
                        params = {
                            questionnaireId: this.$route.query.id,
                            id: nearTopic.id,
                            orderId: temp
                        }
                        updateQuestionnaire_topic(params).then(res => {
                            if (res.code == 200) {
                                this.searchTopic()
                            }

                        })
                    }
                })

            }
        },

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

        //修改题目内容
        updateTopicContent(topicContent) {
            let params = {
                questionnaireId: this.$route.query.id,
                id: this.groupId,
                topicContent: topicContent,
            }
            updateQuestionnaire_topic(params)
        }


    },

    mounted() {
        this.groupTitle = this.topicContent

        this.searchTopic()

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



}
</style>