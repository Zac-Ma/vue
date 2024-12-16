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
            <div>牵头部门:{{ selectDictLabel(dict.type.app_leading_department,policyInfo.leading) }}</div>
            <div>政策时效:{{ policyInfo.indate }}</div>
          </div>
          <div class="f2">
            <div class="title">{{ policyInfo.name }}</div>
            <hr class="hr-dotted">
            <div class="f21">
              <div class="top"><span>|</span>扶持对象</div>
              <div class="bottom">{{ selectDictLabel(dict.type.app_support,policyInfo.support) }}</div>
            </div>
            <div class="f22">
              <div class="top"><span>|</span>政策内容</div>
              <div class="bottom" v-html="policyInfo.content"></div>
            </div>
            <div class="f23">
              <div class="top"><span>|</span>政策细则</div>
              <div class="bottom" v-html="policyInfo.detail"></div>
            </div>
            <div class="f24">
              <div class="top"><span>|</span>申报条件</div>
              <div class="bottom" v-html="policyInfo.condition"></div>
            </div>
            <div class="f25" v-if="policyInfo.file">
              <div class="top"><span>|</span>附件</div>
              <!-- <div class="bottom" @click="downloadFile(policyInfo.file)">{{
                policyInfo.file.split('/')[policyInfo.file.split('/').length - 1] }}</div>
            </div> -->
              <div class="bottom" @click="openViewFile(policyInfo.file)">{{
                policyInfo.file.split('/')[policyInfo.file.split('/').length - 1] }}</div>
            </div>
            <!-- <div class="f26">
              <div class="top">政策图解</div>
              <div class="bottom">政策图解</div>
            </div>
            <div class="f27">
              <div class="top">常见问题</div>
              <div class="bottom">常见问题</div>
            </div> -->
            <!-- <div class="f28">
              <div class="top"><span>|</span>咨询电话</div>
              <el-table :data="tableData" style="width: 50%;margin-left: 1rem;">
                <el-table-column prop="contact" label="联系人">
                </el-table-column>
                <el-table-column prop="hotline" label="咨询电话">
                </el-table-column>

              </el-table>
            </div> -->
            <!-- <div class="f29">
              <div class="top"><span>|</span>政策原文</div>
              <div class="bottom"><a :href="policyInfo.url">{{ policyInfo.url }}</a></div>
            </div> -->
          </div>

          <div class="f3">
            <!-- <button class="left"><a :href="policyInfo.source">跳转原申请表单</a></button> -->
            <button class="center" @click="openPolicyInfoUrl(policyInfo.url)">查看政策原文</button>
            <button @click="$router.go(-1)" class="right">返回</button>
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
import { getPolicyManage, download } from '@/api/menhu/policy'
import { downloadResource } from '@/utils/request'
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'


export default {
  data() {
    return {
      active: 0,

      policyInfo: {},

      tableData: []
    }

  },
  dicts: ['app_leading_department','app_support'],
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

    downloadFile(url) {
      let list = url.split("/");
      let fileName = list[list.length - 1];
      let params = {
        resource: url
      }
      downloadResource(`/common/download/resource?resource=${params.resource}`, params, fileName)
    },
    openViewFile(url1) {
      // let url= window.location.hostname+'/'+ url1
      let url = '/api' + url1
      // alert(url)
      window.open(url, '_target')
    },
    openPolicyInfoUrl(url) {
      window.open(url, '_target')
    }

  },



  created() {
    //加载政策信息
    let id = this.$route.query.id;
    getPolicyManage(id).then(res => {
      this.policyInfo = res.data
      // this.tableData[0]=res.data
      this.tableData.push(res.data)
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
      background-color: #fff;
      /* border: 1px solid #999; */
      box-shadow: 2px 2px 2px 0px rgba(#e2e2e2, 0.4);
      display: flex;
      justify-content: space-between;

      >div {
        margin: 2rem 5rem;
        font-size: 4rem;
      }
    }

    .f2 {
      background-color: #fff;
      margin-top: 2rem;
      /* border: 1px solid #999; */
      box-shadow: 2px 2px 2px 0px rgba(#e6e6e6, 0.4);
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;

      .title {
        font-size: 4rem;
        font-weight: bold;
        margin: 1rem;
      }

      hr {
        width: 98%;
        border: 1px solid #999;
        margin: 0 auto;
      }

      .f21 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 4rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          width: 94%;
          margin: 1rem auto 0;
          font-size: 4rem;
        }

        span {
          font-size: 5rem;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }
      }

      .f22 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 2.5rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          width: 94%;
          margin: 1rem auto 0;
        }

        span {
          font-size: 5rem;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }
      }

      .f23 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 4rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          width: 94%;
          margin: 1rem auto 0;
        }

        span {
          font-size: 5rem;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }
      }

      .f24 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 4rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          width: 94%;
          margin: 1rem auto 0;
        }

        span {
          font-size: 5rem;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }
      }

      .f25 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 4rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          width: 94%;
          margin: 1rem auto 0;
          color: rgb(70, 107, 197);
          cursor: pointer;
          font-size: 4rem;
        }

        span {
          font-size: 4rem;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }
      }

      .f26 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 1.5rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          width: 94%;
          margin: 1rem auto 0;
        }

        span {
          font-size: 5rem;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }
      }

      .f27 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 1.5rem;
          font-weight: bold;
          padding-left: 2rem;
        }

        .bottom {
          width: 94%;
          margin: 1rem auto 0;
        }

        span {
          font-size: 16px;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }
      }

      .f28 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 1.5rem;
          font-weight: bold;
          padding-left: 2rem;
          margin-bottom: 1rem;
        }

        span {
          font-size: 16px;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }

      }

      .f29 {
        margin: 1rem 0 2rem;

        .top {
          font-size: 1.5rem;
          font-weight: bold;
          padding-left: 2rem;
          margin-bottom: 1rem;
        }

        .bottom {
          width: 94%;
          margin: 1rem auto 0;
        }

        div {
          padding-left: 1rem;

          a {
            color: rgb(70, 107, 197);
            margin-left: 5rem;
            font-size: 16px;

          }
        }

        span {
          font-size: 16px;
          margin-right: 5px;
          font-weight: bold;
          color: rgb(96, 144, 234);
        }

      }
    }

    .f3 {
      display: flex;
      margin: 2rem 0 10rem;
      justify-content: center;
      font-size: 4rem;

      .left {
        background-color: transparent;
        color: rgb(253, 72, 72);
        margin: 0 1rem;
      }

      .center {
        width: 20%;
        height: 10rem;
        background-color: rgb(20, 146, 255);
        color: white;
        border-radius: 0.5rem;
        margin: 0 1rem;
      }

      .right {
        width: 20%;
        height: 10rem;
        background-color: rgb(236, 236, 236);
        border-radius: 0.5rem;
        margin: 0 1rem;
      }
    }

  }

}


.hr-dotted {
  border: 0;
  border-top: 1px dotted #e6e7e9;
}

.el-footer {
  margin: 0;
  padding: 0;

  .foots {
    width: 100%;
    // margin-top:20rem;
  }
}

::v-deep .ql-size-huge {
  font-size: 32px;
}

::v-deep .ql-size-large {
  font-size: 18px;
}

::v-deep .ql-size-small {
  font-size: 10px;
}</style>