<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="立项报批"></MyNavigationBar>


      </el-header>

      <el-main v-if="isLogin">
        <div class="title">项目申报</div>
        <div class="list">
          <div class="listitem" v-for="(item, i) in projectList" :key="i">
            <div class="left">
              <div class="f1">{{ item.projectName }}</div>
              <div class="f2">申报时段：{{ item.beginTime }}～{{ item.endTime }}</div>
              <div class="f3">申报对象：{{ item.projectObject }}</div>
            </div>
            <div class="right">
              <button class="f1">通知公告</button>
              <button class="f2">业务指南</button>
              <button class="f3"
                @click="$router.push(`/industrialProject/projectApplicationDetail?id=${item.id}&projectCode=${item.projectCode}`)">业务办理</button>
            </div>

            <div class="lan"></div>
            <div class="sb" v-if="isSb(item.beginTime, item.endTime)">申报中</div>
          </div>
        </div>

        <!-- 分页器 -->
        <el-pagination style="margin: 1rem 10%" @size-change="handleSizeChange" @current-change="handleCurrentChange"
          :current-page="pageNum" :page-size="pageSize" background layout="->,total, prev, pager, next, jumper"
          :total="count">
        </el-pagination>
      </el-main>

      <el-main v-else>
        <!-- <div class="noLogin">您尚未登录,请<span @click="$router.push(`/login`)">登录</span></div> -->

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
import MyFoots from '@/components/menhu/MyFootsSon.vue'

import { listProjectInfo } from '@/api/menhu/industrialProject.js'

export default {
  data() {
    return {
      projectList: [],
      count: 0,
      pageNum: 1,
      pageSize: 10,
      isLogin: false,
    }

  },
  //引入组件
  components: {
    MyHeader,
    MyNavigationBar,
    MyFoots
  },
  methods: {
    isSb(beginTime, endTime) {
      let begin = Date.parse(new Date(beginTime).toString());
      let end = Date.parse(new Date(endTime).toString());
      let now = Date.now()
      if (now > begin && now < end) {
        return true
      } else {
        return false
      }
    },

    //翻页
    handleSizeChange(val) {
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.pageNum = val

      listProjectInfo({ pageNum: this.pageNum, pageSize: this.pageSize }).then(res => {
        this.count = res.total
        this.projectList = res.rows
      })
    }
  },

  mounted() {
    listProjectInfo({ pageNum: this.pageNum, pageSize: this.pageSize }).then(res => {
      if (res.code == 200) {
        this.count = res.total
        this.projectList = res.rows

        this.isLogin = true
      }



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
  width: 100%;
  padding: 0;
  background-color: rgb(243, 246, 248);

  .title {
    width: 100%;
    text-align: center;
    font-size: 3rem;
    font-weight: bold;
    color: rgb(127, 127, 127);
    padding: 2rem 0;
  }

  .list {
    width: 80%;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;

    .listitem {
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #fff;
      padding: 2rem;
      width: 48%;
      margin: 2rem 0;
      border-radius: 0.5rem;

      .left {
        width: 50%;
        display: flex;
        flex-direction: column;

        .f1 {
          font-size: 1.5rem;
          margin: 1rem 0;
          /* height: 1rem; */
        }

        .f2 {
          margin: 1rem 0;
        }

        .f3 {
          margin: 1rem 0;
        }
      }

      .right {
        width: 50%;

        .f1 {
          background-color: rgb(238, 238, 238);
          color: rgb(178, 178, 178);
          border: 1px solid rgb(178, 178, 178);
          height: 30px;
          width: 70px;
          border-radius: 0.5rem;
          font-size: 1.0rem;
        }

        .f2 {
          background-color: white;
          color: rgb(20, 146, 255);
          border: 1px solid rgb(20, 146, 255);
          height: 30px;
          width: 70px;
          border-radius: 0.5rem;
          font-size: 1.0rem;
        }

        .f3 {
          background-color: rgb(20, 146, 255);
          color: white;
          height: 30px;
          width: 70px;
          border-radius: 0.5rem;
          font-size: 1.0rem;
        }

        button {
          width: 25%;
          margin: 0 1rem;
          height: 4rem;
          font-size: 1.5rem;
          border-radius: 1rem;
        }
      }

      .lan {
        position: absolute;
        width: 2rem;
        height: 3rem;
        background-color: #1492FF;
        top: 20%;
        left: -1.5%;
      }

      .sb {
        position: absolute;
        width: 10rem;
        height: 3rem;
        border-radius: 2rem;
        /* background: linear-gradient(rgb(63, 134, 195), rgb(25, 53, 77));
         */

        background: linear-gradient(rgb(106, 217, 14), rgb(25, 53, 77));
        top: -10%;
        left: 70%;
        text-align: center;
        line-height: 3rem;
        color: white;
        font-weight: bold;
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

.noLogin {
  margin: 5rem 0;
  text-align: center;
  font-size: 2rem;

  span {
    color: #1492FF;
    cursor: pointer;
  }
}
</style>