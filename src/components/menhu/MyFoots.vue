<template>
  <div class="da" v-if="footsData.length != 0">
    <div class="da-a">
      <ul>
        <li class="hand-css" @click="openUrl(footsData[10].url)">{{ footsData[10].configValue }}</li>
        <li class="hand-css" @click="openUrl(footsData[11].url)">{{ footsData[11].configValue }}</li>
        <li class="hand-css" @click="openUrl(footsData[12].url)">{{ footsData[12].configValue }}</li>
        <li class="hand-css" @click="openUrl(footsData[13].url)">{{ footsData[13].configValue }}</li>
      </ul>
    </div>
    <div class="da-b">
      <div class="zuo-a">
        <span>联系我们</span>
        <span>地址：{{ footsData[14].configValue }}</span>
        <span>技术支持电话：{{ footsData[15].configValue }}</span>
      </div>
      <div class="zhong-a">
        <span>相关网站</span>
        <span class="hand-css" @click="openUrl(footsData[16].url)">{{ footsData[16].configValue }}</span>
        <span class="hand-css" @click="openUrl(footsData[17].url)">{{ footsData[17].configValue }}</span>
      </div>
      <div class="rig-a">

        <div class="cca">
          <img src="//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web1/site/picture/1730/2209211924324237280.png
" alt="">
          <span>{{ footsData[18].configValue }}</span>
          <div class="hha"><img :src="'/api' + footsData[18].image" alt=""></div>
        </div>
        <div class="ccb">
          <img src="	//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web1/site/picture/1730/2209211924324237280.png
" alt="">
          <span>{{ footsData[19].configValue }}</span>
          <div class="hhb"><img :src="'/api' + footsData[19].image" alt=""></div>
        </div>
        <div class="ccc">
          <img src="	//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web1/site/picture/1730/2209211924324237280.png
" alt="">
          <span>{{ footsData[20].configValue }}</span>
          <div class="hhc"><img :src="'/api' + footsData[20].image" alt=""></div>
        </div>

      </div>
    </div>
    <div class="da-c"></div>
    <div class="da-d">
      <span>{{ footsData[21].configValue }}</span>
      <span>主办</span>
      <span>{{ footsData[22].configValue }}</span>
      <span>承办</span>
      <span>{{ footsData[23].configValue }}</span>
      <span>建设管理</span>
      <span>网站标识码：{{ footsData[24].configValue }}</span>
      <span>浙公网安备 {{ footsData[25].configValue }}</span>
      <span>{{ footsData[26].configValue }}</span>
      <img class="t1"
        src="//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web1/site/picture/1316/2009212042233771546.png"
        alt="">
      <img class="t2"
        src="//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web1/site/picture/1316/2009212042233771546.png"
        alt="">
      <!-- <img class="t3" src="//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web1/site/picture/1508/2201192032220961326.png" alt="">  -->
      <img class="t4"
        src="//zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web1/site/script/zjzwfw-2019/red.png"
        alt="">
      <img class="t5" src="https://zfwzgl.www.gov.cn/exposure/images/jiucuo.png?v=3300000069" alt="">
    </div>
  </div>
</template>

<script>
import { headerAndFootData } from "@/api/menhu/homeView"

export default {
  data() {
    return {
      footsData: [],

    }
  },
  methods: {
    openUrl(url) {
      window.open(url)
    },
  },

  created() {
    let params = {
      pageNum: 1,
      pageSize: 50
    }
    headerAndFootData(params).then(res => {
      this.footsData = res.rows
    })
  },
}
</script>

<style lang="scss" scoped>
.da {
  width: 100%;
  background-color: #4497F7;

  // height: 40rem;
  // position: relative;
  .da-a {
    display: flex;
    justify-content: center;
    // align-items: center;
    // background-color: #fff;
    margin-left: 10rem;
    margin-right: 15rem;
  }

  li {
    display: flex;
    display: inline-block;
    margin-left: 5rem;
    background-color: #57A2F8;
    color: #F4FFFF;
    font-size: 1.6rem;
    height: 4rem;
    flex: 1;
    width: 25rem;
    text-align: center;
    line-height: 4rem;
    margin-top: 4rem;
    flex: 1;
  }

  .da-b {
    display: flex;
    justify-content: center;
    // align-items: center;
    // background-color: #fff;
    margin-left: 12rem;
    margin-right: 10rem;
    // background-color: #fff;
    margin-top: 3rem;

    .zuo-a {
      background-color: #57A2F8;
      width: 35rem;
      height: 15rem;
      margin-right: 4rem;
      position: relative;

      span:nth-child(1) {
        color: #FFFFFF;
        font-size: 1.6rem;
        position: absolute;
        top: 1.8rem;
        left: 2rem;
        font-weight: bold;
      }

      span:nth-child(2) {
        color: #EFF6FE;
        // color: red;

        position: absolute;
        top: 7rem;
        left: 2rem;
        font-weight: bold;
        font-size: 1.2rem;
      }

      span:nth-child(3) {
        color: #EFF6FE;
        font-size: 1.2rem;
        position: absolute;
        top: 10rem;
        left: 2rem;
        font-weight: bold;
      }
    }

    .zhong-a {
      background-color: #57A2F8;
      width: 35rem;
      height: 15rem;
      margin-right: 4rem;
      position: relative;

      span:nth-child(1) {
        color: #FFFFFF;
        font-size: 1.6rem;
        position: absolute;
        top: 1.8rem;
        left: 2rem;
        font-weight: bold;
      }

      span:nth-child(2) {
        color: #EFF6FE;
        font-size: 1.2rem;
        position: absolute;
        top: 7rem;
        left: 2rem;
        font-weight: bold;
      }

      span:nth-child(3) {
        color: #EFF6FE;
        font-size: 1.2rem;
        position: absolute;
        top: 10rem;
        left: 2rem;
        font-weight: bold;
      }
    }

    .rig-a {
      // background-color:#57A2F8;
      width: 35rem;
      height: 15rem;
      margin-right: 4rem;

      .cca {
        position: relative;
        width: 30rem;
        height: 4.5rem;
        color: #FFFFFF;
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 0.7rem;
        background-color: #57A2F8;
        line-height: 4.5rem;

        span {
          position: absolute;
          padding-left: 1rem;
          left: 5rem;
        }

        img {
          position: absolute;
          width: 3rem;
          height: 3rem;
          display: inline-block;
          top: 0.8rem;
          left: 2rem;
        }

      }

      .ccb {
        position: relative;
        width: 30rem;
        height: 4.5rem;
        color: #FFFFFF;
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 0.7rem;
        background-color: #57A2F8;
        line-height: 4.5rem;

        span {
          position: absolute;
          padding-left: 1rem;
          left: 5rem;
        }

        img {
          position: absolute;
          width: 3rem;
          height: 3rem;
          display: inline-block;
          top: 0.8rem;
          left: 2rem;
        }
      }

      .ccc {
        position: relative;
        width: 30rem;
        height: 4.5rem;
        color: #FFFFFF;
        font-size: 1.5rem;
        font-weight: bold;
        background-color: #57A2F8;
        line-height: 4.5rem;

        span {
          position: absolute;
          padding-left: 1rem;
          left: 5rem;
        }

        img {
          position: absolute;
          width: 3rem;
          height: 3rem;
          display: inline-block;
          top: 0.8rem;
          left: 2rem;
        }
      }

      .hha {
        position: absolute;
        top: -31.2rem;
        // left: 2rem;
        display: none;
        left: -2rem;

        img {
          width: 30rem;
          height: 30rem;
        }
      }

      .hhb {
        position: absolute;
        top: -31.2rem;
        left: -2rem;
        display: none;

        img {
          width: 30rem;
          height: 30rem;
        }
      }

      .hhc {
        position: absolute;
        top: -31.2rem;
        left: -2rem;
        display: none;

        img {
          width: 30rem;
          height: 30rem;
        }
      }
    }
  }

  .da-c {
    width: 99.9%;
    height: 0;
    border: #65A9F9 1px solid;
    margin-top: 3rem;
  }

  .da-d {
    width: 100%;
    height: 10rem;
    position: relative;

    span:nth-child(1) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 3rem;
      left: 40rem;
    }

    span:nth-child(2) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 3rem;
      left: 55rem;
    }

    span:nth-child(3) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 3rem;
      left: 60rem;
    }

    span:nth-child(4) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 3rem;
      left: 78rem;
    }

    span:nth-child(5) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 3rem;
      left: 85rem;
    }

    span:nth-child(6) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 3rem;
      left: 105rem;
    }

    span:nth-child(7) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 6rem;
      left: 33rem;
    }

    span:nth-child(8) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 6rem;
      left: 60rem;
    }

    span:nth-child(9) {
      font-size: 1.4rem;
      color: #FFFFFF;
      position: absolute;
      top: 6rem;
      left: 90rem;
    }

    .t1 {
      position: absolute;
      left: 57rem;
      top: 6rem;
    }

    .t2 {
      position: absolute;
      top: 6rem;
      left: 87rem;
    }

    .t3 {
      position: absolute;
      left: 140rem;
      top: 2rem;
      width: 10rem;
      height: 5.8rem;
    }

    .t4 {
      // width: 8rem;
      // height: 5rem;
      left: 115rem;
      position: absolute;
      top: 2rem;
    }

    .t5 {
      // width: 2rem;
      // height: 2rem;
      position: absolute;
      left: 125rem;
      top: 2rem;
    }
  }

  .cca:hover .hha {
    display: block;
  }

  .ccb:hover .hhb {
    display: block;
  }

  .ccc:hover .hhc {
    display: block;
  }
}

.hand-css {
  cursor: pointer;
}
</style>