<template>
  <div class="personnelSource" :class="sourceList.length==2?'personnelSource_bottom':''">
    <div class="flex source_chart">
      <div v-if="sourceList.length>0" class="source_imgList">
        <img v-if="sourceList.length>0" src="../../../img/projectScreen/numOne.png" alt="" class="ranking_img positio_top">
        <img v-if="sourceList.length>1" src="../../../img/projectScreen/numTwo.png" alt="" class="ranking_img" :class="sourceList.length===2?'position_bottom':''">
        <img v-if="sourceList.length>2" src="../../../img/projectScreen/numThree.png" alt="" class="ranking_img position_bottom">
      </div>
      <dv-capsule-chart :config="config" :style="{width:width,height:height}" />
      <!-- <div v-if="sourceList.length>0" class="source_text">
        <span v-if="sourceList.length>1" class="ranking_text positio_textTop">人</span>
        <span v-if="sourceList.length>1" class="ranking_text">人</span>
        <span v-if="sourceList.length>2" class="ranking_text position_textBottom">人</span>
      </div> -->
    </div>
    <div v-if="sourceList.length>0" class="source_hint">
      <span>当前项目共录用劳务人员{{ collectList.amountNumber }}人，主要来源{{ sourceList[0]?sourceList[0].place :'' }}（{{ sourceList[0]?sourceList[0].number +"人":'' }}）<span v-if="sourceList.length>1">，{{ sourceList[1]?sourceList[1].place :'' }}（{{ sourceList[1]?sourceList[1].number +"人" :'' }}）</span><span v-if="sourceList.length>2">，{{ sourceList[2]?sourceList[2].place:"" }}（{{ sourceList[2]?sourceList[2].number +"人":'' }}）</span>。主要年龄段为{{ sourceData[0]?sourceData[0].AgeEnumsIntro:'' }}{{ sourceData[1]?'和'+sourceData[1].AgeEnumsIntro:'' }}{{ sourceData.length>=2?2:1 }}个年龄段。</span>
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import { screenPlaceStatisticList } from '@/api/screenProject'
export default {
  props: {
    collectList: {
      type: Object,
      default: function() {
        return {}
      }
    },
    sourceData: {
      type: Array,
      default: function() {
        return [{}]
      }
    }
  },
  data() {
    return {
      width: '85%',
      height: '80%',
      config: {
        data: [],
        colors: ['#C16D39', '#5D8FF9', '#4EB09D']
        // showValue: true
      },
      sourceList: []
    }
  },
  computed: {
    ...mapGetters([
      'projectId'
    ])
  },
  mounted() {
  },
  created() {
    this.getSourceList()
  },
  methods: {
    async getSourceList() {
      const postData = {
        projectId: this.projectId
      }
      const data = await screenPlaceStatisticList(postData)
      if (data.data.array.length > 0) {
        const sourceList = []
        this.sourceList = data.data.array
        data.data.array.slice(0, 3).map(item => {
          sourceList.push({ name: `${item.place} ${item.number}人`, value: item.number })
        })
        this.config = {
          ...this.config, data: sourceList
        }
      } else {
        this.config = {
          ...this.config, data: []
        }
      }
    }
  }
}
</script>
<style lang="less" scoped>
.personnelSource {
  width: 100%;
  .source_chart {
    align-items: center;
    position: relative;
    height: 80%;
  }
  .source_imgList,
  .source_text {
    padding: 10px;
    width: 20px;
    height: 100%;
    padding-right: 0;
    display: flex;
    flex-direction: column;
    .ranking_img {
      margin: 3% 0px;
      display: block;
      width: 16px;
      height: 18px;
    }
    .positio_top {
      position: absolute;
      left: 10px;
      top: 3%;
    }
    .position_bottom {
      position: absolute;
      bottom: 3%;
      left: 10px;
    }
  }
  .source_text {
    text-align: center;
    color: #b5b9e9;
    font-size: 12px;
    padding-left: 5px;
    width: 24px;
    .ranking_text {
      margin: 3% 0px;
      width: 24px;
      // right: 5px;
      display: block;
      height: 18px;
      line-height: 18px;
    }
    .positio_textTop {
      position: absolute;
      top: 3%;
    }
    .position_textBottom {
      position: absolute;
      bottom: 3%;
    }
  }
  .source_hint {
    color: #b5b9e9;
    line-height: 22px;
    padding: 0 10px;
    font-size: 14px;
  }
  ::v-deep .capsule-container {
    .unit-label {
      display: none !important;
    }
    .capsule-item {
      position: relative;
      margin: 3% 0px;
      box-shadow: 0 0 0px #999;
      // background: rgba(69, 136, 238, 0.3);
      .capsule-item-column {
        position: initial;
        .capsule-item-value {
          position: absolute;
          right: -4px;
          color: #b5b9e9;
          font-size: 14px;
        }
      }
    }
  }
  ::v-deep .label-column {
    position: absolute;
    top: 0;
    text-align: left;
    height: 100%;
    // justify-content: space-around;
    & > div {
      height: 20px;
      line-height: 20px;
    }
    & > div:last-child {
      display: none;
    }
    & > div:nth-child(2) {
      // margin-top: 15%;
      position: absolute;
      top: 50%;
      margin-top: -23px;
    }
    & > div:nth-child(3) {
      position: absolute;
      bottom: 0;
      margin-bottom: 28px;
    }
  }
}
.personnelSource_bottom {
  ::v-deep .label-column {
    & > div:nth-child(2) {
      position: absolute;
      bottom: 0;
      top:auto;
      margin-bottom: 28px;
    }
  }
}
</style>

