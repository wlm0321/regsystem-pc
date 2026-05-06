<template>
  <div class="statisticsAtten">
    <MyChart v-if="options.series[0].data.length" :id="'statisticsAtten'" :width="width" :height="height" :options="options" />
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import MyChart from '@/components/MyChart'
import { getBeforeDate } from '@/utils/index'
import { screenReportList } from '@/api/screenProject'
export default {
  components: {
    MyChart
  },
  data() {
    return {
      width: '100%',
      height: '210px',
      options: {
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        legend: {
          top: '3%',
          textStyle: {
            color: 'rgba(181, 185, 233, 1)'
          },
          data: ['在场人数', '考勤人数', '临时离场人数']
        },
        xAxis: {
          type: 'category',
          nameLocation: 'start',
          data: [],
          nameTextStyle: {
            show: true,
            color: 'rgba(181, 185, 233, 1)',
            fontSize: 15,
            fontWeight: 'bold',
            align: 'left'
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(181, 185, 233, 1)',
              width: 0.5,
              opacity: 0.5
            }
          },
          axisTick: {
            show: true,
            alignWithLabel: true
          },
          minorSplitLine: {
            show: true
          },
          boundaryGap: true
        },
        yAxis: {
          type: 'value',
          axisLine: {
            show: true,
            lineStyle: {
              width: 0.5,
              opacity: 0.5,
              color: 'rgba(181, 185, 233, 1)'
            }
          },
          boundaryGap: true,
          splitLine: {
            show: true,
            lineStyle: {
              color: 'rgba(59, 64, 142, 1)'
            }
          }

        },
        tooltip: {
          trigger: 'axis'
        },
        series: [
          {
            data: [],
            type: 'line',
            smooth: true // 是否是平滑曲线显示
          }
        ]
      }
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
    this.dayList()
    this.getList()
  },
  methods: {
    dayList() {
      const day = Array.from(new Array(14), (x, y) => y--)
      const dayList = day.map(item => {
        return getBeforeDate(item + 1).substring(5)
      })
      this.options.xAxis.data = dayList.reverse()
    },
    async  getList() {
      const postData = {
        projectId: this.projectId
      }
      const data = await screenReportList(postData)
      if (data.code === 20000) {
        const total = []; const actual = []; const autoExit = [] // total 在场人数 actual 实际考勤人数 actual 离场人数
        if (data.data.array.length > 0) {
          data.data.array.map(item => {
            total.push(item.total || 0)
            actual.push(item.actual || 0)
            autoExit.push(item.autoExit || 0)
          })
          this.options.series = [
            {
              name: '在场人数',
              type: 'line',
              smooth: true, // 是否是平滑曲线显示
              data: total.reverse(),
              itemStyle: {
                color: 'rgba(23, 118, 255, 1)'
              }
            },
            {
              name: '考勤人数',
              type: 'line',
              smooth: true, // 是否是平滑曲线显示
              data: actual.reverse(),
              itemStyle: {
                color: 'rgba(203, 137, 28, 1)'
              }
            },
            {
              name: '临时离场人数',
              type: 'line',
              smooth: true, // 是否是平滑曲线显示
              data: autoExit.reverse(),
              itemStyle: {
                color: 'rgba(141, 110, 255, 1)'
              }
            }
          ]
        } else {
          this.options.series[0].data = []
        }
      }
    }

  }
}
</script>
