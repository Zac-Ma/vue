<template>
    <div class="main">
        <div class="f1">
            <!-- <el-input v-model="groupTitle" :readonly="true" style="width: 50%;"></el-input> -->
            <span>{{ groupTitle }}</span>
        </div>


        <div v-for="(item, i) in topicArr" :key="item.id">
            <div v-if="item.topicType == 1">
                <radio :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" :pageNum="pageNum"
                    :pageSize="pageSize" :submit="submit"></radio>
            </div>
            <div v-else-if="item.topicType == 2">
                <checkbox :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" :pageNum="pageNum"
                    :pageSize="pageSize" :submit="submit"> </checkbox>
            </div>
            <div v-else-if="item.topicType == 3">
                <single :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" :pageNum="pageNum"
                    :pageSize="pageSize" :submit="submit"></single>
            </div>
            <div v-else-if="item.topicType == 4">
                <multiple :topicContent="item.topicContent" :id="item.id" :orderId="item.orderId" :pageNum="pageNum"
                    :pageSize="pageSize" :submit="submit"></multiple>
            </div>
            <div v-else-if="item.topicType == 5">
                <group :topicContent="item.topicContent" :topicType="topicType" :groupId="item.id" :orderId="item.orderId"
                    :pageNum="pageNum" :pageSize="pageSize" :submit="submit">
                </group>
            </div>
        </div>




    </div>
</template>

<script>
import { listQuestionnaire_topic, listQuestionnaire1, listQuestionnaire2 } from '@/api/menhu/questionnaire'
import radio from '@/components/menhu/topicMobile/radio'
import checkbox from '@/components/menhu/topicMobile/checkbox'
import single from '@/components/menhu/topicMobile/single'
import multiple from '@/components/menhu/topicMobile/multiple'
import group from '@/components/menhu/topicMobile/group'

export default {
    name: "group",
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
        pageNum: Number,
        pageSize: Number,
        submit: Boolean
    },

    methods: {
        //查询题目列表
        searchTopic() {
            let params = {
                questionnaireId: this.$route.query.id,
                pageNum: this.pageNum,
                pageSize: this.pageSize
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

        //查询题目列表(分页)
        searchTopic1() {
            // let params = {
            //     questionnaireId: this.$route.query.id,
            //     pageNum: this.pageNum,
            //     pageSize: this.pageSize
            // }
            // listQuestionnaire2(params).then(res => {

            //     this.topicArr.splice(0)
            //     for (let i = 0; i < res.rows.length; i++) {
            //         if (res.rows[i].sumTopicId == this.groupId) {
            //             this.topicArr.push(res.rows[i])
            //         }
            //     }

            //     console.log(this.topicArr);
            // })
        }

    },

    mounted() {
        this.groupTitle = this.topicContent

        // this.searchTopic()
        this.searchTopic1()
    }
}
</script>

<style lang="scss" scoped>
.main {
    margin: 2rem 3rem;

    .f1 {
        display: flex;

        span {
            font-size: 6rem;
        }
    }



}
</style>