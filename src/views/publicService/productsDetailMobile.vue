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
            <img v-if="productInfo.icon" :src="'/api' + productInfo.icon" alt="">
            <div class="dt" v-else>{{ productInfo.productName }}</div>
            <div>
              <div class="yi">
                <div class="le">{{ productInfo.productName }}</div>
                <div class="ri">{{ productInfo.companyName }}</div>
              </div>
              <div class="er">{{ productInfo.description }}</div>
              <div class="san">
                <div class="la" v-for="(item2, j) in label">{{ item2 }}</div>
                <span v-if="labelNum > 2" class="more" @click="loadMore">更多</span>
              </div>
              <div class="si" @click="$router.push(`/publicService/contact?creditCode=${productInfo.creditCode}`)">立即联系</div>
            </div>
          </div>

          <div class="f2">
            <div class="active" @click="go(0, $event)">产品简介</div>
            <div @click="go(1, $event)">产品案例</div>
            <div @click="go(2, $event)">产品资料</div>

          </div>

          <div v-if="active == 0" class="f31">
            <div v-html="productInfo.productDetails"></div>
          </div>
          <div v-if="active == 1" class="f32">
            <div v-html="productInfo.customerStories"></div>
          </div>

          <div v-if="active == 2" class="f33">
            <!-- <div v-if="productInfo.enclosure" class="fj" @click="downloadFile(productInfo.enclosure)"> -->
            <div v-if="productInfo.enclosure" class="fj" @click="openViewFile(productInfo.enclosure)">
              <img v-if="fileSuffix == 'doc'" src="@/assets/img/doc.png" alt="">
              <img v-else-if="fileSuffix == 'xls'" src="@/assets/img/xls.png" alt="">
              <img v-else-if="fileSuffix == 'pdf'" src="@/assets/img/pdf.png" alt="">
              <img v-else-if="fileSuffix == 'ppt'" src="@/assets/img/ppt.png" alt="">
              <div>{{ productInfo.enclosureName }}</div>
            </div>
            <div v-else class="wfj">暂无附件</div>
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
import { getCompanyProduct } from '@/api/menhu/products'
import { downloadResource } from '@/utils/request'

export default {
  data() {
    return {
      active: 0,

      productInfo: {},
      label: [],
      labelNum: [],

      fileSuffix: ''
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


    loadMore() {
      let id = this.$route.query.id;
      getCompanyProduct(id).then(res => {
        this.label = res.data.productLabeling.split(',')
      })
      this.labelNum = -1  //不再显示"更多"按钮
    },

    downloadFile(url) {
      let list = url.split("/");
      let fileName = list[list.length - 1];
      let params = {
        resource: url
      }
      downloadResource(`/common/download/resource?resource=${params.resource}`, params, fileName)

    },
    openViewFile(url1) {
      let url = '/api' + url1
      window.open(url, '_target')
    },

  },



  created() {
    //加载产品信息
    let id = this.$route.query.id;
    getCompanyProduct(id).then(res => {
      this.productInfo = res.data
      this.label = res.data.productLabeling.split(',').slice(0, 2)
      this.labelNum = res.data.productLabeling.split(',').length

      if(res.data.enclosure) this.fileSuffix = res.data.enclosure.split('.')[res.data.enclosure.split('.').length - 1]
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
      background-color: white;

      ::v-deep img {
        width: 100%;
      }

      div {
        width: 100%;
      }
    }

    .f32 {
      width: 100%;
      background-color: white;

      ::v-deep img {
        width: 100%;
      }

      div {
        width: 100%;
      }
    }

    .f33 {
      width: 100%;
      background-color: white;
      padding: 3rem;

      .fj {
        width: 30%;
        height: 35rem;
        border: 1px solid #999;
        border-radius: 2rem;
        box-shadow: 2px 2px 2px 1px rgba(#000000, 0.4);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;

        img {
          width: 50%;
        }

        div {
          padding: 0 2rem;
          font-size: 4rem;
          font-weight: bold;
        }
      }

      .wfj {
        font-size: 4rem;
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