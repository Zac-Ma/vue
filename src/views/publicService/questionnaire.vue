<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="企业诊断"></MyNavigationBar>


      </el-header>

      <el-main>
        <div class="query">
          <div class="cont">为您找到<span>{{ count }}</span>条符合条件的问卷</div>
        </div>

        <div class="th">
          <div class="th1">问卷名称</div>
          <div class="th2">结束时间</div>
          <div class="th3">联系人</div>
          <div class="th4">联系方式</div>
          <div class="th5">操作</div>
        </div>

        <div v-for="(item, i) in questionnaireList" class="list">
          <div class="d1">{{ item.title }}</div>
          <div class="d2">{{ item.endTime }}</div>
          <div class="d3">{{ item.linkman }}</div>
          <div class="d4">{{ item.telephone }}</div>
          <div class="d5">
            <button @click="$router.push(`/publicService/questionnaireDetail?id=${item.id}`)">在线测评</button>
            <button @click="$router.push(`/publicService/questionnaireLook?id=${item.id}`)">查看得分</button>
          </div>
        </div>

        <!-- 分页器 -->
        <el-pagination style="margin: 10px 0" @size-change="handleSizeChange" @current-change="handleCurrentChange"
          :current-page="pageNum" :page-size="pageSize" background layout="->,total, prev, pager, next, jumper"
          :total="count">
        </el-pagination>

      </el-main>

      <el-footer style="height: 5%;">
        <div class="foots">
          <MyFoots></MyFoots>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoots from '@/components/menhu/MyFoots.vue'
import { listQuestionnaire } from '@/api/menhu/questionnaire'


export default {
  data() {
    return {
      count: 0,
      pageNum: 1,
      pageSize: 10,
      questionnaireList: [],
    }

  },
  //引入组件
  components: {
    MyHeader,
    MyNavigationBar,
    MyFoots
  },
  methods: {
    //翻页
    handleSizeChange(val) {
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.pageNum = val

      let params = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        state: 1,
      }
      listQuestionnaire(params).then(response => {
        this.count = response.total
        this.questionnaireList = response.rows

      })
    },

    //时间戳获取YYYY-MM-DD hh:mm:ss
    timestampToTime(timestamp) {
      var date = new Date(timestamp);
      var Y = date.getFullYear() + '-';
      var M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-';
      var D = (date.getDate() < 10 ? '0' + date.getDate() : date.getDate()) + ' ';
      var h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':';
      var m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':';
      var s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
      return Y + M + D + h + m + s;
    }
  },

  mounted() {
    let params = {
      pageNum: this.pageNum,
      pageSize: this.pageSize,
      state: 1,
      params:{"nowTime":this.timestampToTime(new Date().getTime())}
    }
    listQuestionnaire(params).then(response => {
      this.count = response.total
      this.questionnaireList = response.rows
    })
  }
}



</script>
<style lang="scss" scoped>
.home {
  background-color: #fff;
}

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;
}

.el-main {
  width: 80%;
  margin: 0 auto;
  padding: 0;

  .query {
    width: 100%;
    height: 5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 3rem;

    .cont {
      font-size: 2rem;

      span {
        color: #1492FF;
        padding: 0 0.3rem;
      }
    }

    .sort {
      display: flex;

      div {
        display: flex;
        align-items: center;
        padding: 0 1rem;

        img {
          width: 3rem;
        }
      }
    }
  }

  .th {
    width: 100%;
    display: flex;
    justify-content: space-between;
    text-align: center;
    font-weight: bold;
    font-size: 1.5rem;
    margin-bottom: 1rem;

    .th1 {
      width: 30%;
    }

    .th2 {
      width: 30%;
    }

    .th3 {
      width: 10%;
    }

    .th4 {
      width: 10%;
    }

    .th5 {
      width: 20%;
    }

  }

  .list {
    width: 100%;
    border-top: 1px solid #e9e9e9;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    text-align: center;
    font-size: 12px;

    .d1 {
      width: 30%;
    }

    .d2 {
      width: 30%;
      padding: 0 1rem;
    }

    .d3 {
      width: 10%;
      padding: 0 1rem;
    }

    .d4 {
      width: 10%;
      padding: 0 1rem;
    }

    .d5 {
      width: 20%;

      button {
        width: 30%;
        height: 4rem;
        background-color: rgb(20, 146, 255);
        color: white;
        margin-right: 1rem;
      }
    }
  }


}

.el-footer {
  margin: 0;
  padding: 0;

  .foots {
    width: 100%;
    height: 10rem;
    background-color: rgb(169, 209, 248);
  }
}

.active {
  background-color: #1492FF;
  color: white;
}

.title-css {
  cursor: pointer;
}
</style>