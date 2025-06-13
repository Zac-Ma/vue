<template>
  <div class="home">
    
    <Main />
  </div>
</template>

<script>
import MyHeader from '@/components/menhu/MyHeader.vue'
import MyNavigationBar from '@/components/menhu/MyNavigationBar.vue'
import MyFoot from '../components/menhu/MyFoot.vue'
import MyFoots from '../components/menhu/MyFoots.vue'
import { hotSearch, company, CompanyProduct, CompanySolution, CompanyProjectCases, PolicyManage, News, listMeetingLive, headerAndFootData } from '@/api/menhu/homeView'
import { selectDictLabel, selectDictLabels } from '@/utils/ruoyi'
import { getInfo } from '@/api/login'
import myProjectPolicy from '@/components/menhu/project/myProjectPolicy'
import Main from '../views/home/index'


export default {
  data() {
    return {
      headerData: '',
      input2: '',
      hot: [],

      serviceList: [],
      projectList: [],
      productList: [],
      schemeList: [],

      policyList: [],
      liveList: [],
      newsList: [],
      companyType: '',
      username: '',
    }

  },
  dicts: ['app_policy_classification'],
  //引入组件
  components: {
    MyFoot,
    MyFoots,
    MyHeader,
    MyNavigationBar,
    myProjectPolicy,
    Main
  },
  methods: {
    tolink(url) {
      if (this.$route.path != url) {
        this.$router.push(url)
      }
    },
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
      window.open(url)
    },


    search() {
      let params2 = {
        pageNum: 1,
        pageSize: 12,
        str: this.input2,
      }
      company(params2).then(response => {
        this.serviceList = response.rows
      })
    },
    toMy() {

      if (this.companyType == 1) {
        this.$router.push('/publicService/myService')
      } else if (this.companyType == 2) {
        this.$router.push('/publicService/myMaker')
      } else if (this.companyType == '') {
        this.$router.push('/login')
      }

      //临时写，没有找到获取登录用户信息失败问题
      //   if (this.companyType == ''){
      //     this.$router.push('/login')
      //   } else {
      //    this.$router.push('/publicService/myService')
      // }
    },


    toProjectApply() {
      this.$router.push('/industrialProject/projectApplication')
    },
    toServiceApply() {
      this.$router.push('/publicService/questionnaireDetail?id=56')
    }
  },
  created() {
    let params = {
      pageNum: 1,
      pageSize: 6
    }
    headerAndFootData(params).then(res => {
      this.headerData = res.rows
    })
  },

  mounted() {


    //加载热门搜索
    let params = {

    }
    hotSearch(params).then(res => {
      this.hot = res.data
    })

    //加载服务商 
    params = {
      pageNum: 1,
      pageSize: 12,
      orderColumnName: 'order_id',
      orderAsc: 'desc',
      corporateRole: '1',
    }
    company(params).then(res => {
      this.serviceList = res.rows
    })

    //加载项目案例
    params = {
      pageNum: 1,
      pageSize: 6
    }
    CompanyProjectCases(params).then(res => {
      this.projectList = res.rows
    })

    //加载产品
    params = {
      pageNum: 1,
      pageSize: 6
    }
    CompanyProduct(params).then(res => {
      this.productList = res.rows
    })

    //加载方案
    params = {
      pageNum: 1,
      pageSize: 6
    }
    CompanySolution(params).then(res => {
      // console.log(res);
      this.schemeList = res.rows
    })

    //加载政策
    params = {
      pageNum: 1,
      pageSize: 4
    }
    PolicyManage(params).then(res => {
      // console.log(res);
      this.policyList = res.rows
    })

    //加载直播
    params = {
      pageNum: 1,
      pageSize: 6
    }
    listMeetingLive(params).then(res => {
      // console.log(res);
      this.liveList = res.rows
    })

    //加载新闻
    params = {
      pageNum: 1,
      pageSize: 6
    }
    News(params).then(res => {
      // console.log(res);
      this.newsList = res.rows
    })

    getInfo().then(res => {
      console.log('res.user.userName:  ' + res.user.userName)
      this.username = res.user.userName
      if (this.username) {
        this.isLogin = true
      }
      this.companyType = res.user.companyType
    })

  }
}

</script>
