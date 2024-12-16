<template>
  <div class="home">
    <el-container>
      <el-header style="height: 15%;">
        <MyHeaderMobile></MyHeaderMobile>
        <MyNavigationBarMobile></MyNavigationBarMobile>

      </el-header>

      <el-main>
        <div class="main">
          <div class="f1">{{ newsData.title }}</div>
          <div class="f2">
            <div class="f21">{{ newsData.createTime }} {{ newsData.author }}</div>
            <div class="f22">来源: {{ newsData.websiteName }}</div>
          </div>
          <div v-html="newsData.content" class="f3"></div>
          <div class="f4"><a :href="newsData.url">查看原文</a></div>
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

import { getNews } from '@/api/menhu/news'


export default {
  data() {
    return {
      newsData: {}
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


  },

  mounted() {
    //加载新闻信息
    let id = this.$route.query.id;
    getNews(id).then(res => {
      this.newsData = res.data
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
  width: 90%;
  margin: 0 auto;
  padding: 0;

  .main {
    width: 100%;
    display: flex;
    flex-direction: column;
    margin-bottom: 2rem;

    .f1 {
      margin: 2rem 0;
      font-size: 6rem;
      text-align: center;
    }

    .f2 {
      margin: 2rem 0;
      display: flex;
      flex-direction: column;

      .f21 {
        margin: 1rem 0;
        font-size: 2.5rem;
      }

      .f22 {
        margin: 1rem 0;
        font-size: 2.5rem;
      }
    }

    .f3 {
      margin: 2rem 0;
      font-size: 2.5rem;

      ::v-deep img{
        width: 100%;
      }
    }

    .f4 {
      text-align: right;
      font-size: 2.5rem;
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

::v-deep .ql-size-huge {
  font-size: 32px;
}

::v-deep .ql-size-large {
  font-size: 18px;
}

::v-deep .ql-size-small {
  font-size: 10px;
}

::v-deep .ql-align-center {
  text-align: center;
}

::v-deep .ql-video.ql-align-center {
  display: block;
  margin: 0 auto;
}
</style>