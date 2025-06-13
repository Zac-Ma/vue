<template>
    <div class="main">
        <div class="f1">
            <!-- <el-input v-model="topicTitle" :readonly="true" style="width: 50%;"></el-input> -->
            <span>{{ topicTitle }}</span>
        </div>

        <div class="f2">
            <el-input v-model="answer" type="textarea" :rows="3" placeholder="此处为回答区域" style="width: 50%;"
                @change="answerTopic()" :disabled="submit"></el-input>
        </div>


    </div>
</template>

<script>
import { getInfo } from '@/api/login'
import Cookies from 'js-cookie'
import { addQuestionnaireTopicOptionAnswer, updateQuestionnaireTopicOptionAnswer, listQuestionnaireTopicOptionAnswer } from '@/api/menhu/questionnaire'
export default {
    data() {
        return {
            topicTitle: '',
            orderid: 1,
            answer: '',
            answerArr: [],
            userId:null,
        }
    },
    props: {
        id: Number,
        topicContent: String,
        orderId: Number,
        pageNum: Number,
        pageSize: Number,
        submit: Boolean
    },

    methods: {
        timestampToTime(timestamp) {
            var date = new Date(timestamp);
            var Y = date.getFullYear() + '-';
            var M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-';
            var D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate()) + ' ';
            var h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':';
            var m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':';
            var s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
            return Y + M + D + h + m + s;
        },

        //用户答题
        answerTopic() {
            //判断回答是否已存在
            let flag = false
            let id
            for (let i = 0; i < this.answerArr.length; i++) {
                if (this.answerArr[i].topicId == this.id) {
                    flag = true
                    id = this.answerArr[i].id
                }
            }
            if (flag == false) {
                let params = {
                    questionnaireId: this.$route.query.id,
                    topicId: this.id,
                    optionId: null,
                    optionContent: this.answer,
                    createBy: Cookies.get("userId"),
                    createTime: this.timestampToTime(new Date().getTime()),
                }
                addQuestionnaireTopicOptionAnswer(params)
            } else if (flag == true) {
                let params = {
                    id: id,
                    questionnaireId: this.$route.query.id,
                    topicId: this.id,
                    optionId: null,
                    optionContent: this.answer,
                    createBy: Cookies.get("userId"),
                    createTime: this.timestampToTime(new Date().getTime()),
                }
                updateQuestionnaireTopicOptionAnswer(params)
            }

        }
    },
    mounted() {
        this.topicTitle = this.topicContent

        //回显用户回答
        getInfo().then(res => {
            this.userId = res.user.userId
            return listQuestionnaireTopicOptionAnswer({ pageSize: 1000, questionnaireId: this.$route.query.id, createBy: Cookies.get("userId") })

        }).then(res => {
            this.answerArr = res.rows

            for (let i = 0; i < this.answerArr.length; i++) {
                if (this.answerArr[i].topicId == this.id) {
                    this.answer = this.answerArr[i].optionContent
                }
            }
        })
    }
}
</script>

<style lang="scss" scoped>
.main {
    margin: 2rem 3rem;

    .f1 {
        display: flex;

        span {
            font-size: 1.5rem;
        }
    }

    .f2 {
        margin: 2rem 0;
    }


}
</style>