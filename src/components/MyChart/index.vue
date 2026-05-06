<template>
  <div :id="id" :style="{width: width, height: height}" />
</template>
<script>
import * as echarts from 'echarts'
// 接下来的使用就跟之前一
export default {
  props: {
    id: {
      type: String,
      required: true
    },
    width: {
      type: String,
      default: '180px'
    },
    height: {
      type: String,
      default: '180px'
    },
    options: {
      type: Object,
      default: function() {
        return {}
      }
    }
  },
  data() {
    return {
      myChart: null

    }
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
      var options = this.options
      // console.log(options)
      this.myChart.setOption(options, true)
    }
  }
}
</script>
