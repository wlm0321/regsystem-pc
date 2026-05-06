import Vue from 'vue'
import Router from 'vue-router'
Vue.use(Router)
/* Layout */
import Layout from '@/layout'
export const constantRoutes = [
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true
  },
  { // 其他系统 跳转 免登录
    path: '/sso',
    component: () => import('@/views/sso/management/list'),
    hidden: true
  },
  { // 其他系统 跳转 免登录
    path: '/third/screen',
    component: () => import('@/views/sso/third/list'),
    hidden: true
  },
  // {
  //   path: '/',
  //   component: Layout,
  //   redirect: '/login',
  //   hidden: true
  // },
  // { path: '/',
  //   component: Layout,
  //   redirect: '/personnelManagement',
  //   hidden: true
  // },
  // { path: '/forget', component: () => import('@/views/forget/index'), redirect: '/forget/one', hidden: true, children: [
  //   { path: 'one', component: () => import('@/views/forget/one'), hidden: true },
  //   { path: 'two', component: () => import('@/views/forget/two'), hidden: true }
  // ] },
  {
    path: '/404',
    component: () => import('@/views/404'),
    hidden: true
  }
]
export const asyncRoutes = [
  {
    path: '/',
    component: Layout,
    redirect: '/labourService',
    hidden: true
  },
  {
    path: '/labourService',
    component: Layout,
    redirect: '/labourService/teamGroup',
    meta: { title: '实名制管理', icon: 'renyuanguanli', code: ['101', '102'] },
    children: [
      {
        path: 'teamGroup',
        component: () => import('@/views/labourService/teamGroup/index'),
        redirect: '/labourService/teamGroup/list',
        children: [
          {
            path: 'list',
            component: () => import('@/views/labourService/teamGroup/list'),
            meta: { title: '劳务班组', keepAlive: true, icon: 'banzu' }
          }
        ]
      },
      {
        path: 'personnel',
        component: () => import('@/views/personnelManagement/personnel/index'),
        redirect: '/labourService/personnel/list',
        children: [
          {
            path: 'list',
            component: () => import('@/views/personnelManagement/personnel/list'),
            meta: { title: '工人信息', keepAlive: true, icon: 'work-permit-full' }
          }
        ]
      },
      {
        path: 'Attendance',
        component: () => import('@/views/Attendance/management/index'),
        redirect: '/labourService/Attendance/list',
        children: [
          {
            path: 'list',
            component: () => import('@/views/Attendance/management/list'),
            meta: { title: '考勤信息', keepAlive: true, icon: 'kaoqin' }
          }
        ]
      }
    ]
  },
  {
    path: '/systemManage',
    component: Layout,
    redirect: '/systemManage/projectInfo',
    meta: { title: '实名上报', icon: 'shimingzhifenxi', code: ['101', '102'] },
    children: [
      {
        path: 'projectInfo',
        component: () => import('@/views/projectInfo/message/index'),
        redirect: '/systemManage/projectInfo/essentialInfor',
        children: [
          {
            path: 'essentialInfor',
            component: () => import('@/views/projectInfo/message/essentialInfor'),
            meta: { title: '项目信息', keepAlive: true, icon: 'xiangmuxinxi' }
          },
          {
            path: 'QrCode',
            component: () => import('@/views/projectInfo/message/QrCode'),
            meta: { title: '二维码列表', keepAlive: true },
            hidden: true
          }
        ]
      },
      {
        path: 'safetyTrain',
        component: () => import('@/views/safetyTrain/train/index'),
        redirect: '/systemManage/safetyTrain/list',
        children: [
          {
            path: 'information',
            component: () => import('@/views/safetyTrain/train/information'),
            meta: { title: '安全培训信息', keepAlive: true, icon: 'shield' }
          }
        ]
      }
    ]
  },
  // {
  //   path: '/operatingSystemManage',
  //   component: Layout,
  //   redirect: '/operatingSystemManage/platform',
  //   meta: { title: '系统管理', icon: 'xitongshezhi', code: ['101'] },
  //   children: [
  //     {
  //       path: 'platform',
  //       component: () => import('@/views/systemRepManage/management/index'),
  //       redirect: '/operatingSystemManage/management/appear',
  //       children: [
  //         {
  //           path: 'appear',
  //           component: () => import('@/views/systemRepManage/management/list'),
  //           meta: { title: '实名制平台管理', keepAlive: true, icon: 'pingtaiguanli' }
  //         }
  //       ]
  //     },
  //     {
  //       path: 'record',
  //       component: () => import('@/views/appearRecord/record/index'),
  //       redirect: '/operatingSystemManage/record/list',
  //       children: [
  //         {
  //           path: 'list',
  //           component: () => import('@/views/appearRecord/record/list'),
  //           meta: { title: '实名制上报记录', keepAlive: true, icon: 'jilu' }
  //         }
  //       ]
  //     },
  //     {
  //       path: 'businessManagement',
  //       component: () => import('@/views/businessManagement/message/index'),
  //       redirect: '/operatingSystemManage/businessManagement/list',
  //       meta: { title: '实名制企业管理' },
  //       children: [
  //         {
  //           path: 'list',
  //           component: () => import('@/views/businessManagement/message/list'),
  //           meta: { title: '实名制企业管理', keepAlive: true, icon: 'qiyeguanli' }
  //         }
  //       ]
  //     },
  //     {
  //       path: 'projectInfo',
  //       component: () => import('@/views/projectInfo/message/index'),
  //       redirect: '/operatingSystemManage/projectInfo/list',
  //       children: [
  //         {
  //           path: 'list',
  //           component: () => import('@/views/projectInfo/message/list'),
  //           meta: { title: '实名制项目管理', keepAlive: true, icon: 'xiangmuguanli' }
  //         },
  //         {
  //           path: 'QrCode',
  //           component: () => import('@/views/projectInfo/message/QrCode'),
  //           meta: { title: '二维码列表', keepAlive: true },
  //           hidden: true
  //         }
  //       ]
  //     },
  //     {
  //       path: 'management',
  //       component: () => import('@/views/operatingSystemManage/management/index'),
  //       redirect: '/operatingSystemManage/management/list',
  //       meta: { title: '账号管理' },
  //       children: [
  //         {
  //           path: 'list',
  //           component: () => import('@/views/operatingSystemManage/management/list'),
  //           meta: { title: '账号管理', keepAlive: true, icon: 'guanliyuanzhanghaoguanli' }
  //         },
  //         {
  //           path: 'add',
  //           component: () => import('@/views/operatingSystemManage/management/add'),
  //           meta: { title: '账号新增' },
  //           hidden: true
  //         }
  //       ]
  //     },
  //     {
  //       path: 'stationManage',
  //       component: () => import('@/views/operatingSystemManage/management/stationManage'),
  //       meta: { title: '岗位管理', keepAlive: true, icon: 'gangweiguanli' }
  //     }
  //   ]
  // },
  /* 数据大屏 */
  {
    path: '/projectScreen',
    redirect: '/projectScreen/informationExh',
    component: () => import('@/views/projectScreen/informationExh/index'),
    children: [
      {
        path: 'informationExh',
        component: () => import('@/views/projectScreen/informationExh/index')
      }
    ]
  },
  // mobile
  // {
  //   path: '/temporaryWorkersEnt',
  //   component: Layout,
  //   redirect: '/temporaryWorkersEnt/entrance',
  //   meta: { title: '', icon: 'el-icon-s-help' },
  //   children: [
  //     {
  //       path: 'entrance',
  //       component: () => import('@/views/mobile/temporaryWorkersEnt/entrance')
  //       // redirect: '/operatingSystemManage/management/list'
  //       // children: [
  //       //   {
  //       //     path: 'list',
  //       //     component: () => import('@/views/pc/operatingSystemManage/management/list'),
  //       //     meta: { title: '账号管理', keepAlive: true }
  //       //   }
  //       // ]
  //     }
  //   ]
  // },
  // 404 page must be placed at the end !!!
  { path: '*', redirect: '/404', hidden: true }
]
const createRouter = () => new Router({
  // mode: 'history', // require service support
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) {
      return savedPosition
    } else {
      return { x: 0, y: 0 }
    }
  },
  routes: constantRoutes
})
const router = createRouter()
// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}
export default router
