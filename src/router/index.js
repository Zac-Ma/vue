import Vue from "vue";
import Router from "vue-router";

Vue.use(Router);

/* Layout */
import Layout from "@/layout";

/**
 * Note: 路由配置项
 *
 * hidden: true                     // 当设置 true 的时候该路由不会再侧边栏出现 如401，login等页面，或者如一些编辑页面/edit/1
 * alwaysShow: true                 // 当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式--如组件页面
 *                                  // 只有一个时，会将那个子路由当做根路由显示在侧边栏--如引导页面
 *                                  // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                  // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect             // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'               // 设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * query: '{"id": 1, "name": "ry"}' // 访问路由的默认传递参数
 * roles: ['admin', 'common']       // 访问路由的角色权限
 * permissions: ['a:a:a', 'b:b:b']  // 访问路由的菜单权限
 * meta : {
    noCache: true                   // 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'                  // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'                // 设置该路由的图标，对应路径src/assets/icons/svg
    breadcrumb: false               // 如果设置为false，则不会在breadcrumb面包屑中显示
    activeMenu: '/system/user'      // 当路由设置了该属性，则会高亮相对应的侧边栏。
  }
 */

// 公共路由
export const constantRoutes = [
  //门户
 
  {
    path: "/home",
    name: "home",
    hidden: true,
    component: () => import("@/views/HomeView.vue"),
  },
  
 
  
  
  
  
  
  {
    path: "/publicService/policy",
    name: "/publicService/policy",
    hidden: true,
    meta: {
      title: "政策",
    },
    component: () => import("../views/publicService/policy.vue"),
  },


  {
    path: "/publicService/policyDetail",
    name: "policyDetail",
    hidden: true,
    meta: {
      title: "政策详情",
    },
    component: () => import("../views/publicService/policyDetail.vue"),
  },
  {
    path: "/publicService/policyMobile",
    name: "/publicService/policyMobile",
    hidden: true,
    meta: {
      title: "政策移动端",
    },
    component: () => import("../views/publicService/policyMobile.vue"),
  },
 
 
  {
    path: "/publicService/needDetail",
    name: "/publicService/needDetail",
    hidden: true,
    meta: {
      title: "数改需求页",
    },
    component: () => import("../views/publicService/needDetail.vue"),
  },
  {
    path: "/publicService/needMessage",
    name: "/publicService/needMessage",
    hidden: true,
    meta: {
      title: "我要留言",
    },
    component: () => import("../views/publicService/needMessage.vue"),
  },
  {
    path: "/publicService/needMobile",
    name: "/publicService/needMobile",
    hidden: true,
    meta: {
      title: "数改需求移动端",
    },
    component: () => import("../views/publicService/needMobile.vue"),
  },
  {
    path: "/publicService/needDetailMobile",
    name: "/publicService/needDetailMobile",
    hidden: true,
    meta: {
      title: "数改需求页移动端",
    },
    component: () => import("../views/publicService/needDetailMobile.vue"),
  },
  {
    path: "/publicService/needMessageMobile",
    name: "/publicService/needMessageMobile",
    hidden: true,
    meta: {
      title: "我要留言移动端",
    },
    component: () => import("../views/publicService/needMessageMobile.vue"),
  },
  {
    path: "/publicService/live",
    name: "/publicService/live",
    hidden: true,
    meta: {
      title: "直播",
    },
    component: () => import("../views/publicService/live.vue"),
  },
  {
    path: "/publicService/liveMobile",
    name: "/publicService/liveMobile",
    hidden: true,
    meta: {
      title: "直播移动端",
    },
    component: () => import("../views/publicService/liveMobile.vue"),
  },
  {
    path: "/publicService/news",
    name: "/publicService/news",
    hidden: true,
    meta: {
      title: "新闻",
    },
    component: () => import("../views/publicService/news.vue"),
  },
  {
    path: "/publicService/newsDetail",
    name: "/publicService/newsDetail",
    hidden: true,
    meta: {
      title: "新闻详情",
    },
    component: () => import("../views/publicService/newsDetail.vue"),
  },
  {
    path: "/publicService/newsMobile",
    name: "/publicService/newsMobile",
    hidden: true,
    meta: {
      title: "新闻移动端",
    },
    component: () => import("../views/publicService/newsMobile.vue"),
  },
  {
    path: "/publicService/newsDetailMobile",
    name: "/publicService/newsDetailMobile",
    hidden: true,
    meta: {
      title: "新闻详情移动端",
    },
    component: () => import("../views/publicService/newsDetailMobile.vue"),
  },
  {
    path: "/publicService/questionnaire",
    name: "/publicService/questionnaire",
    hidden: true,
    meta: {
      title: "调查问卷",
    },
    component: () => import("../views/publicService/questionnaire.vue"),
  },
  {
    path: "/publicService/questionnaireDetail",
    name: "/publicService/questionnaireDetail",
    hidden: true,
    meta: {
      title: "调查问卷详情",
    },
    component: () => import("../views/publicService/questionnaireDetail.vue"),
  },
  {
    path: "/publicService/questionnaireLook",
    name: "/publicService/questionnaireLook",
    hidden: true,
    meta: {
      title: "调查问卷查看",
    },
    component: () => import("../views/publicService/questionnaireLook.vue"),
  },
  {
    path: "/publicService/questionnaireMobile",
    name: "/publicService/questionnaireMobile",
    hidden: true,
    meta: {
      title: "调查问卷移动端",
    },
    component: () => import("../views/publicService/questionnaireMobile.vue"),
  },
  {
    path: "/publicService/questionnaireDetailMobile",
    name: "/publicService/questionnaireDetailMobile",
    hidden: true,
    meta: {
      title: "调查问卷详情移动端",
    },
    component: () =>
      import("../views/publicService/questionnaireDetailMobile.vue"),
  },
  {
    path: "/publicService/questionnaireLookMobile",
    name: "/publicService/questionnaireLookMobile",
    hidden: true,
    meta: {
      title: "调查问卷查看移动端",
    },
    component: () =>
      import("../views/publicService/questionnaireLookMobile.vue"),
  },

  {
    path: "/publicService/myService",
    name: "/publicService/myService",
    hidden: true,
    meta: {
      title: "服务商个人中心",
    },
    component: () => import("../views/publicService/myService.vue"),
  },
  {
    path: "/publicService/myMaker",
    name: "/publicService/myMaker",
    hidden: true,
    meta: {
      title: "制造商个人中心",
    },
    component: () => import("../views/publicService/myMaker.vue"),
  },
  {
    path: "/publicService/myServiceMobile",
    name: "/publicService/myServiceMobile",
    hidden: true,
    meta: {
      title: "服务商个人中心移动端",
    },
    component: () => import("../views/publicService/myServiceMobile.vue"),
  },
  {
    path: "/publicService/myMakerMobile",
    name: "/publicService/myMakerMobile",
    hidden: true,
    meta: {
      title: "制造商个人中心移动端",
    },
    component: () => import("../views/publicService/myMakerMobile.vue"),
  },

  //项目管理子系统
  {
    path: "/industrialProject/index",
    name: "/industrialProject/index",
    hidden: true,
    meta: {
      title: "项目管理首页",
    },
    component: () => import("../views/industrialProject/index.vue"),
  },
  {
    path: "/industrialProject/projectApplication",
    name: "/industrialProject/projectApplication",
    hidden: true,
    meta: {
      title: "项目申报",
    },
    component: () =>
      import("../views/industrialProject/projectApplication.vue"),
  },
  {
    path: "/industrialProject/projectApplicationDetail",
    name: "/industrialProject/projectApplicationDetail",
    hidden: true,
    meta: {
      title: "项目申报详情",
    },
    component: () =>
      import("../views/industrialProject/projectApplicationDetail.vue"),
  },
  {
    path: "/industrialProject/projectApplicationFill",
    name: "/industrialProject/projectApplicationFill",
    hidden: true,
    meta: {
      title: "项目申报填写",
    },
    component: () =>
      import("../views/industrialProject/projectApplicationFill.vue"),
  },
  {
    path: "/industrialProject/projectApplicationFillDetail",
    name: "/industrialProject/projectApplicationFillDetail",
    hidden: true,
    meta: {
      title: "项目申报审批查看",
    },
    component: () =>
      import("../views/industrialProject/projectApplicationFillDetail.vue"),
  },

  {
    path: "/industrialProject/projectManage",
    name: "/industrialProject/projectManage",
    hidden: true,
    meta: {
      title: "项目管理",
    },
    component: () => import("../views/industrialProject/projectManage.vue"),
  },
  {
    path: "/industrialProject/projectProcess",
    name: "/industrialProject/projectProcess",
    hidden: true,
    meta: {
      title: "进度管理",
    },
    component: () => import("../views/industrialProject/projectProcess.vue"),
  },
  {
    path: "/industrialProject/projectAttachFile",
    name: "/industrialProject/projectAttachFile",
    hidden: true,
    meta: {
      title: "项目档案",
    },
    component: () => import("../views/industrialProject/projectAttachFile.vue"),
  },

  {
    path: "/industrialProject/projectAllInfo",
    name: "/industrialProject/projectAllInfo",
    hidden: true,
    meta: {
      title: "项目综合视图",
    },
    component: () => import("../views/industrialProject/projectAllInfo.vue"),
  },

  // 政策服务

  {
    path: "/myProjectPolicy", // 首页
    name: "政策服务", // 路由名称
    component: () => import("@/components/menhu/project/myProjectPolicy.vue"), // 引入 job/index.vue 文件作为组件
    
  },

  //政策申报

  {
    path: "/myProjectPolicyDetail2", // 首页
    name: "政策申报", // 路由名称
    component: () => import("@/components/menhu/project/myProjectPolicyDetail2"), 
    
  },

  

  {
    path: "/jobs/job", // 校园招聘的主路径
    name: "园区招聘", // 路由名称
    component: () => import("../views/jobs/job/index.vue"), // 引入 job/index.vue 文件作为组件
    
  },
  {
    path: "/jobs/job/:id", // job详情
    name: "JobDetails", // 路由名称
    component: () => import("../views/jobs/job/jobDetails.vue"), 
    
  },
  {
    path: "/jobs/resume", 
    name: "Resume", // 路由名称
    component: () => import("../views/jobs/resume/index.vue"), 
    
  },

     {
    path: "/resume/modify", //修改简历
    name: "modify", 
    component: () => import("../views/jobs/resume/modify.vue"),
    props: true,
  },



  {
    path: "/myselfService", // 个人中心
    name: "myselfService", // 路由名称
    component: () => import("../views/myselfService/index.vue"), 
    
  },
  {
    path: "/deliveryJob", // 发布岗位
    name: "deliveryJob", // 路由名称
    component: () => import("../views/myselfService/deliveryJob.vue"), 
    
  },

  {
    path: "/postInfo", // 我的供需记录 
    name: "postInfo", // 路由名称
    component: () => import("../views/myselfService/postInfo.vue"), 
    
  },

  {
    path: "/jobs/IndustryExpert", // 园区服务/ 行业专家首页
    name: "IndustryExpert", // 路由名称
    component: () => import("../views/jobs/IndustryExpert/index.vue"),
  },

  //  {
  //   path: "/jobs/IndustryExpert/details", // 园区服务/ 行业专家详情
  //   name: "expertDetails", // 路由名称
  //   component: () => import("../views/jobs/IndustryExpert/details.vue"),
  // },
  
  {
    path: '/jobs/IndustryExpert/details/:id', // 动态路由
    name: 'ExpertDetails',
    component: () => import("../views/jobs/IndustryExpert/details.vue"),
    props: true
  },


  {
    path: "/jobs/IndustryExpert/application", // 园区服务/ 专家合作申请
    name: "/IndustryExpert/application", // 路由名称
    component: () => import("../views/jobs/IndustryExpert/application.vue"),
  },

  {
    path: "/jobs/Patent", // 园区服务/技术专利首页
    name: "Patent1", // 路由名称
    component: () => import("../views/jobs/Patent/index.vue"),
  },
  {
    path: "/jobs/Patent/application", // 园区服务/技术专利申请
    name: "Patent2", // 路由名称expertDetails
    component: () => import("../views/jobs/Patent/application.vue"),
  },

  {
    path: "/jobs/Patent/explation/:id", // 园区服务/技术专利说明
    name: "explation", // 路由名称
    component: () => import("../views/jobs/Patent/explation.vue"),
    props: (route) => ({ 
    id: route.params.id, 
    patentName: route.query.patentName // 通过 query 获取 patentName
  })
  },

  // 企业服务
 {
    path: "/companyService/index", // 企业服务/ 首页
    name: "企业服务", // 路由名称
    component: () => import("../views/companyService/index.vue"),
  },


  {
    path: "/companyService/businessFinancing", // 企业服务/ 企业融资服务
    name: "businessFinancing", // 路由名称
    component: () => import("../views/companyService/businessFinancing.vue"),
  },

  {
    path: "/companyService/details/:id", // 企业服务/ 企业融资详情
    name: "businessDetails", 
    component: () => import("../views/companyService/details.vue"),
  },

  {
    path: '/companyService/productInquire/:id/:productId', // 企业服务/ 企业融资咨询
    name: "productInquire", 
    component: () => import("../views/companyService/productInquire.vue"),
  },

  {
    path: "/companyService/technicalDifficulties", // 企业服务/ 技术难题悬赏
    name: "technicalDifficulties", 
    component: () => import("../views/companyService/technicalDifficulties.vue"),
  },

  {
    path: "/companyService/explaination/:id", // 企业服务/ 技术难题悬赏详情
    name: "explaination", 
    component: () => import("../views/companyService/explaination.vue"),
    props:true
  },

   {
    path: "/companyService/coperation/:id", // 企业服务/ 项目合作咨询
    name: "coperation", 
    component: () => import("../views/companyService/coperation.vue"),
  },

   {
    path: "/companyService/inquireList", // 企业服务/ 企业智能诊断
    name: "inquireList", 
    component: () => import("../views/companyService/inquireList.vue"),
  },

  {
    path: "/companyService/questionnaire/:id", // 企业服务/ 企业智能诊断
    name: "questionnaire", 
    component: () => import("../views/companyService/questionnaire.vue"),
    props: true,
  },

  {
    path: "/companyService/cases", // 企业服务/数转成功案例
    name: "cases", 
    component: () => import("../views/companyService/cases.vue"),
  },

  {
    path: "/companyService/practices", // 企业服务/实践介绍
    name: "practices", 
    component: () => import("../views/companyService/practices.vue"),
  },

  {
    path: "/companyService/digital", // 企业服务/数转码超市
    name: "digital", 
    component: () => import("../views/companyService/digital.vue"),
  },

  {
    path: "/companyService/productInfo", // 企业服务/数转码超市
    name: "productInfo", 
    component: () => import("../views/companyService/productInfo.vue"),
  },

   {
    path: "/companyService/service", // 企业服务/数转服务商
    name: "service", 
    component: () => import("../views/companyService/service.vue"),
  },

   {
    path: "/companyService/serviceDetails", // 企业服务/数转服务商详情
    name: "serviceDetails", 
    component: () => import("../views/companyService/serviceDetails.vue"),
  },

  {
    path: "/companyService/serviceConsult", // 企业服务/服务咨询
    name: "serviceConsult", 
    component: () => import("../views/companyService/serviceConsult.vue"),
  },

  
  {
    path: "/parkNews", // 园区动态/首页
    name: "园区动态", 
    component: () => import("../views/parkNews/index.vue"),
  },

   {
    path: "/parkNews/video/:id", // 园区动态/视频详情
    name: "video",
    component: () => import("../views/parkNews/video.vue"),
  },
   {
    path: "/parkNews/activity/:id", // 园区动态/活动详情
    name: "activity", 
    component: () => import("../views/parkNews/activity.vue"),
    props: route => ({
      id: route.params.id,
      title: route.params.title,
      date: route.params.date,
    }),
  },
   {
    path: "/parkNews/AnnouncementPage/:id", // 园区动态/咨询详情
    name: "AnnouncementPage", 
    component: () => import("../views/parkNews/AnnouncementPage.vue"),
    props: true,
  },

   {
    path: "/parkNews/infoDetail/:id", // 园区动/通知公告
    name: "infoDetail", 
    component: () => import("../views/parkNews/infoDetail.vue"),
    props: true,
  },

  {
    path: "/parkNews/TrainingDetails/:id", // 园区动/培训详情
    name: "TrainingDetails", 
    component: () => import("../views/parkNews/TrainingDetails.vue"),
    props: true,
  },

   {
    path: "/myselfService/tecnicalProblem", //个人中心 /技术发布（新建）
    name: "tecnicalProblemNew", 
    component: () => import("../views/myselfService/tecnicalProblem.vue"),
  },
  {
    path: "/myselfService/tecnicalProblem/:id", //个人中心 /技术发布（编辑）
    name: "tecnicalProblem", 
    component: () => import("../views/myselfService/tecnicalProblem.vue"),
    props: true,
  },



// 首页

{
    path: "/entrance", // 首页
    name: "首页", 
    component: () => import("../views/home/index.vue"),
  },

  {
    path: "/hiringActivity", // 招聘活动
    name: "hiringActivity", 
    component: () => import("../views/home/hiringActivity.vue"),
  },

  {
    path: "/hiringActivityInfo", // 招聘活动详情
    name: "activityInfo", 
    component: () => import("../views/home/activityInfo.vue"),
  },



  {
    path: "/chatbot", // 智能小安
    name: "chatbot", 
    component: () => import("../views/home/chatbot.vue"),
  },

  {
    path: "/demand", // 企业诉求
    name: "demand", 
    component: () => import("../views/home/demand.vue"),
  },

  {
    path: "/communication", // 供需交流
    name: "communication", 
    component: () => import("../views/home/communication.vue"),
  },

  {
    path: "/detailsInfo", // 供需交流详情
    name: "detailsInfo", 
    component: () => import("../views/home/detailsInfo.vue"),
  },

  {
    path: "/getProduct", // 产业招引
    name: "getProduct", 
    component: () => import("../views/home/getProduct.vue"),
  },

  {
    path: "/trainingInfo", // 培训机构
    name: "trainingInfo", 
    component: () => import("../views/home/trainingInfo.vue"),
  },

  {
    path: "/consult", // 培训服务咨询
    name: "consult", 
    component: () => import("../views/home/consult.vue"),
  },

  //非公党建
  {
    path: "/noPublinc", // 首页
    name: "党建信息公开", 
    component: () => import("../views/noPublinc/index.vue"),
  },

  {
    path: "/partyNews/:id", //党建要闻详情
    name: "partyNews", 
    component: () => import("../views/noPublinc/partyNews.vue"),
     props: true,
  },

  {
    path: "/online/:id", //线上展厅详情
    name: "online", 
    component: () => import("../views/noPublinc/online.vue"),
     props: true,
  },

  {
    path: "/guideDetails/:id", //党务指南详情
    name: "guideDetails", 
    component: () => import("../views/noPublinc/guideDetails.vue"),
     props: true,
  },

  {
    path: "/libaryDetails/:id", //资料库详情
    name: "libaryDetails", 
    component: () => import("../views/noPublinc/libaryDetails.vue"),
     props: true,
  },


















  // {
  //   path: '/redirect',
  //   component: Layout,
  //   hidden: true,
  //   children: [
  //     {
  //       path: '/redirect/:path(.*)',
  //       component: () => import('@/views/redirect')
  //     }
  //   ]
  // },
  {
    path: "/login",
    component: () => import("@/views/login"),
    hidden: true,
  },
  {
    path: "/loginMobile",
    component: () => import("@/views/loginMobile"),
    hidden: true,
  },
  {
    path: "/loginAdmin",
    component: () => import("@/views/loginAdmin"),
    hidden: true,
  },
  {
    path: "/register",
    component: () => import("@/views/register"),
    hidden: true,
  },
  {
    path: "/404",
    component: () => import("@/views/error/404"),
    hidden: true,
  },
  {
    path: "/401",
    component: () => import("@/views/error/401"),
    hidden: true,
  },
  // {
  //   path: '',
  //   component: Layout,
  //   redirect: 'homeView',
  //   children: [
  //     {
  //       path: '/homeView',
  //       component: () => import('@/views/HomeView.vue'),
  //       name: 'homeView',
  //       meta: { title: '首页', icon: 'dashboard', affix: true }
  //     }
  //   ]
  // },

  {
    path: "",
    name: "/homeView",
    hidden: true,
    meta: {
      title: "首页",
    },
    component: () => import("@/views/HomeView.vue"),
  },
  // {
  //   path: '/index',
  //   name: '/homeView',
  //   hidden: true,
  //   meta: {
  //     title: '首页',
  //   },
  //   component: () => import('@/views/HomeView.vue'),
  // },
  // {
  //   path: "/indexAdmin",
  //   component: Layout,
  //   redirect: "indexAdmin",
  //   children: [
  //     {
  //       path: "/indexAdmin",
  //       component: () => import("@/views/indexAdmin"),
  //       name: "/indexAdmin",
  //       meta: { title: "首页", icon: "dashboard", affix: true },
  //     },
  //   ],
  // },
  {
    path: "/user",
    component: Layout,
    hidden: true,
    redirect: "noredirect",
    children: [
      {
        path: "profile",
        component: () => import("@/views/system/user/profile/index"),
        name: "Profile",
        meta: { title: "个人中心", icon: "user" },
      },
    ],
  },

  // 添加流程引擎开始
  {
    path: "/flowable",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "definition/model/",
        component: () => import("@/views/flowable/definition/model"),
        name: "Model",
        meta: { title: "流程设计", icon: "" },
      },
    ],
  },
  {
    path: "/flowable",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "task/finished/detail/index",
        component: () => import("@/views/flowable/task/finished/detail/index"),
        name: "FinishedRecord",
        meta: { title: "流程详情", icon: "" },
      },
    ],
  },
  {
    path: "/flowable",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "task/myProcess/detail/index",
        component: () => import("@/views/flowable/task/myProcess/detail/index"),
        name: "MyProcessRecord",
        meta: { title: "流程详情", icon: "" },
      },
    ],
  },
  {
    path: "/flowable",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "task/myProcess/send/index",
        component: () => import("@/views/flowable/task/myProcess/send/index"),
        name: "SendRecord",
        meta: { title: "流程发起", icon: "" },
      },
    ],
  },
  {
    path: "/flowable",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "task/todo/detail/index",
        component: () => import("@/views/flowable/task/todo/detail/index"),
        name: "TodoRecord",
        meta: { title: "流程处理", icon: "" },
      },
    ],
  },
  {
    // add by huamf 20231109 项目申报流程审批拷贝页面
    path: "/flowable",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "task/todo/detail/projectIndex",
        component: () =>
          import("@/views/flowable/task/todo/detail/projectIndex"),
        name: "TodoRecordProject",
        meta: { title: "项目申报流程处理", icon: "" },
      },
    ],
  },
  {
    // add by huamf 20231116 项目申报流程审批进度查看-个人中心
    path: "/flowable",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "task/todo/detail/projectIndexView",
        component: () =>
          import("@/views/flowable/task/todo/detail/projectIndexView"),
        name: "TodoRecordProjectView",
        meta: { title: "项目申报流程处理", icon: "" },
      },
    ],
  },
  {
    path: "/tool",
    component: Layout,
    hidden: true,
    children: [
      {
        path: "build/index",
        component: () => import("@/views/tool/build/index"),
        name: "FormBuild",
        meta: { title: "表单配置", icon: "" },
      },
    ],
  },
  // 添加流程引擎结束
];

// 动态路由，基于用户权限动态去加载
export const dynamicRoutes = [
  {
    path: "/system/user-auth",
    component: Layout,
    hidden: true,
    permissions: ["system:user:edit"],
    children: [
      {
        path: "role/:userId(\\d+)",
        component: () => import("@/views/system/user/authRole"),
        name: "AuthRole",
        meta: { title: "分配角色", activeMenu: "/system/user" },
      },
    ],
  },
  {
    path: "/system/role-auth",
    component: Layout,
    hidden: true,
    permissions: ["system:role:edit"],
    children: [
      {
        path: "user/:roleId(\\d+)",
        component: () => import("@/views/system/role/authUser"),
        name: "AuthUser",
        meta: { title: "分配用户", activeMenu: "/system/role" },
      },
    ],
  },
  {
    path: "/system/dict-data",
    component: Layout,
    hidden: true,
    permissions: ["system:dict:list"],
    children: [
      {
        path: "index/:dictId(\\d+)",
        component: () => import("@/views/system/dict/data"),
        name: "Data",
        meta: { title: "字典数据", activeMenu: "/system/dict" },
      },
    ],
  },
  {
    path: "/monitor/job-log",
    component: Layout,
    hidden: true,
    permissions: ["monitor:job:list"],
    children: [
      {
        path: "index/:jobId(\\d+)",
        component: () => import("@/views/monitor/job/log"),
        name: "JobLog",
        meta: { title: "调度日志", activeMenu: "/monitor/job" },
      },
    ],
  },
  {
    path: "/tool/gen-edit",
    component: Layout,
    hidden: true,
    permissions: ["tool:gen:edit"],
    children: [
      {
        path: "index/:tableId(\\d+)",
        component: () => import("@/views/tool/gen/editTable"),
        name: "GenEdit",
        meta: { title: "修改生成配置", activeMenu: "/tool/gen" },
      },
    ],
  },
];

// 防止连续点击多次路由报错(push)
let routerPush = Router.prototype.push;
Router.prototype.push = function push(location) {
  return routerPush.call(this, location).catch((err) => err);
};
// 防止连续点击多次路由报错(replace)
let originalReplace = Router.prototype.replace;
Router.prototype.replace = function push(location, onResolve, onReject) {
  if (onResolve || onReject)
    return originalReplace.call(this, location, onResolve, onReject);
  return originalReplace.call(this, location).catch((err) => err);
};
const router = new Router({
  mode: "hash",
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes,
});




export default router;
