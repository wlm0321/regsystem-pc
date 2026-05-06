<template>
  <div class="pieChartBox">
    <div :id="id" :style="{width: width, height: height}" />
  </div>
</template>
<script>
import echarts from 'echarts/lib/echarts'
//  import 'echarts/lib/chart/line'
import 'echarts/lib/chart/pie'
import 'echarts/lib/component/tooltip'
import 'echarts/lib/component/title'
import 'echarts/lib/component/legend'
import 'echarts/lib/component/legendScroll'
export default {
  props: {
    id: {
      type: String,
      required: true
    },
    data: {
      type: Array
    },
    width: {
      type: String,
      default: '340px'
    },
    height: {
      type: String,
      default: '400px'
    },
    color: {
      type: Array,
      default: () => {
        return ['#7CB8F8', '#FCC169', '#889FF6', '#D2AE9A', '#AFD166', '#FF9796', '#4ACBAE', '#CA9AC8', '#6AC48A', '#E9945B', '#6B937A', '#C87D6F']
      }
    },
    legend: {
      type: Object
    },
    type: {
      type: String
    }
  },
  data() {
    return {
      myEchart: null
    }
  },
  watch: {
    data: {
      handler(newVal, oldVal) {
        this.setOption()
      },
      deep: true
    }
  },
  mounted() {
    this.initChart()
  },
  methods: {
    initChart() {
      this.myEchart = echarts.init(document.getElementById(this.id))
      this.setOption()
    },
    setOption() {
      const options = {
        color: this.color,
        legend: {
          ...this.legend,
          top: 300,
          left: 0,
          align: 'left',
          itemWidth: 12,
          useHTML: true,
          itemHeight: 5,
          textStyle: {
            fontSize: 12
          },
          formatter: (name) => {
            return name.length > 5 ? name.substr(0, 5) + '...' : name
          }
        },
        textStyle: {
          width: 10
        },
        tooltip: {
          trigger: 'item',
          formatter: (item) => {
            const unit = this.type === 'class' ? this.$t('ClassUnit') : this.$t('PersonUnit')
            return item.data.name + ':' + item.data.value + unit
          }
        },
        series: [
          {
            type: 'pie',
            radius: ['50%', '70%'],
            center: ['50%', '40%'],
            avoidLabelOverlap: false,
            label: {
              normal: {
                show: false
              },
              emphasis: {
                show: false
              }
            },
            data: this.data,
            itemStyle: {
              normal: {
                borderColor: '#FFFFFF', borderWidth: 2
              }
            }
          }
        ]
      }
      //        var myEchart = echarts.init(document.getElementById(this.id))
      this.myEchart.setOption(options)
    }
  }
}
</script>
