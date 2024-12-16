<template>
  <div class="head" v-if="headerData.length != 0">
    <div class="left" >
      <!-- <img :src="'/api' + headerData[0].image" alt=""> -->
      <img src="@/assets/img/hzlogo.png" alt="">
      <div class="lc" @click="openUrl('/')">
        <!-- <div class="lct">{{ headerData[1].configValue }}</div>
        <div class="lcb">{{ headerData[2].configValue }}</div> -->
        <div class="lct">杭州市经济和信息化局</div>
        <div class="lcb">数转项目全周期管理平台</div>
      </div>
      <div class="lr">企业侧</div>
      <div class="goto" @click="openUrl('/')">前往服务商平台</div>
    </div>
    <div class="right">
      <!-- <div class="rt" @click="go(headerData[3].url)">{{ headerData[3].configValue }}</div> -->
      <div class="rt" @click="go(headerData[3].url)">浙江政务服务网-杭州</div>
      <div v-if="!isLogin" class="rb1">
        <div class="l" @click="openUrl('/login')">你好,请登录</div>
        <div class="r" @click="openUrl('/publicService/register')">免费注册</div>
      </div>
      <div v-else class="rb2">
        <div class="l">您好，{{ username }}</div>
        <div v-if="companyType == 1 || companyType == 2" class="c" @click="toMy">个人中心</div>
        <div v-else-if="companyType == null" class="c" @click="toReg">完善账户信息</div>
        <div class="r" @click="logout">退出登录</div>
      </div>
    </div>
  </div>
</template>

<script>
import { getInfo } from '@/api/login'
import Cookies from "js-cookie";
import { headerAndFootData } from "@/api/menhu/homeView"

export default {
  data() {
    return {
      isLogin: false,
      username: '',
      companyType: '',
      headerData: []
    }
  },
  methods: {
    openUrl(url, e) {
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },
    go(url){
      window.open(url)
    },

    async logout() {
      this.$confirm('确定注销并退出系统吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$store.dispatch('LogOut').then(() => {
          location.href = '';
        })
      }).catch(() => { });
    },

    toMy() {
      if (this.companyType == 1) {
        this.$router.push('/publicService/myService')
      } else if (this.companyType == 2) {
        this.$router.push('/publicService/myMaker')
      }
    },
    toReg() {
      this.$router.push('/publicService/register?step=2')
    },

  },
  created() {
    //加载头部数据
    let params = {
      pageNum: 1,
      pageSize: 4
    }
    headerAndFootData(params).then(res => {
      this.headerData = res.rows
    })
  },
  mounted() {
    if (Cookies.get('Admin-Token')) {
      getInfo().then(res => {
        this.username = res.user.userName
        if (this.username) {
          this.isLogin = true
        }
        this.companyType = res.user.companyType
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.head {
  width: 100%;
  height: 10rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .left {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-left: 25rem;

    img {
      width: 8rem;
      // height: 4rem;
    }

    .lc {
      display: flex;
      flex-direction: column;
      margin: 0 2rem;

      .lct {
        font-size: 1.6rem;
        font-weight: bold;
      }

      .lcb {
        font-size: 2.4rem;
        font-weight: bold;
      }
    }

    .lr {
      margin-top: 2rem;
      width: 7rem;
      height: 2rem;
      border: 1px solid #999;
      color: #666;
      font-weight: bold;
      border-radius: 1rem;
      text-align: center;
      line-height: 2rem;
    }

    .goto {
      margin-top: 2rem;
      margin-left: 2rem;
      color: #666;
      font-weight: bold;
      text-align: center;
      cursor: pointer;
    }
  }

  .right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-right: 10rem;

    .rt {
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
    }

    .rb1 {
      display: flex;
      margin-top: 1rem;

      .l {
        margin-right: 1rem;
        cursor: pointer;
      }

      .r {
        color: #1492FF;
        cursor: pointer;
      }

    }
  }

  .rb2 {
    display: flex;
    margin-top: 1rem;

    .l {
      margin-right: 1rem;
    }

    .c {
      margin-right: 1rem;
      color: #1492FF;
      cursor: pointer;
    }

    .r {
      cursor: pointer;
    }

  }
}
</style>