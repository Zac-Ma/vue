<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="服务商"></MyNavigationBar>


      </el-header>

      <el-main>
        <div class="main">
          <div class="f1">
            <img v-if="companyInfo.enterpriseLogo" :src="'/api' + companyInfo.enterpriseLogo" alt="">
            <div class="dt" v-else>{{ companyInfo.shortName }}</div>
            <div>
              <div>{{ companyInfo.companyName }}</div>
              <div>统一社会信用代码：{{ companyInfo.creditCode }}&nbsp;&nbsp;&nbsp;企业地址：{{ companyInfo.companyRegisteredAddress }}</div>
               <div class="sanhang">{{ companyInfo.natureOfBusiness }}</div>
              <div @click="$router.push(`/publicService/contact?creditCode=${companyInfo.creditCode}`)">立即联系</div>
            </div>
          </div>

          <div class="f2">
            <div class="active" @click="go(0, $event)">企业简介</div>
            <div @click="go(1, $event)">服务产品</div>
            <div @click="go(2, $event)">解决方案</div>
            <div @click="go(3, $event)">项目案例</div>
            <div @click="go(4, $event)">企业视频</div>
          </div>

          <div v-if="active == 0" class="f31">
            <div v-html="companyInfo.description"></div>
          </div>

          <div v-if="active == 1" class="f32">
            <div v-for="(item, i) in productList" class="list" @click="$router.push(`/publicService/productsDetail?id=${item.id}`)">
              <img :src="'/api' + item.icon" alt="">
              <div>
                <div class="d1"><span>{{ item.productName }}</span>{{ item.productClassification }}</div>
                <div class="d2">{{ item.description }}</div>
                <div class="d3" v-if="item.productLabeling">产品标签:<div v-for="(item2, j) in item.productLabeling.split(',').slice(0,5)">{{ item2 }}</div>
                </div>
              </div>
              <div class="right">
                <span>{{ item.priceRange }}</span>
                <button @click="$router.push(`/publicService/productsDetail?id=${item.id}`)">查看详情</button>
              </div>
            </div>
            <!-- 分页器 -->
            <el-pagination style="margin-top: 10px" @size-change="handleSizeChange1"
              @current-change="handleCurrentChange1" :current-page="pageNum" :page-size="pageSize" background
              layout="->,total, prev, pager, next, jumper" :total="count">
            </el-pagination>
          </div>

          <div v-if="active == 2" class="f33">
            <div v-for="(item, i) in schemeList" class="list" @click="$router.push(`/publicService/schemeDetail?id=${item.id}`)">
              <img :src="'/api' + item.icon" alt="">
              <div>
                <div class="d1"><span>{{ item.solutionName }}</span></div>
                <div class="d2">{{ item.description }}</div>
                <div class="d3" v-if="item.schemeLabel">产品标签:<div v-for="(item2, j) in item.schemeLabel.split(',').slice(0, 5)">{{ item2 }}</div>
                </div>
              </div>
              <div class="right">
                <span>{{ item.priceRange }}</span>
                <button @click="$router.push(`/publicService/schemeDetail?id=${item.id}`)">查看详情</button>
              </div>
            </div>
            <!-- 分页器 -->
            <el-pagination style="margin-top: 10px" @size-change="handleSizeChange2"
              @current-change="handleCurrentChange2" :current-page="pageNum" :page-size="pageSize" background
              layout="->,total, prev, pager, next, jumper" :total="count">
            </el-pagination>
          </div>

          <div v-if="active == 3" class="f34">
            <div class="list">
              <div v-for="(item, i) in projectList" class="listitem"
                @click="$router.push(`/publicService/projectDetail?id=${item.id}`)">
                <img :src="'/api' + item.icon" alt="">
                <div class="yi">{{ item.projectCaseName }}</div>
                <div class="er" v-if="item.schemeLabel">
                  <span>案例标签</span>
                  <div v-for="(item2, j) in item.schemeLabel.split(',').slice(0, 2)">{{ item2 }}</div>
                </div>
                <div class="san"></div>
                <!-- <img src="@/assets/img/login.png" alt=""> -->
              </div>
            </div>
            <!-- 分页器 -->
            <el-pagination style="margin-top: 10px" @size-change="handleSizeChange3"
              @current-change="handleCurrentChange3" :current-page="pageNum" :page-size="pageSize" background
              layout="->,total, prev, pager, next, jumper" :total="count">
            </el-pagination>
          </div>

          <div v-if="active == 4" class="f35">
            <div v-for="(item, i) in videoList" class="list">
              <video controls :src="'/api' + item.videoFilePath"></video>
            </div>

            <!-- 分页器 -->
            <el-pagination style="margin-top: 10px" @size-change="handleSizeChange4"
              @current-change="handleCurrentChange4" :current-page="pageNum" :page-size="pageSize" background
              layout="->,total, prev, pager, next, jumper" :total="count">
            </el-pagination>
          </div>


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
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoot from '@/components/menhu/MyFoot.vue'
import MyFoots from '@/components/menhu/MyFoots.vue'
import { getCompanyInformation, listCompanyProduct, listCompanySolution, listCompanyProjectCases, listCompanyVideo } from '@/api/menhu/service'

export default {
  data() {
    return {
      active: 0,

      pageNum: 1,
      pageSize: 10,
      count: 10,
      companyInfo: {},
      productList: [],
      schemeList: [],
      projectList: [],
      videoList: []

    }

  },
  //引入组件
  components: {
    MyFoots,
    MyFoot,
    MyHeader,
    MyNavigationBar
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



    //翻页1
    handleSizeChange1(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange1(val) {
      this.pageNum = val

      let params = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        creditCode: this.$route.query.creditCode,
      }

      listCompanyProduct(params).then(res => {
        this.productList = res.rows
        this.count = res.total
      })
    },

    //翻页2
    handleSizeChange2(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange2(val) {
      this.pageNum = val
      let params = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        creditCode: this.$route.query.creditCode,
      }

      listCompanySolution(params).then(res => {
        this.schemeList = res.rows
        this.count = res.total
      })
    },

    //翻页3
    handleSizeChange3(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange3(val) {
      this.pageNum = val
      let params = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        creditCode: this.$route.query.creditCode,
      }

      listCompanyProjectCases(params).then(res => {
        this.projectList = res.rows
        this.count = res.total
      })
    },

    //翻页4
    handleSizeChange4(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange4(val) {
      this.pageNum = val

      let params = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        creditCode: this.$route.query.creditCode,
      }

      listCompanyVideo(params).then(res => {
        this.videoList = res.rows
        this.count = res.total
      })

    },

  },



  mounted() {
    //加载公司信息
    let id = this.$route.query.id;
    getCompanyInformation(id).then(res => {
      this.companyInfo = res.data
    })
    //加载公司服务产品
    let params = {
      pageNum: this.pageNum,
      pageSize: this.pageSize,
      creditCode: this.$route.query.creditCode,
    }

    listCompanyProduct(params).then(res => {
      this.productList = res.rows
      this.count = res.total
    })

    //加载公司解决方案
    params = {
      pageNum: this.pageNum,
      pageSize: this.pageSize,
      creditCode: this.$route.query.creditCode,
    }

    listCompanySolution(params).then(res => {
      this.schemeList = res.rows
      this.count = res.total
    })

    //加载公司项目案例
    params = {
      pageNum: this.pageNum,
      pageSize: this.pageSize,
      creditCode: this.$route.query.creditCode,
    }

    listCompanyProjectCases(params).then(res => {
      this.projectList = res.rows
      this.count = res.total
    })

    //加载公司视频
    params = {
      pageNum: this.pageNum,
      pageSize: this.pageSize,
      creditCode: this.$route.query.creditCode,
    }

    listCompanyVideo(params).then(res => {
      this.videoList = res.rows
      this.count = res.total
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

  .zjzw-head {
    width: 100%;
    height: 10rem;
    display: flex;
    justify-content: center;
    position: relative;
    float: left;

    img {
      position: absolute;
      width: 5rem;
      height: 5rem;
      left: 25rem;
      top: 1.8rem;
    }

    p {
      position: absolute;
      font-size: 1.6rem;
      display: inline-block;
      display: flex;
      top: 1.2rem;
      left: 33rem;

      span {
        display: inline-block;
        position: absolute;
        font-size: 3.2rem;
        font-weight: 500;
        letter-spacing: 2px;
        padding-top: 1.6rem;
        white-space: nowrap;
        left: 0.15rem;

      }

    }

    .qy {
      width: 5rem;
      height: 3rem;
      position: absolute;
      left: 62rem;
      top: 4rem;
      border: 1px solid #999;
      border-radius: 1rem;
      text-align: center;
      line-height: 3rem;
    }

    div {
      height: 2rem;
      position: absolute;
      right: 29rem;
      top: 1.1rem;

      .ce {
        // color: #575757;
        font-size: 1.8rem;
        // font-weight: bold;
        position: absolute;
        right: 30rem;
        top: 1rem;
      }

      span {

        display: inline-block;
        position: absolute;
        font-size: 1rem;
        font-weight: 500;
        letter-spacing: 2px;
        padding-top: 1.6rem;
        white-space: nowrap;
        left: 0.15rem;
        top: 4rem;
      }

      button {
        display: inline-block;
        position: absolute;
        color: red;
        white-space: nowrap;
        left: 9rem;
        top: 5.6rem;
        cursor: pointer;
      }
    }
  }

  .daohanglan {
    margin: 0;
    padding: 0;
    width: 100%;
    display: flex;
    justify-content: space-between;

    background-color: #1492FF;

    ul {
      display: flex;
      justify-content: center;
      padding-left: 19rem;

      li {
        display: block;
        padding: 0.8rem 5rem;
        font-size: 2rem;
        color: #fff;
      }

      .active {
        font-weight: bold;
      }

    }
  }


}

.el-main {
  padding: 0;

  .main {
    width: 80%;
    margin: 2rem auto;

    .f1 {
      width: 100%;

      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-evenly;

      img {
        width: 25%;
        display: block;
        margin: 1rem 0;
      }

      .dt {
        width: 25%;
        height: 25rem;
        background-color:#8CA3CD;
        color: #fff;
        font-size: 5rem;
        padding: 4rem 3rem 4rem 9rem;
        line-height: 6rem;
        letter-spacing: 3rem;
      }

      div {
        width: 60%;

        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        margin: 2rem 0;

        div:nth-child(1) {
          width: 100%;
          font-size: 2rem;
          font-weight: bold;
          margin-top: 3rem;
        }

        div:nth-child(2) {
          width: 100%;

        }

        div:nth-child(3) {
          width: 100%;

        }

        div:nth-child(4) {
          width: 20%;
          background-color: #1492FF;
          color: white;
          text-align: center;
          font-weight: bold;
          padding: 1rem 0;
        }
      }

    }

    .f2 {
      display: flex;
      justify-content: start;
      font-size: 2rem;
      background-color: white;
      margin: 1rem 0;

      div {
        padding: 1rem 5rem;
        cursor: pointer;
      }
    }

    .f31 {
      width: 100%;

      ::v-deep img {
        width: 100%;
      }

      div {
        background-color: #fff;
      }
    }

    .f32 {
      .list {
        border-top: 1px solid #e7e7e7;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 0;
        cursor: pointer;

        img {
          width: 20%;
          height: 15rem;
        }

        >div {
          width: 60%;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;

          .d1 {
            color: #999;
            font-size: 1.5em;

            span {
              font-size: 1.5em;
              font-weight: bold;
              color: black;
              padding-right: 1rem;
            }
          }

          .d2 {
            margin: 1rem 0;
            color: #999;
            font-size: 1.5em;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
          }

          .d3 {
            display: flex;
            align-items: center;
            color: #999;
            font-size: 1.5em;
            height: 5rem;

            div {
              height: 50%;
              display: flex;
              align-items: center;
              background-color: rgb(241, 249, 255);
              color: rgb(48, 154, 255);
              margin: 0 1rem;
              padding: 1rem;
            }
          }
        }

        .right {
          width: 10%;
          height: 10rem;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;

          span {
            color: red;
            text-align: center;
          }

          button {
            height: 5rem;
            background-color: rgb(20, 146, 255);
            color: white;
          }
        }

      }
    }

    .f33 {
      .list {
        border-top: 1px solid #999;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 0;
        cursor: pointer;

        img {
          width: 20%;
          height: 15rem;
        }

        >div {
          width: 60%;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;

          .d1 {
            color: #999;
            font-size: 1.5em;

            span {
              font-size: 1.5em;
              font-weight: bold;
              color: black;
              padding-right: 1rem;
            }
          }

          .d2 {
            margin: 1rem 0;
            color: #999;
            font-size: 1.5em;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
          }

          .d3 {
            display: flex;
            align-items: center;
            color: #999;
            font-size: 1.5em;
            height: 5rem;

            div {
              height: 50%;
              display: flex;
              align-items: center;
              background-color: rgb(241, 249, 255);
              color: rgb(48, 154, 255);
              margin: 0 1rem;
              padding: 1rem;
            }
          }
        }

        .right {
          width: 10%;
          height: 10rem;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;

          span {
            color: red;
            text-align: center;
          }

          button {
            height: 5rem;
            background-color: rgb(20, 146, 255);
            color: white;
          }
        }

      }
    }

    .f34 {
      .list {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        justify-content: start;
        cursor: pointer;

        .listitem {
          margin: 1.8rem;
          width: 22%;
          height: 22rem;
          border: 1px solid #eee;
          border-radius: 1rem;
          box-shadow: 2px 2px 2px 1px rgba(#000, 0.3);
          display: flex;
          flex-direction: column;

          img:first-child {
            display: block;
            width: 90%;
            height: 50%;
            margin: 1rem auto;
          }

          .yi {
            font-size: 2rem;
            font-weight: bold;
            padding-left: 1rem;
            margin-bottom: 1rem;
          }

          .er {
            display: flex;
            font-size: 1rem;
            padding-left: 1rem;



            div {
              width: 30%;
              text-align: center;
              margin: 0 0.5rem;
              background-color: rgb(229, 239, 246);
            }
          }

          img:last-child {
            display: block;
            width: 10%;
            height: 10%;
            margin: 1rem
          }
        }

      }
    }

    .f35 {
      .list {
        width: 100%;

        video {
          border: 1px solid #999;
          border-radius: 2rem;
          box-shadow: 2px 2px 2px 1px rgba(#000, 0.3);
          width: 80%;
          display: block;
          margin: 5rem auto;
          padding: 3rem;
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