<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="topicTitle" :readonly="true" style="width: 50%;"></el-input>
            <div class="cz">
                <el-input v-model="score" placeholder="填写分值或权重" @change="updateTopicScore()"></el-input>
            </div>
        </div>

        <div class="f2">
            <el-input v-model="answer" type="textarea" :rows="3" placeholder="此处为回答区域" style="width: 50%;" :readonly="true"></el-input>
        </div>


    </div>
</template>

<script>
import { addQuestionnaireTopicScore } from "@/api/questionnaire/questionnaireTopicScore";
export default {
    data() {
        return {
            topicTitle: '',
            orderid:1,
            score:0,
            answer:''
        }
    },
    props: {
        id: Number,
        topicContent: String,
        orderId:Number,
        answerArr: Array,
        userAnswerArr: Array,
        scoreArr: Array,
    },

    methods: {
        //修改用户得分
        updateTopicScore() {
            let params = {
                answerBy: this.$route.query.uid,
                questionnaireId: this.$route.query.id,
                topicId: this.id,
                score: this.score,
            }
            addQuestionnaireTopicScore(params).then(res => {
                if (res.code = 200) {
                    this.$emit('searchScoreArr') 
                }
            })
        },

    },
    mounted() {
        this.topicTitle = this.topicContent

        //回显用户答案
        for (let i = 0; i < this.userAnswerArr.length; i++) {
            if (this.userAnswerArr[i].topicId == this.id) {
                this.answer = this.userAnswerArr[i].optionContent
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

    .f2 {
        margin: 2rem 0;
    }


}
</style>