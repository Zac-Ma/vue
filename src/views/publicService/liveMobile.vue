<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>
        <MyNavigationBarMobile></MyNavigationBarMobile>
      </el-header>

      <el-main>
        <div class="f1">
          <div class="left">
            <!-- <video v-if="liveNow" controls :src="liveNow.liveUrl" :poster="'/api' + liveNow.image"
              @click="openUrl(liveNow.liveUrl)"></video> -->
            <img :src="'/api' + liveNow.image" alt="" @click="openUrl(liveNow.liveUrl)">
          </div>
          <div class="right">
            <div v-for="(item, i) in liveList" class="item" @click="changeLiveNow(item, i)">
              <!-- <video controls :src="item.liveUrl" :poster="'/api' + item.image"></video> -->
              <img :src="'/api' + item.image" alt="">
            </div>
          </div>
        </div>

        <div class="f2">
          <div class="title">
            专题会议
          </div>
          <div class="list">
            <div v-for="(item, i) in topicList" class="item" @click="openUrl(item.liveUrl)">
              <!-- <video controls :src="item.liveUrl" :poster="'/api' + item.image"></video> -->
              <img :src="'/api' + item.image" alt="">
              <div class="zi">
                <div>{{ item.title }}</div>
                <div>{{ item.beginTime }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="f3">
          <div class="title">
            技术分享
          </div>
          <div class="list">
            <div v-for="(item, i) in techList" class="item" @click="openUrl(item.liveUrl)">
              <!-- <video controls :src="item.liveUrl" :poster="'/api' + item.image"></video> -->
              <img :src="'/api' + item.image" alt="">
              <div class="zi">
                <div>{{ item.title }}</div>
                <div>{{ item.beginTime }}</div>
              </div>
            </div>
          </div>
        </div>

      </el-main>

      <el-footer style="height: 5%;">
        <div class="foots">

        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeaderMobile from '@/components/menhu/MyHeaderMobile.vue'
import MyNavigationBarMobile from '@/components/menhu/MyNavigationBarMobile.vue'

import { listMeetingLive, getMeetingLive } from '@/api/menhu/live'


export default {
  data() {
    return {
      liveNow: '',
      liveList: [],
      topicList: [],
      techList: [],
    }

  },
  //引入组件
  components: {
    MyHeaderMobile,
    MyNavigationBarMobile
  },
  methods: {
    openUrl(url) {
      // alert(url)
      window.open(url)
    },

    changeLiveNow(item, i) {
      this.liveList.splice(i, 1, this.liveNow)
      this.liveNow = item
    }
  },

  mounted() {
    let params = {

    }
    listMeetingLive(params).then(res => {
      for (let i = 0; i < res.rows.length; i++) {
        if (res.rows[i].liveType == 1) {
          this.topicList.push(res.rows[i])
        } else if (res.rows[i].liveType == 2) {
          this.techList.push(res.rows[i])
        }
      }

      //获取正在直播的会议
      for (let i = 0; i < res.rows.length; i++) {
        let begin = new Date(res.rows[i].beginTime).getTime()
        let end = new Date(res.rows[i].endTime).getTime()
        let now = new Date().getTime()
        if (now > begin && now < end && res.rows[i].live == 1) {
          this.liveList.push(res.rows[i])
        }
      }

      this.liveNow = this.liveList[0]
      this.liveList.shift()
    })

  }
}



</script>
<style lang="scss" scoped>
.home {
  background-color: #F4F5F7;
}

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;

}

.el-main {
  width: 95%;
  margin: 0 auto;
  padding: 0;
  position: relative;
  background-color: #fff;

  .f1 {
    display: flex;
    width: 100%;
    height: 60rem;

    .left {
      width: 70%;
      height: 100%;
      /* border: 1px solid #999; */
      border-radius: 1rem;
      /* box-shadow: 2px 2px 2px 1px rgba(#000, 0.3); */

      cursor: pointer;

      img {
        display: block;
        width: 100%;
        height: 100%;
        cursor: pointer;
      }
    }

    .right {
      width: 30%;
      height: 100%;
      overflow: scroll;



      .item {
        width: 90%;
        margin: 1rem auto;
        border: 1px solid #999;
        border-radius: 1rem;
        box-shadow: 2px 2px 2px 1px rgba(#000, 0.3);

        &:first-child {
          margin-top: 0;
        }

        &:last-child {
          margin-bottom: 0;
        }

        img {
          display: block;
          width: 100%;
          cursor: pointer;
        }
      }
    }


  }

  .f2 {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 60rem;
    margin-top: 5rem;

    .title {
      font-size: 4rem;
      font-weight: bold;
      margin: 2rem;
    }

    .list {
      width: 100%;

      display: flex;
      justify-content: start;
      flex-wrap: wrap;
      overflow: scroll;
      font-size: 3rem;

      .item {
        width: 32%;
        margin: 0.5rem;
        cursor: pointer;

        img {
          width: 100%;
          height: 25rem;
          display: block;

        }

        .zi {
          display: flex;
          justify-content: space-between;
          background-color: rgb(242, 242, 242);
          padding: 0.5rem;
          font-weight: bold;
        }
      }


    }
  }

  .f3 {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 60rem;
    margin-top: 5rem;
    margin-bottom: 10rem;

    .title {
      font-size: 4rem;
      font-weight: bold;
      margin: 2rem;
    }

    .list {
      width: 100%;
      margin-left: 1rem;
      display: flex;
      justify-content: start;
      flex-wrap: wrap;
      overflow: scroll;
      font-size: 3rem;

      .item {
        width: 32%;
        margin: 0.5rem;
        cursor: pointer;

        img {
          width: 100%;
          height: 25rem;
          display: block;
        }

        .zi {
          display: flex;
          justify-content: space-between;
          background-color: rgb(242, 242, 242);
          padding: 0.5rem;
          font-weight: bold;
        }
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

::-webkit-scrollbar {
  width: 0 !important;
  height: 0;
}

.title-css {

  cursor: pointer;
}
</style>