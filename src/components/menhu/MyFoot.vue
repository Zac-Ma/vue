<template>
  <div class="myfoot" v-if="footData.length != 0">
    <div class="aaaa">特色应用</div>
    <div class="bbbb">
      <ul>
        <li @click="go(item.url)" :style="{
          backgroundImage: `url(${'/api' + item.image})`,
          'background-size': 'cover'
        }" v-for="item in footData" :key='item.configId'><span>{{ item.configValue }}</span></li>

      </ul>

    </div>
    <img class="lll" src="@/assets/img/left.png" alt="">
    <img class="rrr" src="@/assets/img/right.png" alt="">
  </div>
</template>

<script>
import { headerAndFootData } from "@/api/menhu/homeView"

export default {
  data() {
    return {
      footData: [],
    }
  },
  methods: {
    go(url){
      window.open(url)
    },
  },

  created() {
    let params = {
      pageNum: 1,
      pageSize: 10
    }
    headerAndFootData(params).then(res => {
      this.footData = res.rows.slice(6, 10)
    })
  },
}
</script>

<style lang="scss" scoped>
.myfoot {
  float: left;
  height: 30rem;
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;

  .lll {
    position: absolute;
    height: 5rem;
    width: 5rem;
    top: 18rem;
    left: 18rem;
  }

  .rrr {
    position: absolute;
    height: 5rem;
    width: 5rem;
    top: 18rem;
    right: 15rem;
  }

  .aaaa {
    margin-top: 5rem;
    font-size: 3rem;
    font-weight: bold;
    display: flex;
    display: block;
    // align-items: center;
    // justify-content: center;
  }

  .bbbb {
    position: absolute;
    display: flex;
    width: 100%;
    height: 10rem;
    justify-content: center;
    // background-color: #F4F5F7;
    // margin-top: 5rem;

    ul {
      display: inline-block;
      display: flex;
      align-content: center;
      // justify-content: center;
      flex-wrap: wrap;
      margin-left: 16rem;
      margin-right: 16rem;
      margin-top: 20rem;

      // margin-top: 3rem;
      li {
        width: 25rem;
        height: 10rem;
        text-align: center;
        line-height: 10rem;
        border-radius: 5px;
        margin-left: 3rem;
        flex: 1;
        position: relative;


        span {
          font-weight: bold;
          font-size: 1.5rem;
          color: #fff;

        }
      }


      // align-items: center;
      // justify-content: center;
      //   li:nth-child(1){
      //     background-image: url(../assets/img/tp1.png);
      //     background-size: cover;
      //     display: block;
      //     // padding: 1rem;
      //   display: block;
      //   width: 25rem;
      //   height: 10rem;
      // text-align:center;
      // line-height: 10rem;
      // border-radius: 5px;
      // margin-left: 3rem;
      // flex: 1;

      //     span{
      //       display:block;
      //       font-size: 2rem;
      //       color: #fff;

      //     }
      //   }
      //   li:nth-child(2){
      //     background-image: url(../assets/img/tp4.png);
      //     background-size: cover;
      //     display: block;
      //     // padding: 1rem;
      //   display: block;
      //   width: 25rem;
      //   height: 10rem;
      // text-align:center;
      // line-height: 10rem;
      // border-radius: 5px;
      // margin-left: 3rem;
      // flex: 1;

      //     span{
      //       display:block;
      //       font-size: 2rem;
      //       color: #fff;

      //     }
      //   }
      //   li:nth-child(3){
      //     background-image: url(../assets/img/tp4.png);
      //     background-size: cover;
      //     display: block;
      //     // padding: 1rem;
      //   display: block;
      //   width: 25rem;
      //   height: 10rem;
      // text-align:center;
      // line-height: 10rem;
      // border-radius: 5px;
      // margin-left: 3rem;
      // flex: 1;

      //     span{
      //       display:block;
      //       font-size: 2rem;
      //       color: #fff;
      //       white-space: pre-line;
      //     }

      //   }
      //   li:nth-child(4){
      //     background-image: url(../assets/img/tp2.png);
      //     background-size: cover;
      //     // padding: 1rem;
      //   display: block;
      //   width: 25rem;
      //   height: 10rem;
      // text-align:center;
      // line-height: 10rem;
      // border-radius: 5px;
      // margin-left: 3rem;
      // flex: 1;

      //     span{
      //       display:block;
      //       font-size: 2rem;
      //       color: #fff;

      //     }
      //   }
    }
  }

}
</style>