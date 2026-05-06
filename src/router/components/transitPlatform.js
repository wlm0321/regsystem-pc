const _import = require('./../_import_' + process.env.NODE_ENV)
import Layout from '@/layout'
const asyncTranstRoutes = [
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
    meta: { title: '单位信息' },
    children: [
      {
        path: 'teamGroup',
        component: _import('labourService/teamGroup/list'),
        meta: { title: '单位信息', icon: '' }
      }
    ]
  },
  {
    path: '/personnelManagement',
    component: Layout,
    redirect: '/personnelManagement/personnel',
    meta: { title: '工人信息', icon: '' },
    children: [
      {
        path: 'personnel',
        component: _import('personnelManagement/personnel/list'),
        meta: { title: '工人信息' }
      }
    ]
  },
  {
    path: '/attendanceManage',
    component: Layout,
    redirect: '/attendanceManage/attendance',
    meta: { title: '考勤信息', icon: '' },
    children: [
      {
        path: 'attendance',
        component: _import('Attendance/management/list'),
        meta: { title: '考勤信息' }
      }
    ]
  },
  {
    path: '/projectInfo',
    component: Layout,
    redirect: '/projectInfo/essentialInfor',
    meta: { title: '政府实名平台', icon: '' },
    children: [
      {
        path: 'essentialInfor',
        component: _import('projectInfo/message/essentialInfor'),
        meta: { title: '政府实名平台' }
      }
    ]
  },
  // {
  //   path: '/safetyTrain',
  //   component: Layout,
  //   redirect: '/safetyTrain/information',
  //   meta: { title: '安全培训信息', icon: '' },
  //   children: [
  //     {
  //       path: 'information',
  //       component: _import('safetyTrain/train/information'),
  //       meta: { title: '安全培训信息' }
  //     }
  //   ]
  // },
  {
    path: '/projectScreen',
    component: Layout,
    redirect: '/projectScreen/informationExh',
    meta: { title: '实名制智慧看板', icon: '' },
    children: [
      {
        path: 'informationExh',
        component: _import('projectScreen/informationExh/index'),
        meta: { title: '实名制智慧看板' }
      }
    ]
  }
]
export default asyncTranstRoutes
