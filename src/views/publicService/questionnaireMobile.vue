<template>
  <div class="home">
    <el-container>
      <el-header>
        <div class="head">中小企业数字化测评</div>
      </el-header>

      <el-main>
        <div class="list" v-for="item in questionnaireList" :key="questionnaireList.id">
          <div class="left">
            <div class="f1">{{ item.title }}</div>
            <div class="f2">发起单位: {{ item.initiateUnits }}</div>
            <div class="f3">有效期: {{ item.beginTime | toDate }} ~ {{ item.endTime | toDate }}</div>
          </div>
          <div class="right">
            <button @click="$router.push(`/publicService/questionnaireDetailMobile?id=${item.id}`)">在线测评</button>
            <button @click="$router.push(`/publicService/questionnaireLookMobile?id=${item.id}`)">查看得分</button>
          </div>

        </div>
      </el-main>

      <!-- <el-footer>

      </el-footer> -->
    </el-container>
  </div>
</template>

<script>

import { listQuestionnaire } from '@/api/menhu/questionnaire'


export default {
  data() {
    return {
      questionnaireList: [],
    }
  },
  filters: {
    toDate(date) {
      let arr = date.split('-')
      let year = arr[0] + '年'
      let month = arr[1] < 10 ? arr[1].substr(1) + '月' : arr[1] + '月'
      let day = arr[2] < 10 ? arr[2].substr(1) + '月' : arr[2] + '月'
      return year + month + day
    }
  },

  methods: {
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
      params: { "nowTime": this.timestampToTime(new Date().getTime()) }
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
  background-color: rgb(242, 242, 242);
  height: 100vh;
}

.el-header {
  width: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  background-color: #fff;

  .head {
    width: 100%;
    text-align: center;
    font-size: 6rem;
  }
}

.el-main {
  width: 100%;
  margin: 1rem auto;
  padding: 0;

  .list {
    margin: 2rem 2rem;
    background-color: #fff;
    display: flex;
    justify-content: space-between;
    padding: 0 10rem;

    .left {
      .f1 {
        margin: 6rem 0 2rem;
        font-size: 6rem;
        font-weight: bold;
      }

      .f2 {
        margin: 2rem 0 2rem;
        font-size: 4rem;
      }

      .f3 {
        margin: 2rem 0 6rem;
        font-size: 4rem;
      }
    }

    .right {
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;

      >button {
        width: 100%;
        background-color: rgb(20, 146, 255);
        color: white;
        padding: 2rem;
        font-size: 5rem;
      }
    }


  }
}
</style>