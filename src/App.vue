<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
import ThemePicker from "@/components/ThemePicker";

export default {
  name: "App",
  components: { ThemePicker },
  metaInfo() {
    return {
      title: this.$store.state.settings.dynamicTitle && this.$store.state.settings.title,
      titleTemplate: title => {
        return title ? `${title} - ${process.env.VUE_APP_TITLE}` : process.env.VUE_APP_TITLE
      }
    }
  },


  data() {
    return {
      windowWidth: document.documentElement.clientWidth,  //实时屏幕宽度
      // windowHeight: document.documentElement.clientHeight,   //实时屏幕高度
    }
  },

  watch: {
    // <!--在watch中监听实时宽高-->
    // windowHeight(val) {
    //   let that = that;
    //   console.log("实时屏幕高度：", val, that.windowHeight);
    // },
    // windowWidth(val) {
    //   let that = this;
    //   console.log("实时屏幕宽度：", val, this.windowWidth);
    // }

    '$route': 'changePCMobile' //监听路由变化
  },

  methods: {
    //实现两套页面的新方案
    changePCMobile() {
      const PCPath = [
        "/login",
        "/publicService/questionnaire",
        "/publicService/questionnaireDetail",
        "/publicService/questionnaireLook",
        "/home",
        "/",
        "/publicService/register",
        "/publicService/service",
        "/publicService/serviceDetail",
        "/publicService/contact",
        "/publicService/products",
        "/publicService/productsDetail",
        "/publicService/scheme",
        "/publicService/schemeDetail",
        "/publicService/project",
        "/publicService/projectDetail",
        "/publicService/need",
        "/publicService/needDetail",
        "/publicService/needMessage",
        "/publicService/policy",
        "/publicService/policyDetail",
        "/publicService/live",
        "/publicService/news",
        "/publicService/newsDetail",
        "/publicService/myService",
        "/publicService/myMaker",
      ];
      const MobilePath = [
        "/loginMobile",
        "/publicService/questionnaireMobile",
        "/publicService/questionnaireDetailMobile",
        "/publicService/questionnaireLookMobile",
        "/homeMobile",
        "/homeMobile",
        "/publicService/registerMobile",
        "/publicService/serviceMobile",
        "/publicService/serviceDetailMobile",
        "/publicService/contactMobile",
        "/publicService/productsMobile",
        "/publicService/productsDetailMobile",
        "/publicService/schemeMobile",
        "/publicService/schemeDetailMobile",
        "/publicService/projectMobile",
        "/publicService/projectDetailMobile",
        "/publicService/needMobile",
        "/publicService/needDetailMobile",
        "/publicService/needMessageMobile",
        "/publicService/policyMobile",
        "/publicService/policyDetailMobile",
        "/publicService/liveMobile",
        "/publicService/newsMobile",
        "/publicService/newsDetailMobile",
        "/publicService/myServiceMobile",
        "/publicService/myMakerMobile",
      ];

      let isPCPath = PCPath.includes(this.$route.path);
      let isMobilePath = MobilePath.includes(this.$route.path);

      if (window.innerWidth < 768 && isPCPath) {
        let x = PCPath.indexOf(this.$route.path);
        let newPath = MobilePath[x];
        this.$router.push({ path: newPath, query: this.$route.query });
      } else if (window.innerWidth > 768 && isMobilePath) {
        let x = MobilePath.indexOf(this.$route.path);
        let newPath = PCPath[x];
        this.$router.push({ path: newPath, query: this.$route.query })
      }
    }
  },

  mounted() {
    // <!--把window.onresize事件挂在到mounted函数上-->
    window.onresize = () => {
      return (() => {
        // window.fullHeight = document.documentElement.clientHeight;
        window.fullWidth = document.documentElement.clientWidth;
        // that.windowHeight = window.fullHeight;  // 高
        this.windowWidth = window.fullWidth; // 宽
      })()
    };
    //rem随窗口响应式变化
    window.c = () => {
      let w = this.windowWidth
      let n = (10 * (w / 1600) > 40 ? 40 + 'px' : (10 * (w / 1600) + 'px'))
      document.documentElement.style.fontSize = n
    };

    let that=this
    // window.addEventListener('load', function () { this.c() })
    window.addEventListener('DOMContentLoaded', function () { that.changePCMobile(); this.c() })
    window.addEventListener('resize', function () { that.changePCMobile(); this.c() })

  },
};
</script>
<!-- <style scoped>
#app .theme-picker {
  display: none;
}
</style> -->
<style lang="scss">
html,
body,
div,
dl,
dt,
dd,
ul,
ol,
li,
h1,
h2,
h3,
h4,
h5,
h6,
pre,
code,
form,
fieldset,
legend,
input,
textarea,
p,
a,
blockquote,
th,
td,
hr,
button,
article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
menu,
nav,
section,
img {
  margin: 0px;
  padding: 0px;
  outline: none;
  border: 0px;
  list-style: none;
}

* {
  font-family: 'Microsoft YaHei', 'arial';
  // user-select: none;
  list-style: none;

}

div {
  box-sizing: border-box;
}

//Element UI上传图片样式
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px !important;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
