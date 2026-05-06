<template>
  <div class="dataV">
    <ul class="headline">
      <li>
        <div class="DataList_left">班组</div>
        <div class="DataList_left">实际在场人数</div>
        <div class="DataList_left">考勤人数</div>
        <div class="DataList_left">考勤率</div>
      </li>

      <!-- <dv-scroll-board :config="config" :style="{width:width,height:height}" /> -->
      <vue-seamless-scroll :data="dataList" class="seamless-warp" :class-option="classOption">
        <li v-for="(item,index) in dataList" :key="index+'DataList_top'" class="DataList_top">
          <span class="DataList_left" v-text="item.teamName" />
          <span class="DataList_left" v-text="item.realInNumber" />
          <span class="DataList_left" v-text="item.signNumber" />
          <span class="DataList_left" v-text="`${$fn.calculateNum(item.signPercent/100) }%`" />
        </li>
      </vue-seamless-scroll>
    </ul></div>
</template>
<script>
import { screenTeamList } from '@/api/screenProject'
import vueSeamlessScroll from 'vue-seamless-scroll'
import { mapGetters } from 'vuex'
export default {
  components: {
    vueSeamlessScroll
  },
  props: {
    width: {
      type: String,
      default: '100%'
    },
    height: {
      type: String,
      default: '170px'
    }
  },
  data() {
    return {
      dataList: []
      // config: {
      //   header: ['班组', '实际在场人数', '考勤人数', '考勤率'],
      //   data: [],
      //   align: ['center', 'center', 'center', 'center'],
      //   headerBGC: 'transpance',
      //   oddRowBGC: 'transpance',
      //   evenRowBGC: 'transpance',
      //   headerHeight: 35,
      //   rowNum: 4,
      //   waitTime: 2000
      // }
    }
  },

  computed: {
    ...mapGetters([
      'projectId'
    ]),
    classOption() {
      return {
        step: 0.2, // 数值越大速度滚动越快
        limitMoveNum: 5, // 开始无缝滚动的数据量 this.dataList.length
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 1, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        waitTime: 1000
      }
    }
  },
  mounted() {
    this.getList()
  },
  methods: {
    async getList() {
      const postData = {
        projectId: this.projectId
      }
      const data = await screenTeamList(postData)
      if (data.code === 20000) {
        let list = []
        const arrlistresult = []
        if (data.data.array && data.data.array.length) {
          data.data.array.map(item => {
            list = [item.teamName, item.realInNumber, item.signNumber, item.signPercent + '%']
            arrlistresult.push(list)
          })
          // console.log(data.data.array, 'array')
          this.dataList = data.data.array
        } else {
          this.dataList = []
        }
      }
    }
  }
}
</script>
<style  lang='scss' scoped>
::v-deep .seamless-warp {
  width: 100%;
  height: calc(100% - 16px);
  overflow: hidden;
  color: #dee0ff !important;
  -webkit-backface-visibility: hidden;
  -moz-backface-visibility: hidden;
  -ms-backface-visibility: hidden;
  backface-visibility: hidden;
  -webkit-perspective: 1000;
  -moz-perspective: 1000;
  -ms-perspective: 1000;
  perspective: 1000; /* Other transform properties here */
  // &>div {
  //    transition: all 200ms ease-in 0s !important
  // }
  ul {
    height: 100%;
  }
  .DataList_top {
    height: 40px;
    line-height: 40px;
    .DataList_left {
      font-size: 12px;
    }
  }
}
.DataList_left {
  display: inline-block;
  text-align: center;
  width: 25%;
}
.headline {
  li {
    font-size: 0.7rem;
    height: 30px;
    line-height: 30px;
  }
}
.dataV {
  color: #dee0ff !important;
  width: 100%;
}
// .dv-scroll-board {
//   width: 100%;
//   .header-item {
//     font-size: 13px;
//     text-align: center;
//   }
//   //   .rows{
//   //  overflow: hidden;
//   //   }
//   .rows .row-item {
//     // background: #474aab !important;
//     font-family: PingFangSC-Medium, PingFang SC !important;
//     font-size: 14px !important;
//     color: #dee0ff !important;
//     border-radius: 23px !important;
//     transition: all 6s;
//     // transform:translateY(-32px);
//     // .ceil {
//     //   margin: 8px 0;
//     //   line-height: 26px;
//     //   background: #182672 !important;
//     //   height: 26px;
//     // }
//     // .ceil:nth-child(1) {
//     //   border-radius: 23px !important;
//     //   border-top-right-radius: 0 !important;
//     //   border-bottom-right-radius: 0 !important;
//     // }
//     // .ceil:nth-child(4) {
//     //   border-radius: 23px !important;
//     //   border-top-left-radius: 0 !important;
//     //   border-bottom-left-radius: 0 !important;
//     // }
//   }
//   .rows .row-item:first-child .ceil{
//     // background: #5e63eb !important;
//     // height: 30px;
//       // margin: 4px 0;
//     //  line-height: 30px;
//     // margin-top: 0;
//   }
// }
</style>
