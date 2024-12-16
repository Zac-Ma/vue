<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>

        <div class="tou">
          <div class="cc">产业头条</div>
          <!-- <div class="ll">健全政府服务保障,助力产业高质量发展</div> -->
          <div class="ss">
            <!-- 模糊查询 -->
            <el-input placeholder="请输入新闻主题或内容" v-model="input2" @keyup.native.enter="search">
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
        <div class="list">
          <div class="item" v-for="item in newsList" @click="openUrl(`/publicService/newsDetail?id=${item.id}`)">

            <div v-if="item.listTemplate == 1" class="type1">
              <div class="left">
                <div class="title">{{ item.title }}</div>
                <div class="bottom">
                  <div>{{ item.author }}</div>
                  <div>{{ item.commentCount }}评论</div>
                  <div>{{ item.createTime }}</div>
                </div>
              </div>
              <div class="image">
                <img :src="'/api' + item.image" alt="">
              </div>
            </div>

            <div v-if="item.listTemplate == 2" class="type2">
              <div class="image">
                <img :src="'/api' + item.image" alt="">
              </div>
              <div class="left">
                <div class="title">{{ item.title }}</div>
                <div class="bottom">
                  <div>{{ item.author }}</div>
                  <div>{{ item.commentCount }}评论</div>
                  <div>{{ item.createTime }}</div>
                </div>
              </div>

            </div>

            <div v-if="item.listTemplate == 3" class="type3">
              <div class="title">{{ item.title }}</div>
              <div class="image">
                <img :src="'/api' + item.image" alt="">
              </div>
              <div class="bottom">
                <div>{{ item.author }}</div>
                <div>{{ item.createTime }}</div>
              </div>
            </div>

            <div v-if="item.listTemplate == 4" class="type4">
              <div class="title">{{ item.title }}</div>
              <div class="image">
                <img :src="'/api' + item.image.split(',')[0]" alt="">
                <img :src="'/api' + item.image.split(',')[1]" alt="">
                <img :src="'/api' + item.image.split(',')[2]" alt="">
                <!-- <img :src="'/api' + item.image.split(',')[3]" alt=""> -->
              </div>
              <div class="bottom">
                <div>{{ item.author }}</div>
                <div>{{ item.createTime }}</div>
              </div>
            </div>

            <div v-if="item.listTemplate == 5" class="type5">
              <div class="title">{{ item.title }}</div>

              <div class="bottom">
                <div>{{ item.author }}</div>
                <div>{{ item.createTime }}</div>
              </div>
            </div>


          </div>
        </div>

        <!-- 分页器 -->
        <el-pagination small style="margin: 10px 0" @size-change="handleSizeChange"
          @current-change="handleCurrentChange" :current-page="pageNum" :page-size="pageSize" background
          layout="->,total, prev, pager, next, jumper" :total="count">
        </el-pagination>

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

import { searchByCondition, hotSearch } from '@/api/menhu/news'


export default {
  data() {
    return {
      input2: '',
      hot: [],

      newsList: [],

      count: 0,
      pageNum: 1,
      pageSize: 10
    }

  },
  //引入组件
  components: {
    MyHeaderMobile,
    MyNavigationBarMobile
  },
  methods: {
    openUrl(url, e) {
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },

    search() {
      let params = {
        str: this.input2,
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      searchByCondition(params).then(response => {
        this.count = response.total
        this.newsList = response.rows
      })
    },

    //翻页
    handleSizeChange(val) {
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.pageNum = val

      let params = {
        str: this.input2,
        pageNum: this.pageNum,
        pageSize: this.pageSize
      }
      searchByCondition(params).then(response => {
        this.count = response.total
        this.newsList = response.rows
      })
    }


  },

  mounted() {
    //加载热门搜索
    let params = {

    }
    hotSearch(params).then(res => {
      this.hot = res.data
    })

    params = {
      pageNum: this.pageNum,
      pageSize: this.pageSize
    }
    searchByCondition(params).then(response => {
      this.count = response.total
      this.newsList = response.rows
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

  .tou {
    width: 100%;
    height: 60rem;
    background-image: url(../../assets/img/bannerMobile.png);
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

      ::v-deep .el-input__inner {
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
}

.el-main {
  width: 90%;
  margin: 0 auto;
  padding: 0;


  .list {
    width: 100%;
    margin: 3rem auto;

    .item {
      width: 100%;
      margin: 3rem 0;
      cursor: pointer;

      .type1 {
        display: flex;

        .left {
          width: 65%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .title {
            font-size: 5rem;
            font-weight: bold;
            padding-left: 2rem;
            padding-top: 2rem;
          }

          .bottom {
            display: flex;
            justify-content: start;
            padding-left: 2rem;
            padding-bottom: 2rem;

            >div {
              margin-right: 2rem;
              font-size: 2.5rem;
              color: rgb(208, 192, 182);
            }
          }

        }

        .image {
          width: 35%;

          img {
            width: 100%;
            height: 35rem;
          }
        }
      }

      .type2 {
        display: flex;

        .left {
          width: 65%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: end;

          .title {
            font-size: 5rem;
            font-weight: bold;
            padding-left: 2rem;
            padding-top: 2rem;
          }

          .bottom {
            display: flex;
            justify-content: start;
            padding-left: 2rem;
            padding-bottom: 2rem;

            >div {
              margin-right: 2rem;
              font-size: 2.5rem;
              color: rgb(208, 192, 182);
            }
          }

        }

        .image {
          width: 35%;

          img {
            width: 100%;
            height: 35rem;
          }
        }
      }

      .type3 {
        display: flex;
        flex-direction: column;

        .title {
          font-size: 5rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .image {
          width: 100%;
          margin: 2rem 0;

          img {
            display: block;
            width: 100%;
            height: 60rem;
          }
        }

        .bottom {
          display: flex;
          justify-content: start;

          >div {
            margin-right: 2rem;
            font-size: 2.5rem;
            color: rgb(208, 192, 182);
          }
        }
      }

      .type4 {
        display: flex;
        flex-direction: column;

        .title {
          font-size: 5rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .image {
          width: 100%;
          display: flex;
          justify-content: space-between;
          margin: 2rem 0;

          img {
            display: block;
            width: 33%;
            height: 30rem;
          }
        }

        .bottom {
          display: flex;
          justify-content: start;

          >div {
            margin-right: 2rem;
            font-size: 2.5rem;
            color: rgb(208, 192, 182);
          }
        }
      }

      .type5 {
        height: 20rem;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;

        .title {
          font-size: 5rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          display: flex;
          justify-content: start;

          >div {
            margin-right: 2rem;
            font-size: 2.5rem;
            color: rgb(208, 192, 182);
          }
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

.active {
  background-color: #1492FF;
  color: white;
}

.title-css {

  cursor: pointer;
}
</style>