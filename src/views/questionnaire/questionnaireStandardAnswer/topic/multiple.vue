<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="topicTitle" :readonly="true" style="width: 50%;"></el-input>
            <div class="cz">
                <el-input v-model="score.score" placeholder="填写分值或权重" @change="updateTopicScore(score)"></el-input>
            </div>
        </div>

        <div class="f2">
            <el-input v-model="answer" type="textarea" :rows="3" placeholder="此处为回答区域" style="width: 50%;" @change="updateTopicContent(score)"></el-input>
        </div>


    </div>
</template>

<script>
import { updateQuestionnaireStandardAnswer } from "@/api/questionnaire/questionnaireStandardAnswer";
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
        answerArr: Array
    },

    methods: {
        //修改题目分数
        updateTopicScore(scoreObject) {
            let params = {
                id: scoreObject.id,
                score: scoreObject.score,
            }
            updateQuestionnaireStandardAnswer(params)
        },

        //修改题目答案文字
        updateTopicContent(scoreObject) {
            let params = {
                id: scoreObject.id,
                optionContent: this.answer,
            }
            updateQuestionnaireStandardAnswer(params)
        },
    },
    mounted() {
        this.topicTitle = this.topicContent
        
        //加载本题数据
        for (let i = 0; i < this.answerArr.length; i++) {
            if (this.answerArr[i].topicId == this.id) {
                this.score = this.answerArr[i]

                this.answer = this.answerArr[i].optionContent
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