<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>

        <div class="tou" v-if="headerData.length != 0">
          <div class="cc">{{ headerData[4].configValue }}</div>
          <div class="ll">{{ headerData[5].configValue }}</div>
          <div class="ss">
            <!-- 模糊查询 -->
            <el-input placeholder="请输入服务商名称" v-model="input2" @keyup.native.enter="search">
              <i slot="suffix" class="el-icon-search" @click="search"></i>
            </el-input>
          </div>
          <div class="rm">
            热门搜索:<span v-for="(item, i) in hot">{{ item.content }}</span>
          </div>
        </div>

        <MyNavigationBarMobile></MyNavigationBarMobile>
      </el-header>
      <el-main>
        <div class="f1">
          <div class="top">
            <div class="left">
              <div class="lan"></div>
              <div class="zi">数字化服务商</div>
            </div>
            <div class="right" @click="$router.push('/publicService/service')">查看更多</div>
          </div>

          <div class="list">
            <div class="listitem" v-for="item in serviceList"
              @click="$router.push(`/publicService/serviceDetail?id=${item.id}&creditCode=${item.creditCode}`)">
              <img v-if="item.enterpriseLogo" :src="'/api' + item.enterpriseLogo" alt="">
              <div class="dt" v-else>{{ item.shortName }}</div>
            </div>
          </div>
        </div>

        <div class="f2">
          <div class="top">
            <div class="left">
              <div class="lan"></div>
              <div class="zi">数字化项目案例</div>
            </div>
            <div class="right" @click="$router.push('/publicService/project')">查看更多</div>
          </div>

          <div class="list">
            <div class="listitem" v-for="item in projectList"
              @click="$router.push(`/publicService/projectDetail?id=${item.id}`)">
              <img v-if="item.icon" :src="'/api' + item.icon" alt="">
              <div class="dt" v-else>{{ item.projectCaseName }}</div>
              <div class="ti">{{ item.projectCaseName }}</div>
            </div>
          </div>
        </div>

        <div class="f3">
          <div class="top">
            <div class="left">
              <div class="lan"></div>
              <div class="zi">热点资讯</div>
            </div>
            <div class="right" @click="$router.push('/publicService/news')">查看更多</div>
          </div>

          <div class="list">
            <div class="listitem" v-for="item in newsList"
              @click="$router.push(`/publicService/newsDetail?id=${item.id}`)">
              <img v-if="item.image" :src="'/api' + item.image.split(',')[0]" alt="">
              <div class="dt" v-else>{{ item.title }}</div>
              <div class="ti">{{ item.title }}</div>
            </div>
          </div>
        </div>

        <div class="f4">
          <div class="top">
            <div class="left">
              <div class="lan"></div>
              <div class="zi">项目直播</div>
            </div>
            <div class="right" @click="$router.push('/publicService/live')">查看更多</div>
          </div>

          <div class="list">
            <div class="listitem" v-for="item in liveList" @click="openUrl(item.liveUrl)">
              <img :src="'/api' + item.image" alt="">
              <div class="ti">{{ item.title }}</div>
            </div>
          </div>
        </div>

        <div class="f5">
          <div class="top">
            <div class="left">
              <div class="lan"></div>
              <div class="zi">数字化产品</div>
            </div>
            <div class="right" @click="$router.push('/publicService/products')">查看更多</div>
          </div>

          <div class="list">
            <div class="listitem" v-for="item in productList"
              @click="$router.push(`/publicService/productsDetail?id=${item.id}`)">
              <img v-if="item.icon" :src="'/api' + item.icon" alt="">
              <div class="dt" v-else>{{ item.productName }}</div>
              <div class="yi">{{ item.productName }}</div>
              <div class="er">{{ item.productClassification }}</div>
              <div class="san" v-if="item.productLabeling">
                <div v-for="item2 in item.productLabeling.split(',').splice(0, 3)">{{ item2 }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="f6">
          <div class="top">
            <div class="left">
              <div class="lan"></div>
              <div class="zi">数字化解决方案</div>
            </div>
            <div class="right" @click="$router.push('/publicService/scheme')">查看更多</div>
          </div>

          <div class="list">
            <div class="listitem" v-for="item in schemeList"
              @click="$router.push(`/publicService/schemeDetail?id=${item.id}`)">
              <img v-if="item.icon" :src="'/api' + item.icon" alt="">
              <div class="dt" v-else>{{ item.solutionName }}</div>
              <div class="yi">{{ item.solutionName }}</div>
              <div class="er">{{ item.description }}
              </div>
              <div class="san" v-if="item.schemeLabel">
                <div v-for="item2 in item.schemeLabel.split(',').splice(0, 3)">{{ item2 }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="f7">
          <div class="top">
            <div class="left">
              <div class="lan"></div>
              <div class="zi">政策文件</div>
            </div>
            <div class="right" @click="$router.push('/publicService/policy')">查看更多</div>
          </div>

          <div class="list">
            <div class="listitem" v-for="item in policyList"
              @click="$router.push(`/publicService/policyDetail?id=${item.id}`)">
              <div class="lin">{{ selectDictLabel(dict.type.app_policy_classification, item.type) }}</div>
              <div class="yi">{{ item.name }}</div>
              <div class="er">发文部门:{{ item.leading }}</div>
              <div class="san">发文时间:{{ item.createTime }}</div>
            </div>
          </div>
        </div>

      </el-main>

      <el-footer style="height: 20%;">
 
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
import MyFoot from '../components/menhu/MyFoot.vue'
import MyFootsMobile from '../components/menhu/MyFootsMobile.vue'
import { hotSearch, company, CompanyProduct, CompanySolution, CompanyProjectCases, PolicyManage, News, listMeetingLive, headerAndFootData } from '@/api/menhu/homeView'
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'

export default {
  data() {
    return {
      headerData: '',
      input2: '',
      hot: [],

      serviceList: [],
      projectList: [],
      productList: [],
      schemeList: [],

      policyList: [],
      liveList: [],
      newsList: [],
    }

  },
  dicts: ['app_policy_classification'],
  //引入组件
  components: {
    MyFoot,
    MyFootsMobile,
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
      window.open(url)
    },


    search() {
      let params2 = {
        pageNum: 1,
        pageSize: 6,
        str: this.input2,
      }
      company(params2).then(response => {
        this.serviceList = response.rows
      })
    },


  },
  created() {
    let params = {
      pageNum: 1,
      pageSize: 6
    }
    headerAndFootData(params).then(res => {
      this.headerData = res.rows
    })
  },
  mounted() {
    //加载热门搜索
    let params = {

    }
    hotSearch(params).then(res => {
      this.hot = res.data
    })

    //加载服务商 
    params = {
      pageNum: 1,
      pageSize: 6,
      orderColumnName: 'order_id',
      orderAsc: 'desc',
      corporateRole: '1',
    }
    company(params).then(res => {
      this.serviceList = res.rows
    })

    //加载项目案例
    params = {
      pageNum: 1,
      pageSize: 4
    }
    CompanyProjectCases(params).then(res => {
      this.projectList = res.rows
    })

    //加载产品
    params = {
      pageNum: 1,
      pageSize: 4
    }
    CompanyProduct(params).then(res => {
      this.productList = res.rows
    })

    //加载方案
    params = {
      pageNum: 1,
      pageSize: 4
    }
    CompanySolution(params).then(res => {
      // console.log(res);
      this.schemeList = res.rows
    })

    //加载政策
    params = {
      pageNum: 1,
      pageSize: 4
    }
    PolicyManage(params).then(res => {
      // console.log(res);
      this.policyList = res.rows
    })

    //加载直播
    params = {
      pageNum: 1,
      pageSize: 4
    }
    listMeetingLive(params).then(res => {
      // console.log(res);
      this.liveList = res.rows
    })

    //加载新闻
    params = {
      pageNum: 1,
      pageSize: 4
    }
    News(params).then(res => {
      // console.log(res);
      this.newsList = res.rows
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



.tou {
  width: 100%;
  height: 60rem;
  background-image: url(../assets/img/bannerMobile.png);
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: center;
 
  .cc {
    width: 100%;
    font-size: 7rem;
    color: #fff;
    font-weight: bold;
    display: flex;
    margin-top: 5rem;
    justify-content: center;
    letter-spacing: 3px;
  }

  .ll {
    color: #fff;
    padding-top: 1rem;
    font-size: 4rem;
    letter-spacing: 1px;
  }

  .ss {
    width: 65rem;

    ::v-deep .el-input__inner{
      height: 10rem;
      position: relative;
    }

    i {
      position: absolute;
      top: 50%;
      right: 2rem;
      transform: translateY(-50%);
    }
  }

  .rm {
    color: #fff;
    font-size: 4rem;

    span {
      margin: 0 1rem;
    }
  }
}




.el-main {
  margin: 0;
  padding: 0;
  width: 100%;
  overflow: visible;

  .f1 {
    width: 95%;
    margin: 5rem auto;
    background-color: #fff;

    .top {
      display: flex;
      justify-content: space-between;
      padding-top: 1rem;

      .left {
        display: flex;

        .lan {
          width: 2rem;
          height: 2rem;
          background-color: #1492FF;
          margin-left: -1rem;
        }

        .zi {
          padding-left: 1rem;
          font-weight: bold;
          font-size: 4rem;
        }
      }

      .right {
        color: #1492FF;
        padding-right: 1rem;
        cursor: pointer;
        font-size: 4rem;
      }
    }

    .list {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      margin: 2rem 5rem;
      padding-bottom: 1rem;

      .listitem {
        width: 32%;
        // height: 15rem;
        padding: 1rem;
        display: flex;
        align-items: center;
        margin-bottom: 1rem;

        img {
          width: 100%;
          // height: 15rem;

        }

        .dt {
          width: 100%;
          height: 15rem;
          background-color: #8CA3CD;
          color: #fff;
          font-size: 3rem;
          padding: 2.5rem 2rem 2rem 5rem;
          line-height: 5rem;
          letter-spacing: 1rem;
        }
      }
    }

  }

  .f2 {
    width: 95%;
    margin: 5rem auto;
    background-color: #fff;

    .top {
      display: flex;
      justify-content: space-between;
      padding-top: 1rem;

      .left {
        display: flex;

        .lan {
          width: 2rem;
          height: 2rem;
          background-color: #1492FF;
          margin-left: -1rem;
        }

        .zi {
          padding-left: 1rem;
          font-weight: bold;
          font-size: 4rem;
        }
      }

      .right {
        color: #1492FF;
        padding-right: 1rem;
        cursor: pointer;
        font-size: 4rem;
      }
    }

    .list {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      margin: 2rem 5rem;
      padding-bottom: 1rem;

      .listitem {
        width: 47%;
        margin: 1rem;
        border: 1px solid #CCD2DD;

        img {
          width: 100%;
          height: 40rem;
        }

        .dt {
          width: 100%;
          height: 40rem;
          background-color: #1492FF;
          color: #fff;
          font-size: 4rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .ti {
          font-size: 4rem;
          padding: 1rem;
        }
      }
    }

  }

  .f3 {
    width: 95%;
    margin: 5rem auto;
    background-color: #fff;

    .top {
      display: flex;
      justify-content: space-between;
      padding-top: 1rem;

      .left {
        display: flex;

        .lan {
          width: 2rem;
          height: 2rem;
          background-color: #1492FF;
          margin-left: -1rem;
        }

        .zi {
          padding-left: 1rem;
          font-weight: bold;
          font-size: 4rem;
        }
      }

      .right {
        color: #1492FF;
        padding-right: 1rem;
        cursor: pointer;
        font-size: 4rem;
      }
    }

    .list {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      margin: 2rem 5rem;
      padding-bottom: 1rem;

      .listitem {
        width: 47%;
        margin: 1rem;
        border: 1px solid #CCD2DD;

        img {
          width: 100%;
          height: 40rem;
        }

        .dt {
          width: 100%;
          height: 40rem;
          background-color: #1492FF;
          color: #fff;
          font-size: 4rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .ti {
          font-size: 4rem;
          padding: 1rem;
        }

      }
    }

  }

  .f4 {
    width: 95%;
    margin: 5rem auto;
    background-color: #fff;

    .top {
      display: flex;
      justify-content: space-between;
      padding-top: 1rem;

      .left {
        display: flex;

        .lan {
          width: 2rem;
          height: 2rem;
          background-color: #1492FF;
          margin-left: -1rem;
        }

        .zi {
          padding-left: 1rem;
          font-weight: bold;
          font-size: 4rem;
        }
      }

      .right {
        color: #1492FF;
        padding-right: 1rem;
        cursor: pointer;
        font-size: 4rem;
      }
    }

    .list {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      margin: 2rem 5rem;
      padding-bottom: 1rem;

      .listitem {
        width: 47%;
        margin: 1rem;
        border: 1px solid #CCD2DD;

        img {
          width: 100%;
          height: 40rem;
        }

        .ti {
          font-size: 4rem;
          padding: 1rem;
        }

      }
    }

  }

  .f5 {
    width: 95%;
    margin: 5rem auto;
    background-color: #fff;

    .top {
      display: flex;
      justify-content: space-between;
      padding-top: 1rem;

      .left {
        display: flex;

        .lan {
          width: 2rem;
          height: 2rem;
          background-color: #1492FF;
          margin-left: -1rem;
        }

        .zi {
          padding-left: 1rem;
          font-weight: bold;
          font-size: 4rem;
        }
      }

      .right {
        color: #1492FF;
        padding-right: 1rem;
        cursor: pointer;
        font-size: 4rem;
      }
    }

    .list {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      margin: 2rem 3rem;
      padding-bottom: 1rem;

      .listitem {
        width: 47%;
        padding: 1rem;
        border: 1px solid rgb(237, 237, 237);
        margin: 1rem;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;

        img {
          width: 100%;
          height: 40rem;
        }

        .dt {
          width: 100%;
          height: 40rem;
          background-color: #1492FF;
          color: #fff;
          font-size: 4rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .yi {
          margin: 1rem 0;
          font-size: 4rem;
          font-weight: bold;
          padding-left: 1rem;
        }

        .er {
          margin: 1rem 0;
          padding-left: 1rem;
        }

        .san {
          margin: 1rem 0;
          display: flex;

          div {
            width: 30%;
            font-size: 3rem;
            text-align: center;
            margin: 0 1rem;
            background-color: rgb(229, 239, 246);
          }
        }

      }
    }

  }

  .f6 {
    width: 95%;
    margin: 5rem auto;
    background-color: #fff;

    .top {
      display: flex;
      justify-content: space-between;
      padding-top: 1rem;

      .left {
        display: flex;

        .lan {
          width: 2rem;
          height: 2rem;
          background-color: #1492FF;
          margin-left: -1rem;
        }

        .zi {
          padding-left: 1rem;
          font-weight: bold;
          font-size: 4rem;
        }
      }

      .right {
        color: #1492FF;
        padding-right: 1rem;
        cursor: pointer;
        font-size: 4rem;
      }
    }

    .list {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      margin: 2rem 3rem;
      padding-bottom: 1rem;

      .listitem {
        width: 47%;
        padding: 1rem;
        border: 1px solid rgb(237, 237, 237);
        margin: 1rem;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;

        img {
          width: 100%;
          height: 40rem;
        }

        .dt {
          width: 100%;
          height: 40rem;
          background-color: #1492FF;
          color: #fff;
          font-size: 4rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .yi {
          margin: 1rem 0;
          font-size: 4rem;
          font-weight: bold;
          padding-left: 1rem;
        }

        .er {
          margin: 1rem 0;
          padding-left: 1rem;
          font-size: 4rem;
        }

        .san {
          margin: 1rem 0;
          display: flex;

          div {
            width: 30%;
            font-size: 4rem;
            text-align: center;
            margin: 0 1rem;
            background-color: rgb(229, 239, 246);
          }
        }

      }
    }

  }

  .f7 {
    width: 95%;
    margin: 5rem auto;
    background-color: #fff;

    .top {
      display: flex;
      justify-content: space-between;
      padding-top: 1rem;

      .left {
        display: flex;

        .lan {
          width: 2rem;
          height: 2rem;
          background-color: #1492FF;
          margin-left: -1rem;
        }

        .zi {
          padding-left: 1rem;
          font-weight: bold;
          font-size: 4rem;
        }
      }

      .right {
        color: #1492FF;
        padding-right: 1rem;
        cursor: pointer;
        font-size: 4rem;
      }
    }

    .list {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      margin: 2rem 5rem;
      padding-bottom: 1rem;

      .listitem {
        width: 47%;
        padding: 1rem;
        border: 1px solid rgb(237, 237, 237);
        margin: 1rem;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;

        .lin {
          width: 30%;
          background-color: rgb(236, 245, 255);
          color: rgb(5, 125, 255);
          text-align: center;
          padding: 0.2rem 0;
          border: 1px solid rgb(207, 229, 255);
          font-size: 4rem;
        }

        .yi {
          margin: 1rem 0;
          font-size: 5rem;
          font-weight: bold;
          padding-left: 1rem;
        }

        .er {
          margin: 1rem 0;
          padding-left: 1rem;
          color: #858A8E;
          font-size: 3rem;
        }

        .san {
          margin: 1rem 0;
          padding-left: 1rem;
          color: #858A8E;
          font-size: 3rem;
        }

      }
    }

  }
}


.el-footer {
  margin: 0;
  padding: 0;

  .fff {
    width: 100%;
  }

  .ff {
    margin-top: 30rem;
    background-color: #F4F5F7;
    // display: flex;
    // position: relative;
    // width: 100%; 
    // display: flex;
    // justify-content: center;
  }

  // align-items: center;
  // background-color: #F4F5F7;
  .a1 {
    // position: absolute;
    // left: 47%;
    margin-left: 75rem;
    font-size: 3rem;
    font-weight: bold;
    // display: flex;
    // display: block;
    // justify-content: center;
  }

  .aa {
    // width: 100%;
    margin-top: 2rem;
    // position: absolute;
    display: flex;
    // width: 100%;
    display: block;
    justify-content: center;
    // align-items: center;
    background-color: #F4F5F7;
    margin-left: 20rem;
    margin-right: 10rem;

    // height: 30rem;
    .aa-a {
      cursor: pointer;
      display: inline-block;
      background-color: #FFFFFF;
      position: relative;
      width: 30rem;
      height: 14rem;
      margin-bottom: 2rem;
      margin-right: 2rem;

      // display: flex;
      // justify-content: center;
      // align-items: center;
      .zza {
        width: 4rem;
        height: 4rem;
        position: absolute;
        top: 3rem;
        left: 2rem;
      }

      .zzb {
        font-size: 1.8rem;
        font-weight: bold;
        position: absolute;
        top: 3.8rem;
        left: 8rem;
      }

      .kuan {
        width: 28rem;
        height: 0;
        border: #CCD2DD 1px dashed;
        position: absolute;
        left: 1rem;
        top: 9rem;
      }

      .zzc {
        width: 1.5rem;
        height: 1.5rem;
        position: absolute;
        left: 2rem;
        top: 10.5rem;
      }

      .ccd {
        font-size: 0.7rem;
        position: absolute;
        color: #9BA0A3;
        left: 4.2rem;
        top: 10rem;
      }

      .xkuan {
        height: 1rem;
        border: #CCD2DD 1px dashed;
        position: absolute;
        left: 14rem;
        top: 11rem;
      }

      .cce {
        width: 1.5rem;
        height: 1.5rem;
        position: absolute;
        left: 15.5rem;
        top: 10.8rem;
      }

      .ccf {
        font-size: 0.7rem;
        color: #858A8E;
        position: absolute;
        left: 17.7rem;
        top: 10.5rem;
      }

      .ccg {
        font-size: 0.7rem;
        color: #858A8E;
        position: absolute;
        left: 20.5rem;
        top: 10.5rem;
      }
    }
  }

  .foots {
    width: 100%;
    // margin-top:20rem;
  }
}

.mynav-css {
  background-color: #FFFFFF;
  height: 50%;
}

.title-css {

  cursor: pointer;
}
</style>