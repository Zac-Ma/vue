<template>
    <div class="main">
        <div class="f1">
            <el-input v-model="topicTitle" placeholder="请输入多行回答题题目" style="width: 50%;" @change="updateTopicContent(topicTitle)"></el-input>
            <div class="cz">
                <!-- <img src="@/assets/img/jian.png" alt="" @click="del">
                <img src="@/assets/img/shang.png" alt="" @click="top">
                <img src="@/assets/img/xia.png" alt="" @click="bottom"> -->
                <div  style="cursor:default;"><i class="el-icon-plus" style="font-size: 1.5rem;color: #c5c5c5;"></i><span style="color: #c5c5c5;">新增</span></div>
                <div @click="del"  ><i class="el-icon-minus" style="font-size: 1.5rem;color: #1890ff;"></i><span>删除</span></div>
                <div @click="top"  ><i class="el-icon-top" style="font-size: 1.5rem;color: #1890ff;"></i><span>上移</span></div>
                <div @click="bottom"  ><i class="el-icon-bottom" style="font-size: 1.5rem;color: #1890ff;"></i><span>下移</span></div>
            </div>
        </div>

        <div class="f2">
            <el-input type="textarea" :rows="3" :disabled="true" placeholder="此处为回答区域" style="width: 50%;"></el-input>
        </div>


    </div>
</template>

<script>
import { updateQuestionnaire_topic } from "@/api/questionnaire/questionnaire_topic";
export default {
    data() {
        return {
            topicTitle: '',
            orderid:1,
        }
    },
    props: {
        id: Number,
        topicContent: String,
        orderId:Number,
    },

    methods: {
        del() {
            this.$emit("delTopic", this.id)
        },
        top() {
            this.$emit("topTopic", this.orderId,this.id)
        },
        bottom() {
            this.$emit("bottomTopic", this.orderId,this.id)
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
        margin: 2rem 0;
    }


}
</style>