<template>
  <div :style="{width: width, height: height}">
    <img v-show="isImgShow" :src="picUrl" style="width:100%;height:auto">

    <div v-show="!isImgShow" :id="id" class="dis-in" :style="{width: width, height: height}" />

  </div>

</template>
<script>
import echarts from 'echarts/lib/echarts'

import 'echarts/lib/chart/line'
import 'echarts/lib/chart/pie'
import 'echarts/lib/chart/bar'
import 'echarts/lib/chart/radar'

import 'echarts/lib/component/dataZoom'
import 'echarts/lib/component/markLine'

import 'echarts/lib/component/grid'
import 'echarts/lib/component/tooltip'
import 'echarts/lib/component/title'
import 'echarts/lib/component/legend'
import 'echarts/lib/component/axis'
import 'echarts/lib/component/axisPointer'

export default {
  props: {
    id: {
      type: String,
      required: true
    },
    width: {
      type: String,
      default: '100%'
    },
    height: {
      type: String,
      default: '100%'
    },
    xAxis: {
      type: Object
    },
    yAxis: {
    },
    data: {
      type: Object
    },
    series: {
      type: Array
    },
    legend: {
      type: Object
    },
    tooltip: {
      type: Object
    },
    color: {
      type: Array
    },
    dataZoom: {
      type: Array
    },
    title: {},
    grid: {

    },
    radar: {

    }

  },
  data() {
    return {
      myChart: null,
      picUrl: '',
      isImgShow: false
    }
  },
  watch: {
    series: {
      handler(newVal, oldVal) {
        this.setChartOption()
      },
      deep: true
    }
  },
  beforeDestroy() {
    this.myChart.dispose()
  },
  mounted() {
    this.initChart()
  },
  methods: {
    initChart() {
      this.myChart = echarts.init(document.getElementById(this.id))
      this.setChartOption()
    },
    setChartOption() {
      var options = {
        xAxis: this.xAxis,
        yAxis: this.yAxis,
        tooltip: this.tooltip,
        legend: this.legend,
        title: this.title,
        color: this.color,
        series: this.series,
        dataZoom: this.dataZoom,
        grid: this.grid,
        radar: this.radar

      }
      this.myChart.setOption(options)
      const _this = this
      this.myChart.on('finished', function() {
        _this.picUrl = _this.myChart.getConnectedDataURL({
          // 导出的格式，可选 png, jpeg
          type: 'png',
          // 导出的图片分辨率比例，默认为 1。
          pixelRatio: 4
        })
        _this.$emit('chartLoaded')
      })
    }
  }
}

</script>
