<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>
        <MyNavigationBarMobile></MyNavigationBarMobile>


      </el-header>

      <el-main>
        <div class="main">
          <div class="f1">
            <img v-if="projectInfo.icon" :src="'/api' + projectInfo.icon" alt="">
            <div class="dt" v-else>{{ projectInfo.projectCaseName }}</div>
            <div>
              <div class="yi">
                <div class="le">{{ projectInfo.projectCaseName }}</div>
                <div class="ri">{{ projectInfo.companyName }}</div>
              </div>
              <div class="er">{{ projectInfo.summaryDescription }}</div>
              <div class="san">
                <div class="la" v-for="(item2, j) in label">{{ item2 }}</div>
              </div>
              <div class="si" @click="$router.push(`/publicService/contact?creditCode=${projectInfo.creditCode}`)">立即联系</div>
            </div>
          </div>

          <div class="f2">
            <div class="active" @click="go(0, $event)">项目案例详情</div>

          </div>

          <div v-if="active == 0" class="f31">
            <div v-html="projectInfo.solutionDetails"></div>
          </div>

        </div>
      </el-main>

      <el-footer style="height: 5%;">
        <div class="foots">
          <MyFootsMobile></MyFootsMobile>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
import MyHeaderMobile from '@/components/menhu/MyHeaderMobile.vue'
import MyNavigationBarMobile from '@/components/menhu/MyNavigationBarMobile.vue'
import MyFoot from '@/components/menhu/MyFoot.vue'
import MyFootsMobile from '@/components/menhu/MyFootsMobile.vue'
import { getCompanyProjectCases } from '@/api/menhu/project'

export default {
  data() {
    return {
      active: 0,

      label:'',
      projectInfo: {},

    }

  },
  //引入组件
  components: {
    MyFootsMobile,
    MyFoot,
    MyHeaderMobile,
    MyNavigationBarMobile
  },
  methods: {
    // 点击事件
    to(url, e) {
      e.target.className = 'active'
      for (let i = 0; i < e.target.parentElement.parentElement.children.length; i++) {
        if (e.target.parentElement.parentElement.children[i].children[0] != e.target) {
          e.target.parentElement.parentElement.children[i].children[0].className = ''
        }
      }
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },

    openUrl(url, e) {
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },

    go(i, e) {
      if (this.active != i) {
        e.target.className = 'active'
        this.active = i

        for (let j = 0; j < e.target.parentElement.children.length; j++) {
          if (e.target.parentElement.children[j] != e.target) {
            e.target.parentElement.children[j].className = ''
          }
        }
      }
    },



    //翻页
    handleSizeChange(val) {
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.pageNum = val


    }

  },



  mounted() {
    //加载方案信息
    let id = this.$route.query.id;
    getCompanyProjectCases(id).then(res => {
      this.projectInfo = res.data
      if(res.data.schemeLabel) this.label = res.data.schemeLabel.split(',')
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
  padding: 0;

  .main {
    width: 95%;
    margin: 2rem auto;

    .f1 {
      width: 100%;

      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-evenly;

      img {
        width: 30%;
        height: 30rem;
        box-shadow: 2px 2px 2px 1px rgba(#000000, 0.4);
      }

      .dt {
        width: 30%;
        height: 30rem;
        background-color: #1492FF;
        color: #fff;
        font-size: 4rem;
        text-align: center;
      }

      div {
        width: 60%;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        margin: 2rem 0;

        .yi {
          width: 100%;
          display: flex;
          flex-direction: row;
          justify-content: start;
          margin-top: 3rem;

          .le {
            font-size: 4rem;
            font-weight: bold;
          }

          .ri {
            font-size: 2.5rem;
          }
        }

        .er {
          width: 100%;
          font-size: 2.5rem;
        }

        .san {
          width: 100%;
          flex-direction: row;
          justify-content: start;
          align-items: center;
          flex-wrap: wrap;

          .la {
            width: 40%;
            background-color: rgb(236, 236, 236);
            padding: 1rem 1rem;
            margin-right: 1rem;
            text-align: center;
            color: #1492FF;
            font-size: 2.5rem;
          }

          span {
            color: #1492FF;
            font-size: 2.5rem;
          }
        }

        .si {
          width: 40%;
          background-color: #1492FF;
          color: white;
          text-align: center;
          font-weight: bold;
          padding: 1rem 0;
          font-size: 4rem;
        }
      }

    }

    .f2 {
      display: flex;
      justify-content: start;
      font-size: 4rem;
      background-color: white;
      margin: 1rem 0;
      padding: 1rem 0;

      div {
        padding: 3rem 10rem;
        font-weight: bold;
        cursor: pointer;
      }
    }

    .f31 {
      width: 100%;
      background-color: #fff;
      ::v-deep img {
        width: 100%;
      }
    }

  }

}

.el-footer {
  margin: 0;
  padding: 0;

  .foots {
    width: 100%;
    // margin-top:20rem;
  }
}

.active {
  background-color: #1492FF;
  color: white;
}

.title-css {

  cursor: pointer;
}

.sanhang {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box !important;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical !important;
}
::v-deep .ql-size-huge{
  font-size: 32px;
}
::v-deep .ql-size-large{
  font-size: 18px;
}
::v-deep .ql-size-small{
  font-size: 10px;
}
</style>