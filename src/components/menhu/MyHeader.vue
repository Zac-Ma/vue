<template>
  <div id="app">
    <header class="header">
      <div class="header-container">
        <!-- 左侧 Logo 和标题 -->
        <div class="Logo">
          <img :src="'https://sjydata01.oss-cn-hangzhou.aliyuncs.com/anfuCompany/anfu.png'" alt="logo" class="logo-img" />
          <div class="logo-text">
            <span v-if="headerData && headerData.length > 1">{{ headerData[1].configValue }}</span>
            <span v-if="headerData && headerData.length > 2">{{ headerData[2].configValue }}</span>

          </div>
        </div>

        <!-- 中间导航栏 -->
        <nav class="nav">
          <ul class="nav-list">
            <li :class="{ active: $route.name === '首页' }" @click="selectTab('首页')">首页</li>
            <li :class="{ active: $route.name === '园区动态' }" @click="selectTab('园区动态')">园区动态</li>
            <li :class="{ active: $route.name === '政策服务' }" @click="selectTab('政策服务')">政策服务</li>
            <li :class="{ active: $route.name === '园区招聘' }" @click="selectTab('园区招聘')">园区招聘</li>
            <li :class="{ active: $route.name === '企业服务' }" @click="selectTab('企业服务')">企业服务</li>
            <li :class="{ active: $route.name === '党建信息公开' }" @click="selectTab('党建信息公开')">党建信息公开</li>
          </ul>
        </nav>

        <!-- 右侧用户信息 -->
        <div class="user-info" v-if="!isLogin">
          你好！
          <div @click="openUrl('/login')">请登录</div> |
          <div @click="openUrl('/register')">免费注册</div>
        </div>

        <div class="user-info" v-else >
          你好! {{ username }} 
          <div  class="c" @click="toMy"> {{ centerText }}</div>|
          <div  @click="logout">退出登录</div>
        </div>


      </div>
    </header>
  </div>
</template>

<script>
import Cookies from "js-cookie";
import { headerAndFootData } from "@/api/menhu/homeView"
import { logOut } from "@/api/login"


export default {
  data() {
    return {
      isLogin: false,
      username: '',
      companyType: '',
      headerData: [],
      activeTab: '首页',
      centerText: this.getCenterText()
    }
  },
  methods: {

    getCenterText() {
      const creditCode = Cookies.get('creditCode') || '';  
      return creditCode != "undefined" && creditCode !== '' ? '企业中心' : '个人中心';
    },


    selectTab(tab) {
      // 路由映射
      const tabRoutes = {
        "首页": "/entrance",
        "园区动态": "/parkNews",
        "政策服务": "/myProjectPolicy",
        "园区招聘": "/jobs/job",
        "企业服务": "/companyService/index",
        "党建信息公开": "/noPublinc", 
      };

      const targetPath = tabRoutes[tab] || "/";
      this.$router.push(targetPath);
    },
    
    openUrl(url, e) {
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },
    go(url){
      window.open(url)
    },

    clearCookies() {
  const cookies = document.cookie.split(";");
  cookies.forEach(cookie => {
    const cookieName = cookie.split("=")[0].trim();
    document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
  });
  
},

    async logout() {
      try {
        await this.$confirm('确定注销并退出系统吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        });
        const token = Cookies.get('Admin-Token');
        if (token) {
          // 调用注销接口
          await logOut(token);

          // 清空 cookies
          Cookies.remove('Admin-Token');
          Cookies.remove('creditCode');
          Cookies.remove('companyName');
          Cookies.remove('userId');
          Cookies.remove('userName'); 
          this.clearCookies() 

          // 调用 checkLogin 方法检查用户登录状态
          this.checkLogin();
          // 跳转到登录页面
          this.$router.push("/login");
        } else {
          // 如果没有找到 token，则直接跳转到登录页面
          this.$router.push("/login");
        }
      } catch (error) {
        console.log("注销操作被取消", error);
      }
    },

  //   checkLogin() {
  //   if (Cookies.get('Admin-Token')) {
  //     this.isLogin = true;
  //   } else {
  //     this.isLogin = false;
  //     this.$router.push("/login");
  //   }
  // },

  // checkLogin() {
  //   const currentRoute = this.$route.path;
  //   const exemptedRoutes = ['/home', '/entrance'];
  //   if (Cookies.get('Admin-Token')) {
  //     this.isLogin = true;
  //   } else {
  //     this.isLogin = false;
  //     if (!exemptedRoutes.includes(currentRoute)) {
  //       this.$router.push("/login");
  //     }
  //   }
  // },

  checkLogin() {
    const currentRoute = this.$route.path;
    const protectedRoute = '/myselfService';
    if (Cookies.get('Admin-Token')) {
      this.isLogin = true;
    } else {
      this.isLogin = false;
      if (currentRoute === protectedRoute) {
        this.$router.push("/login");
      }
  }
},


  

    toMy() {
      this.$router.push('/myselfService')
      
    },
    toReg() {
      this.$router.push('/register')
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
   this.checkLogin();
  }
  
}

</script>


<style scoped>
/* 通用样式 */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f5f6fa;
  color: #333;
}

/* 头部样式 */
.header {
  background-color: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 10px 20px;
}

.header-container {
  display: flex; /* 使用 Flex 布局 */
  align-items: center; /* 垂直居中 */
  justify-content: space-between; /* 左中右分布 */
}

.Logo {
  display: flex;
  align-items: center;
}

.logo-img {
  width: 50px;
  height: 50px;
  margin-right: 10px;
}

.logo-text {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.logo-text span {
  display: block;
  font-size: 13px;
  color: #888;
}

.nav {
  flex-grow: 1; /* 导航栏占据中间的剩余空间 */
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 30px;
  margin-left: 100px;
  padding: 0;
}

.nav-list li {
  font-size: 16px;
  color: #333;
  cursor: pointer;
  position: relative;
  padding: 5px 0;
  transition: all 0.3s ease;
}

.nav-list li.active {
  color: #1890ff;
  font-weight: bold;
}

.nav-list li.active::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: -19px;
  width: 60px;
  height: 2px;
  background-color: #1890ff;
}

.nav-list li:hover {
  color: #1890ff;
}

.user-info {
  font-size: 14px;
  color: #666;
  display: flex;
  align-items: center;
  margin-left: auto; /* 将用户信息部分推到最右边 */
  gap: 10px; /* 增加链接之间的间距 */
}

.user-info div {
  color: #1890ff;
  text-decoration: none;
  transition: color 0.3s ease;
  cursor: pointer;
}

.user-info div:hover {
  color: #0056b3;
}
</style>