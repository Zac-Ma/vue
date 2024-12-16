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
    path: "/publicService/register",
    name: "/publicService/register",
    hidden: true,
    meta: {
      title: "注册",
    },
    component: () => import("@/views/publicService/register.vue"),
  },
  {
    path: "/publicService/registerMobile",
    name: "/publicService/registerMobile",
    hidden: true,
    meta: {
      title: "注册移动端",
    },
    component: () => import("@/views/publicService/registerMobile.vue"),
  },
  {
    path: "/home",
    name: "home",
    hidden: true,
    component: () => import("@/views/HomeView.vue"),
  },
  {
    path: "/homeMobile",
    name: "homeMobile",
    hidden: true,
    component: () => import("@/views/HomeViewMobile.vue"),
  },
  {
    path: "/publicService/service",
    name: "/publicService/service",
    hidden: true,
    meta: {
      title: "服务商",
    },
    component: () => import("../views/publicService/service.vue"),
  },
  {
    path: "/publicService/servicedbdetail",
    name: "/publicService/servicedbdetail",
    hidden: true,
    meta: {
      title: "对比详情",
    },
    component: () => import("../views/publicService/servicedbdetail.vue"),
  },
  {
    path: "/publicService/serviceMobile",
    name: "/publicService/serviceMobile",
    hidden: true,
    meta: {
      title: "服务商移动端",
    },
    component: () => import("../views/publicService/serviceMobile.vue"),
  },
  {
    path: "/publicService/serviceDetail",
    name: "/publicService/serviceDetail",
    hidden: true,
    meta: {
      title: "服务商详情",
    },
    component: () => import("../views/publicService/serviceDetail.vue"),
  },
  {
    path: "/publicService/serviceDetailMobile",
    name: "/publicService/serviceDetailMobile",
    hidden: true,
    meta: {
      title: "服务商详情移动端",
    },
    component: () => import("../views/publicService/serviceDetailMobile.vue"),
  },
  {
    path: "/publicService/products",
    name: "/publicService/products",
    hidden: true,
    meta: {
      title: "产品服务",
    },
    component: () => import("../views/publicService/products.vue"),
  },
  {
    path: "/publicService/productsMobile",
    name: "/publicService/productsMobile",
    hidden: true,
    meta: {
      title: "产品服务移动端",
    },
    component: () => import("../views/publicService/productsMobile.vue"),
  },
  {
    path: "/publicService/productsDetail",
    name: "/publicService/productsDetail",
    hidden: true,
    meta: {
      title: "产品服务详情",
    },
    component: () => import("../views/publicService/productsDetail.vue"),
  },
  {
    path: "/publicService/productsDetailMobile",
    name: "/publicService/productsDetailMobile",
    hidden: true,
    meta: {
      title: "产品服务详情移动端",
    },
    component: () => import("../views/publicService/productsDetailMobile.vue"),
  },
  {
    path: "/publicService/scheme",
    name: "/publicService/scheme",
    hidden: true,
    meta: {
      title: "解决方案",
    },
    component: () => import("../views/publicService/scheme.vue"),
  },
  {
    path: "/publicService/schemeMobile",
    name: "/publicService/schemeMobile",
    hidden: true,
    meta: {
      title: "解决方案移动端",
    },
    component: () => import("../views/publicService/schemeMobile.vue"),
  },
  {
    path: "/publicService/schemeDetail",
    name: "/publicService/schemeDetail",
    hidden: true,
    meta: {
      title: "找方案详情",
    },
    component: () => import("../views/publicService/schemeDetail.vue"),
  },
  {
    path: "/publicService/schemeDetailMobile",
    name: "/publicService/schemeDetailMobile",
    hidden: true,
    meta: {
      title: "找方案详情移动端",
    },
    component: () => import("../views/publicService/schemeDetailMobile.vue"),
  },
  {
    path: "/publicService/project",
    name: "/publicService/project",
    hidden: true,
    meta: {
      title: "项目案例",
    },
    component: () => import("../views/publicService/project.vue"),
  },
  {
    path: "/publicService/projectMobile",
    name: "/publicService/projectMobile",
    hidden: true,
    meta: {
      title: "项目案例移动端",
    },
    component: () => import("../views/publicService/projectMobile.vue"),
  },
  {
    path: "/publicService/projectDetail",
    name: "/publicService/projectDetail",
    hidden: true,
    meta: {
      title: "项目案例详情",
    },
    component: () => import("../views/publicService/projectDetail.vue"),
  },
  {
    path: "/publicService/projectDetailMobile",
    name: "/publicService/projectDetailMobile",
    hidden: true,
    meta: {
      title: "项目案例详情移动端",
    },
    component: () => import("../views/publicService/projectDetailMobile.vue"),
  },
  {
    path: "/publicService/contact",
    name: "/publicService/contact",
    hidden: true,
    meta: {
      title: "立即联系",
    },
    component: () => import("../views/publicService/contact.vue"),
  },
  {
    path: "/publicService/contactMobile",
    name: "/publicService/contactMobile",
    hidden: true,
    meta: {
      title: "立即联系移动端",
    },
    component: () => import("../views/publicService/contactMobile.vue"),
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
    name: "/publicService/policyDetail",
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
    path: "/publicService/policyDetailMobile",
    name: "/publicService/policyDetailMobile",
    hidden: true,
    meta: {
      title: "政策详情移动端",
    },
    component: () => import("../views/publicService/policyDetailMobile.vue"),
  },
  {
    path: "/publicService/need",
    name: "/publicService/need",
    hidden: true,
    meta: {
      title: "数改需求",
    },
    component: () => import("../views/publicService/need.vue"),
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

// export default new Router({
//   // mode: 'history', // 去掉url中的#
//   mode: "hash",
//   scrollBehavior: () => ({ y: 0 }),
//   routes: constantRoutes,
// });

const router = new Router({
  mode: "hash",
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes,
});

//PC端,移动端,两套页面(已弃用)
// router.beforeEach((to, from, next) => {
//   const isDesktop = window.innerWidth >= 768;

//   const PCPath = [
//     "/login",
//     "/publicService/questionnaire",
//     "/publicService/questionnaireDetail",
//     "/publicService/questionnaireLook",
//     "/home",
//     "/",
//     "/publicService/register",
//     "/publicService/service",
//     "/publicService/serviceDetail",
//     "/publicService/contact",
//     "/publicService/products",
//     "/publicService/productsDetail",
//     "/publicService/scheme",
//     "/publicService/schemeDetail",
//     "/publicService/project",
//     "/publicService/projectDetail",
//     "/publicService/need",
//     "/publicService/needDetail",
//     "/publicService/needMessage",
//     "/publicService/policy",
//     "/publicService/policyDetail",
//     "/publicService/live",
//     "/publicService/news",
//     "/publicService/newsDetail",
//     "/publicService/myService",
//     "/publicService/myMaker",
//   ];
//   const MobilePath = [
//     "/loginMobile",
//     "/publicService/questionnaireMobile",
//     "/publicService/questionnaireDetailMobile",
//     "/publicService/questionnaireLookMobile",
//     "/homeMobile",
//     "/homeMobile",
//     "/publicService/registerMobile",
//     "/publicService/serviceMobile",
//     "/publicService/serviceDetailMobile",
//     "/publicService/contactMobile",
//     "/publicService/productsMobile",
//     "/publicService/productsDetailMobile",
//     "/publicService/schemeMobile",
//     "/publicService/schemeDetailMobile",
//     "/publicService/projectMobile",
//     "/publicService/projectDetailMobile",
//     "/publicService/needMobile",
//     "/publicService/needDetailMobile",
//     "/publicService/needMessageMobile",
//     "/publicService/policyMobile",
//     "/publicService/policyDetailMobile",
//     "/publicService/liveMobile",
//     "/publicService/newsMobile",
//     "/publicService/newsDetailMobile",
//     "/publicService/myServiceMobile",
//     "/publicService/myMakerMobile",
//   ];
//   let isPCPath = PCPath.includes(to.path);
//   let isMobilePath = MobilePath.includes(to.path);

//   if (isPCPath) {
//     if (isDesktop) {
//       next();
//     } else {
//       let x = PCPath.indexOf(to.path);
//       let newPath = MobilePath[x];
//       next({ path: newPath, query: to.query });
//     }
//   } else if (isMobilePath) {
//     if (!isDesktop) {
//       next();
//     } else {
//       let x = MobilePath.indexOf(to.path);
//       let newPath = PCPath[x];
//       next({ path: newPath, query: to.query });
//     }
//   } else {
//     next();
//   }
// });

export default router;
