<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeader></MyHeader>
        <MyNavigationBar fa-msg="产业资讯"></MyNavigationBar>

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
        <el-pagination style="margin: 10px 0" @size-change="handleSizeChange" @current-change="handleCurrentChange"
          :current-page="pageNum" :page-size="pageSize" background layout="->,total, prev, pager, next, jumper"
          :total="count">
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
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'

import { searchByCondition,hotSearch } from '@/api/menhu/news'


export default {
  data() {
    return {
      input2: '',
      hot:[],

      newsList: [],

      count: 0,
      pageNum: 1,
      pageSize: 10
    }

  },
  //引入组件
  components: {
    MyHeader,
    MyNavigationBar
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
  background-color: #fff;
}

.el-header {
  width: 100%;

  margin: 0;
  padding: 0;


  .tou {
    position: relative;
    width: 100%;
    height: 25rem;
    background-image: url(../../assets/img/banner.png);
    background-size: cover;
    display: flex;

    // float: left
    .cc {
      width: 100%;
      font-size: 2.5rem;
      color: #fff;
      font-weight: bold;
      display: flex;
      margin-top: 5rem;
      justify-content: center;
      letter-spacing: 3px;
    }

    .ll {
      // width: 100%;
      position: absolute;
      left: 63rem;
      top: 9rem;
      color: #fff;
      padding-top: 1rem;
      font-size: 1.5rem;
      letter-spacing: 4px;
      display: block;
    }

    .ss {
      // width: 100%;
      position: absolute;
      top: 14rem;
      left: 50rem;
      width: 65rem;
      display: block;

      i {
        position: absolute;
        top: 50%;
        left: -2rem;
        transform: translateY(-50%);
        display: block;
      }
    }

    .rm {
      position: absolute;
      top: 20rem;
      left: 65rem;
      color: #fff;
      display: block;

      span {
        margin: 0 1rem;
      }
    }
  }
}

.el-main {
  width: 60%;
  margin: 0 auto;
  padding: 0;


  .list {
    width: 80%;
    margin: 3rem 12rem;

    .item {
      width: 100%;
      margin: 3rem 0;
    cursor: pointer;

      .type1 {
        display: flex;

        .left {
          width: 75%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .title {
            font-size: 2rem;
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
              font-size: 1.5rem;
              color: rgb(208, 192, 182);
            }
          }

        }

        .image {
          width: 25%;

          img {
            width: 100%;
            height: 20rem;
          }
        }
      }

      .type2 {
        display: flex;

        .left {
          width: 75%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: end;

          .title {
            font-size: 2rem;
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
              font-size: 1.5rem;
              color: rgb(208, 192, 182);
            }
          }

        }

        .image {
          width: 55%;

          img {
            width: 100%;
            height: 20rem;
          }
        }
      }

      .type3 {
        display: flex;
        flex-direction: column;

        .title {
          font-size: 2rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .image {
          width: 100%;
          margin: 2rem 0;

          img {
            display: block;
            width: 100%;
            height: 40rem;
          }
        }

        .bottom {
          display: flex;
          justify-content: start;

          >div {
            margin-right: 2rem;
            font-size: 1.5rem;
            color: rgb(208, 192, 182);
          }
        }
      }

      .type4 {
        display: flex;
        flex-direction: column;

        .title {
          font-size: 2rem;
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
            height: 20rem;
          }
        }

        .bottom {
          display: flex;
          justify-content: start;

          >div {
            margin-right: 2rem;
            font-size: 1.5rem;
            color: rgb(208, 192, 182);
          }
        }
      }

      .type5 {
        height: 7rem;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;

        .title {
          font-size: 2rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          display: flex;
          justify-content: start;

          >div {
            margin-right: 2rem;
            font-size: 1.5rem;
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