<template>
  <div class="projectScreen">
    <!-- head -->
    <div :style="{'transform': `scale(${transScale})`,'height':transitPlatform?'1040px':'1080px'}" style="display:inline-block;width:1920px;height:1080px" class="map-transform">
      <div class="projectScreen_header">
        <div class="header_logo">
          <img src="../../../img/projectScreen/logo.png" alt="" class="logo">
        </div>
        <div class="header_title">
          <h3 class="title">{{ title }}</h3>
        </div>
        <div class="header_weather">
          <div class="weather_time">
            <span class="time-t">
              {{ date | parseTime("{h}:{i}:{s}") }}
            </span>
            <span class="date-t">
              {{ date | parseTime("{y}.{m}.{d}") }}
            </span>
          </div>
          <!-- 41 90-->
          <!-- <iframe scrolling="no" src="https://i.tianqi.com?c=code&id=1&color=%23FFFFFF&bgc=%23&icon=1&paddingtop=23&py=hangzhou&site=12" style="paddingtop:23px" frameborder="0" :width="'230px'" height="50" allowtransparency="true" /> -->
          <!-- <iframe width="200" scrolling="no" height="50" frameborder="0" allowtransparency="true" src="https://i.tianqi.com?c=code&id=67&icon=11&color=%23FFFFFF&bgc=%23&py=hangzhou&site=12" /> -->
          <iframe width="200" scrolling="no" height="50" frameborder="0" allowtransparency="true" src="https://i.tianqi.com?c=code&id=94&color=%23FFFFFF&bgc=%23&icon=1&py=hangzhou&site=6" />
        </div>
      </div>
      <div class="screen-main">
        <!-- 左部 -->
        <div class="screen_left">
          <!-- 实时考勤情况 -->
          <div class="left_attendance generalBk">
            <div class="bk" />
            <div class="headline">
              <p class="left_title">考勤情况</p>
            </div>
            <div class="left_main pd-t15" :class="[workerList.length>=3?'just_bw':'']">
              <div v-for="(work,workI) in workerList.slice(0,3)" :key="workI+'workerList'" class="main_workerMess wow " data-wow-delay="0.1s" data-wow-iteration="1" :class="[work && work.AttendanceRecordDirectionIntro==='进'?'enterDoor':'outDoor',workI===1?'bounceIn':'',workerList.length>=3?'mainDataList':'']">
                <div class="main_photo">
                  <img :src="work.data" alt="" class="photo ">
                  <p class="work_text">{{ work.AttendanceRecordDirectionIntro }}门</p>
                </div>
                <p class="main_name">{{ work.staffName }}</p>
                <div class="main_typeWork">
                  <p class="typeWork_text">【{{ work.teamName }}<span>】</span></p>
                  <p class="typeWork_time">{{ work.startTime | parseTime('{h}:{i}') }}</p>
                </div>
              </div>

            </div>
          </div>
          <!-- 工种今日考勤 -->
          <div class="type_workAtten generalBk">
            <div class="bk" />
            <div class="headline">
              <p class="left_title">工种今日考勤</p>
            </div>
            <div class="left_main">
              <team-group-atten ref="teamGroupAtten" :project-id="projectId" />
            </div>
          </div>
          <!-- 班组考勤情况 -->
          <div class="teamGrounp_Atten generalBk">
            <div class="bk" />
            <div class="headline">
              <p class="left_title">班组考勤情况</p>
            </div>
            <div class="left_footer mrA_15 left_main pdT0">
              <data-v-attendance ref="attendance" :width="width" />
            </div>
          </div>
        </div>
        <!-- 中间 -->
        <div class="screen_middle">
          <!-- 人员变动情况 -->
          <div class="middle_statistics generalBk wdAuto">
            <div class="bk" />
            <div class="headline">
              <p class="left_title">人员变动情况</p>
            </div>
            <div class="middle_main">
              <statistics-atten />
            </div>
          </div>
          <!-- 人员籍贯分布图 -->
          <div class="peosonel_native generalNoBk wdAuto">
            <div class="bk" />
            <div class="headline">
              <p class="left_title">人员籍贯分布图</p>
            </div>
            <personnel-native ref="personnelNative" />
          </div>
        </div>
        <!-- 右部 -->
        <div class="screen_right">
          <!-- 考勤汇总 -->
          <div class="right_collect generalBk">
            <div class="bk" />
            <div class="headline">
              <p class="left_title">考勤汇总</p>
            </div>
            <div class="collect_attendance">
              <!-- 在场 人数-->
              <div class="collect_scene">
                <span class="scene_text">在场</span>
                <div v-for="(collI,collIndex) in collectList.realInNumber" :key="collIndex+'realInNumber'" class="scene_realInNumber">
                  <span class="realInNumber">{{ collI }}</span>
                </div>
                <span class="scene_text">(人)</span>
              </div>
              <!-- 汇总数据 -->
              <div class="collect_main dis-flex-bet">
                <div class="main_content flex-column  mt18">
                  <div class="content_left flex ">
                    <img src="../../../img/projectScreen/beRegistered.png" alt="" class="img">
                    <div class="left_register flex-column  flex">
                      <span class="number font24">{{ collectList.amountNumber }}</span>
                      <span class="number font12">总在册</span>
                    </div>
                  </div>
                  <div class="content_right flex mt20">
                    <img src="../../../img/projectScreen/teamGroup.png" alt="" class="img">
                    <div class="right_register flex-column  flex">
                      <span class="number font24">{{ collectList.teamNumber }}</span>
                      <span class="number font12">班组总数</span>
                    </div>
                  </div>
                </div>
                <div class="main_content flex-column mt18">
                  <div class="content_left flex">
                    <img src="../../../img/projectScreen/calendar.png" alt="" class="img">
                    <div class="left_register flex-column flex">
                      <span class="number font24">{{ collectList.signNumber }}</span>
                      <span class="number font12">考勤人数</span>
                    </div>
                  </div>
                  <div class="content_right flex mt20">
                    <img src="../../../img/projectScreen/dataStatistics.png" alt="" class="img ">
                    <div class="right_register flex-column flex">
                      <span class="number font24">{{ $fn.calculateNum(collectList.signPercent/100) }}%</span>
                      <span class="number font12">考勤率</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- 人员年龄分布 -->
          <div class="right_year generalBk">
            <div class="bk" />
            <div class="headline">
              <p class="left_title">人员年龄分布</p>
            </div>
            <div class="right_main">
              <personnel-age ref="personnelAge" :project-id="projectId" @sourceChange="sourceChange" />
            </div>
          </div>
          <!-- 人员来源情况 -->
          <div class="right_source generalBk">
            <div class="bk" />
            <div class="headline">
              <p class="left_title">人员来源情况</p>
            </div>
            <div class="personnel_source">
              <personnel-source ref="personnelSource" :collect-list="collectList" :source-data="sourceList" />
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>
<script>
import { screenRealTimeList, screenStatisticList } from '@/api/screenProject'
import { mapGetters } from 'vuex'
import { projectInfo } from '@/api/projectInfo'
import PersonnelNative from './personnelNative.vue'
import teamGroupAtten from './teamGroupAtten.vue'
import DataVAttendance from './dataVAttendance.vue'
import statisticsAtten from './statisticsAtten.vue'
import personnelAge from './personnelAge.vue'
import personnelSource from './personnelSource.vue'
import { getProjectId } from '@/utils/auth' // 验权
import { WOW } from 'wowjs'
export default {
  components: {
    teamGroupAtten,
    DataVAttendance,
    statisticsAtten,
    PersonnelNative,
    personnelAge,
    personnelSource
    // dataVAttendance
  },
  data() {
    return {
      title: '',
      width: '100%',
      transitHeight: this.transitPlatform ? ' calc(100vh - 40px)' : '100vh',
      projectId: '',
      transScale: 1,
      date: new Date(),
      allTimer: null, // 时间倒时
      workerList: [],
      collectList: {},
      sourceList: [],
      projectInfo: {}
    }
  },
  computed: {
    ...mapGetters({
      newProjectId: 'projectId'
    })
  },
  created() {
    this.projectId = this.$route.query.projectId || this.newProjectId || getProjectId()
  },
  mounted() {
    this.init()
    this.timeSetInter()
    this.getProjectInfo()
    this.getScreenData(true)
  },
  destroyed() {
    // console.log('destroyed')
    window.clearInterval(this.allTimer)
    window.removeEventListener('resize', this.debounce(this.initScreen, 0))
  },
  methods: {
    init() {
      this.initScreen()
      const cancalDebounce = this.debounce(this.initScreen, 500)
      window.addEventListener('resize', cancalDebounce)
    },
    initScreen() {
      // console.log(document.documentElement.clientWidth || document.body.clientWidth)
      const windowWidth = document.documentElement.clientWidth || document.body.clientWidth
      this.transScale = windowWidth / 1920
    },
    debounce(fn, delay) {
      let timer
      return function() {
        if (timer) {
          clearTimeout(timer)
        }
        timer = setTimeout(() => {
          fn()
        }, delay)
      }
    },
    async getProjectInfo() {
      const postData = {
        projectId: this.projectId
      }
      const data = await projectInfo(postData)
      if (data.code === 20000) {
        this.projectInfo = data.data
        this.title = data.data.name
      }
    },
    articleList() {
      this.$nextTick(() => {
        // 在dom渲染完后, 再执行动画
        const wow = new WOW({
          live: true
        })
        wow.init()
      })
    },
    timeSetInter() {
      this.allTimer = setInterval(() => {
        this.date = new Date()
      }, 1000)
    },
    sourceChange(row) {
      this.sourceList = row
    },
    popArray(array) {
      const firstItem = array[0]
      const TwoItem = array[1]
      array.splice(0, 2)
      array.unshift(firstItem)
      array.unshift(TwoItem)
      return array
    },
    async getScreenData(isFirst) {
      const postData = {
        projectId: this.projectId
      }
      const reportList = new Promise((resolve) => { // 大屏实时考勤人员变动情况
        screenRealTimeList(postData).then(res => {
          if (res.code === 20000) {
            resolve(res.data)
          }
        })
      })
      const collectList = new Promise((resolve) => { // 大屏项目考勤汇总
        screenStatisticList(postData).then(res => {
          if (res.code === 20000) {
            resolve(res.data)
          }
        })
      })
      Promise.all([reportList, collectList]).then(res => {
        if (isFirst) { // 第一次
          if (res[0].array && res[0].array.length >= 3) {
            const array = this.popArray(res[0].array)
            this.workerList = array
            this.articleList()
          } else {
            this.workerList = res[0].array || []
          }
        } else {
          if (this.workerList.length >= 3) { // 大于三条考勤
            let num = 0
            if (this.workerList.length === 2 && res[0].array.length >= 3) { // 从两条数据 到三条数据时 作顺序比较  添加动画
              num = 0
            } else {
              num = 1
            }
            if (res[0].array && res[0].array[0].createTime !== this.workerList[num].createTime) { // 存在且有 有新的进出
              const array = this.popArray(res[0].array)
              this.workerList = array
              this.articleList()
            } else {
              this.workerList = this.workerList || []
            }
          } else { // 小于三条考勤时 直接赋值
            this.workerList = res[0].array || []
            // this.articleList()
          }
        }
        this.collectList = { ...res[1], realInNumber: String(res[1].realInNumber).split('') }
        const that = this
        if (isFirst) { // 第一次执行
          setTimeout(() => {
            that.$nextTick(() => {
              that.$refs.teamGroupAtten.teamGroupList()
              that.$refs.attendance.getList()
              that.$refs.personnelNative.placeList()
              that.$refs.personnelAge.getDataList()
              that.$refs.personnelSource.getSourceList()
            })
            that.getScreenData(false)// 我们的获取接口数据函数
          }, 500)
        } else {
          this.allTimer = window.setInterval(() => {
            setTimeout(() => {
              that.$nextTick(() => {
                that.$refs.teamGroupAtten.teamGroupList()
                that.$refs.attendance.getList()
                that.$refs.personnelNative.placeList()
                that.$refs.personnelAge.getDataList()
                that.$refs.personnelSource.getSourceList()
              })
            }, 500)
          }, 180000)
        }
        // this.articleList()
        // this.allTimer = setInterval(() => {
        //   this.getScreenData()
        // }, 3 * 1000)
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import "src/styles/mixin.scss";
.projectScreen{
    background-size: 100% 100%;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow-y: scroll;
   overflow-x: hidden;
}
.map-transform {
  font-family: PingFangSC-Regular, PingFang SC;
  transform-origin: 0 0;
  -ms-transform-origin: 0 0;
  /* IE 9 */
  -webkit-transform-origin: 0 0;
  /* Safari 和 Chrome */
  -moz-transform-origin: 0 0;
  /* Firefox */
  -o-transform-origin: 0 0;
  // width: 100%;
  // height: 1080px;
  // height: calc(100vh - 40px);
  // padding: 0 30px 0px 30px;
    position: absolute;
    left: 0;
    top: 0;
  width: 100%;
   height: 100%;
     padding: 0 30px 0px 30px;
  background: url("../../../img/projectScreen/screenBk.png") center center
    no-repeat;
  background-size: 100% 100%;
  // z-index: -1;
  // overflow: hidden;
  box-sizing: border-box;
  .projectScreen_header {
    height: 100px;
    display: flex;
    margin-bottom: 1%;
    justify-content: space-between;
    .header_logo {
      width: 375px;
      padding-top: 22px;
      .logo {
        width: 174px;
        height: 42px;
      }
    }
    .header_title {
      width: 1171px;
      background-size: 100% 100%;
      background: url("../../../img/projectScreen/screenBkPro.png") no-repeat;
      background-size: 100% 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 0;
      .title {
        color: #fff;
        text-align: center;
        width: 50%;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
      }
    }
    .header_weather {
      // padding-top: 48px;
      width: 375px;
      text-align: right;
      .weather_time {
        // padding-left: 90px;
        padding-top: 15px;
        padding-bottom: 8px;
        .time-t {
          font-size: 24px;
          color: #dee0ff;
          line-height: 30px;
        }
        .date-t {
          font-size: 11px;
          font-weight: 400;
          color: #b5b9e9;
        }
      }
    }
  }
  .screen-main {
    display: flex;
    width: 100%;
    height: 88%;
  }
  .screen_left,
  .screen_right {
    width: 24%;
    display: flex;
    flex-direction: column;
  }
  .screen_middle {
    // width: 972px;
    display: flex;
    // width: ;
    flex: 1;
    margin: 0 20px;
    flex-direction: column;
  }
  .left_attendance,
  .type_workAtten,
  .teamGrounp_Atten,
  .middle_statistics,
  .peosonel_native,
  .right_collect,
  .right_year,
  .right_source {
    // width: 424px;
    box-sizing: border-box;
    // height: 250px;
    position: relative;
    // margin-right: 20px;
    margin-bottom: 20px;
    overflow: hidden;
    .headline {
      padding: 0 27px;
      margin-left: 1px;
      border-top-right-radius: 50%;
      line-height: 33px;
      color: #dee0ff;
      font-weight: 700;
      position: relative;
      border-top-right-radius: 8px;
    }
    .bk {
      &::after {
        content: " ";
        height: 35px;
        position: absolute;
        top: 0;
        left: 0;
        opacity: 0.5;
        z-index: -1;
        margin-left: 1px;
        display: block;
        width: 99%;
        // background: -webkit-gradient(
        //   linear,
        //   left top,
        //   right top,
        //   from(#20236c),
        //   to(#080950)
        // );
        // background: linear-gradient(90deg, #20236c, #080950);
      }
    }
    .left_title {
      font-weight: 600;
      color: #dee0ff;
      margin: 5px 0;
    }
    .right_main {
      height: 100%;
      padding: 0 10px !important;
    }
    .left_main,
    .right_main {
      box-sizing: border-box;
      overflow: hidden;
      height: 100%;
      padding: 14px 0;
      padding: 0 27px;
      display: flex;
      justify-content: space-around;
      .main_workerMess {
        display: flex;
        width: 30%;
        max-width: 109px;
        height: 74%;
        flex-direction: column;
        align-items: center;
        padding-top: 5%;
        // height: 202px;
        overflow: hidden;
        border-radius: 8px;
        margin-top: 3%;

        .main_photo {
          width: 64px;
          position: relative;
          .photo {
            width: 100%;
            height: 64px;
            border-radius: 100%;
            display: inline-block;
            z-index: 5;
          }
          .work_text {
            position: absolute;
            bottom: -8px;
            left: 6px;
            width: 50px;
            text-align: center;
            margin: auto;
            margin-top: -2px;
            background: #cb891c;
            color: #fff0d6;
            border-radius: 11px;
            line-height: 17px;
            font-size: 12px;
            z-index: 10;
          }
        }
        .main_name {
          width: 90%;
          white-space: nowrap; // 溢出显示省略号
          text-overflow: ellipsis; // 溢出的部分隐藏
          overflow: hidden;
          text-align: center;
          font-size: 14px;
          font-weight: 500;
          color: #ffffff;
          line-height: 20px;
          margin: 22px 0 12px 0;
        }
        .main_typeWork {
          width: 90%;
          text-align: center;
          color: #dee0ff;
          overflow: hidden;
          font-size: 12px;
          .typeWork_text {
            width: 100%;
            margin: 0;
            font-weight: 400;
            height: 16px;
            color: #dee0ff;
            line-height: 16px;
            white-space: nowrap; // 溢出显示省略号
            text-overflow: ellipsis; // 溢出的部分隐藏
            overflow: hidden;
          }
          .typeWork_time {
            margin: 9px 0 0 0;
            font-size: 12px;
          }
        }
      }
      .mainDataList {
        &:nth-child(2) {
          height: 74%;
          box-sizing: border-box;
          width: 30%;
          margin: 0px;
          margin-top: 3%;
          transform: scale(1.1);
          .main_name {
            font-size: 16px;
            line-height: 20px;
            text-align: center;
           width: 90%;
            white-space: nowrap; // 溢出显示省略号
            text-overflow: ellipsis; // 溢出的部分隐藏
            overflow: hidden;
          }
          .typeWork_text,
          .typeWork_time {
            font-size: 14px !important;
          }
          .main_photo {
            .photo {
              width: 70px;
              height: 70px;
            }
            .work_text {
              left: 12px;
            }
          }
        }
      }
      .enterDoor {
        border: 1px solid #4eb09d;
        background: rgba(78, 176, 157, 0.18);
        .work_text {
          background: #4eb09d !important;
        }
      }
      .outDoor {
        border: 1px solid #cb891c;
        background: rgba(203, 137, 28, 0.16);
      }
    }
    .just_bw {
      justify-content: space-between;
    }
    .collect_attendance {
      display: flex;
      margin-top: 20px;
      justify-content: center;
      flex-direction: column;
      align-items: center;
      .collect_scene {
        display: flex;
        // color: ;
        align-items: flex-end;
        .scene_text {
          color: #b5b9e9;
          font-size: 16px;
        }
        .scene_realInNumber {
          background: #242C55;
          height: 78px;
          line-height: 46px;
          font-family: Roadgeek2005Mittelschrift;
          margin: 0 8px;
          font-size: 50px;
          padding: 19px 13px;
        }
        .realInNumber {
          color: #dee0ff;
        }
      }
      .collect_main {
        display: flex;
        // flex-direction: column;
        padding: 0 20%;
        width: 100%;
        .main_content {
          align-items: center;
        }
        .content_left,
        .content_right {
          align-items: center;
          .left_register,
          .right_register {
            align-items: center;
            margin-left: 11px;
            .number {
              color: $screen;
            }
            .font24 {
              font-size: 24px;
              margin-bottom: 2px;
            }
            .font12 {
              font-size: 12px;
            }
          }
        }
        .img {
          display: block;
          width: 28px;
          height: 28px;
        }
      }
    }
    .pdT0 {
      padding-top: 0;
    }
  }
  .left_attendance,
  .middle_statistics,
  .right_collect {
    height: 34%;
  }
  .type_workAtten,
  .teamGrounp_Atten,
  .right_year,
  .right_source {
    height: 30%;
  }
  .personnel_source {
    padding: 0 15px;
  }
  .peosonel_native {
    height: 61%;
  }
  .generalBk {
    background: url("../../../img/projectScreen/generalBk.png") no-repeat;
    z-index: 100;
    width: 100%;
    background-size: 100% 100%;
    // padding-left: 27px;
    box-sizing: border-box;

    overflow: hidden;
  }
  .generalNoBk {
    background: url("../../../img/projectScreen/generalNoBk.png") no-repeat;
    z-index: 100;
    background-size: 100% 100%;
    // padding-left: 27px;
    width: 100%;
    box-sizing: border-box;
    // padding-right: 27px;
    overflow: hidden;
  }
  .wdAuto {
    width: auto;
    padding-right: 0;
  }
}
</style>
