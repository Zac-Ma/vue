<template>
    <div class="main">
        <div class="f1">
            <!-- <el-input v-model="topicTitle" :readonly="true" style="width: 50%;"></el-input> -->
            <span>{{ topicTitle }}</span>

        </div>

        <div class="f2">
            <div class="xx">
                <el-checkbox-group v-model="checkList" v-for="(item, i) in optionsArr" :key="item.id"
                    @change="answerTopic(item)" :disabled="submit">
                    <el-checkbox :label="item.id">{{ item.optionContent }}</el-checkbox>

                </el-checkbox-group>
            </div>
        </div>


    </div>
</template>

<script>
import { getInfo } from '@/api/login'
import Cookies from 'js-cookie'
import { getTopicOption, userAnswer, listQuestionnaireTopicOptionAnswer } from '@/api/menhu/questionnaire'
export default {
    data() {
        return {
            topicTitle: '',
            optionsId: 1,
            orderid: 1,
            optionsArr: [],
            checkList: [],
            answerList: [],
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

        //查询题目选项列表
        searchTopicOptions() {
            let params = {
                questionnaireId: this.$route.query.id,
                topicId: this.id,
                pageSize: 100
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

        //用户答题
        answerTopic(item) {
            let params = {
                topicId: item.topicId,
                optionIds: this.checkList,
                createBy: Cookies.get("userId"),
                createTime: this.timestampToTime(new Date().getTime()),
            }
            userAnswer(params).then(res => {

            })
        }

    },
    mounted() {
        this.topicTitle = this.topicContent

        this.searchTopicOptions()


        //回显用户回答
        getInfo().then(res => {
            this.userId = res.user.userId
            return listQuestionnaireTopicOptionAnswer({ pageSize: 1000, questionnaireId: this.$route.query.id, createBy: Cookies.get("userId") })

        }).then(res => {
            this.answerArr = res.rows

            for (let i = 0; i < this.answerArr.length; i++) {
                if (this.answerArr[i].topicId == this.id) {
                    this.answerList.push(this.answerArr[i].optionId)
                }
            }
            this.checkList = this.answerList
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
        .xx {
            margin-top: 0.5%;
            margin-left: 0.5%;
        }
    }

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