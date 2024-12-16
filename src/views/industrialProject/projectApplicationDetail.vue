<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="立项报批"></MyNavigationBar>


      </el-header>

      <el-main>
        <div class="title">项目申报</div>
        <div class="f1">
          <div class="f11">项目类型</div>
          <div class="f12">{{ projectInfo.projectName }}</div>
          <div class="f13">{{ projectInfo.projectInformation }}</div>
          <div class="f14">申报时段：{{ projectInfo.beginTime }}～{{ projectInfo.endTime }}</div>
          <div class="f15">申报对象：{{ projectInfo.projectObject }}</div>
          <div class="f16" v-if="isSb(projectInfo.beginTime, projectInfo.endTime)"><el-checkbox
              v-model="checked">本人已阅读</el-checkbox></div>

          <div class="sb" v-if="isSb(projectInfo.beginTime, projectInfo.endTime)">申报中</div>
        </div>

        <div class="f2">
          <button class="t" v-if="checked"
            @click="$router.push(`/industrialProject/projectApplicationFill?id=${$route.query.id}&projectCode=${$route.query.projectCode}`)">业务办理</button>
          <button class="f" v-else>业务办理</button>

          <button class="t" @click="look">查看项目</button>
        </div>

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
import { getInfo } from '@/api/login'
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoots from '@/components/menhu/MyFootsSon.vue'

import { getProjectInfo } from '@/api/menhu/industrialProject.js'

export default {
  data() {
    return {
      checked: false,
      projectInfo: '',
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

    look() {
      this.$router.push({ path: '/industrialProject/projectManage'});

    }
  },

  mounted() {
    getProjectInfo(this.$route.query.id).then(res => {
      this.projectInfo = res.data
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
    width: 80%;
    margin: 0 auto;
    font-size: 3rem;
    font-weight: bold;
    color: rgb(127, 127, 127);
    padding: 2rem 0;
  }

  .f1 {
    width: 80%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    background-color: #fff;
    position: relative;

    .f11 {
      font-size: 1.5rem;
      margin: 1rem 0;
      padding: 0 2rem;
      font-weight: bold;
    }

    .f12 {
      font-size: 1.5rem;
      margin: 1rem 0;
      padding: 0 2rem;
      font-weight: bold;
    }

    .f13 {
      margin: 1rem 0;
      padding: 0 2rem;
      line-height: 3rem;
      font-size: 1.5rem;
    }

    .f14 {
      margin: 1rem 0;
      padding: 0 2rem;
    }

    .f15 {
      margin: 1rem 0;
      padding: 0 2rem;
    }

    .f16 {
      margin: 2rem 0;
      padding: 0 3rem;
    }

    .sb {
      position: absolute;
      width: 10rem;
      height: 3rem;
      border-radius: 2rem;
      /* background: linear-gradient(rgb(63, 134, 195), rgb(25, 53, 77)); */
      background: linear-gradient(rgb(106, 217, 14), rgb(25, 53, 77));
      top: 5%;
      right: 2%;
      text-align: center;
      line-height: 3rem;
      color: white;
      font-weight: bold;
    }
  }

  .f2 {
    width: 80%;
    margin: 2rem auto;
    background-color: #fff;


    .t {
      background-color: rgb(20, 146, 255);
      color: white;
    }

    .f {
      background-color: rgb(238, 238, 238);
      color: rgb(178, 178, 178);
      border: 1px solid rgb(178, 178, 178);
    }

    button {
      width: 8%;
      margin: 2rem 3rem;
      height: 4rem;
      font-size: 1.5rem;
      border-radius: 2rem;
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