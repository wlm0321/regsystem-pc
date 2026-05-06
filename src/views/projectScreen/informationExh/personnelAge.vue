<template>
  <div class="personnelAge">
    <MyChart v-if="options.series[0].data.length" :id="'personnelAge'" ref="personnelAge" :width="width" :height="height" :options="options" />
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import MyChart from '@/components/MyChart'
import { screenAgeStatisticList } from '@/api/screenProject'
export default {
  components: {
    MyChart
  },
  // props: {
  //   projectId: {
  //     type: String,
  //     default: ''
  //   }
  // },

  data() {
    return {
      myEchart: null,
      width: '100%',
      height: '100%',
      options: {
        color: ['#1CD1A1', '#59BCFB', '#FECA57 ', '#9574DF', '#C16D39'],
        legend: {
          bottom: '0%',
          textStyle: {
            color: '#B5B9E9'
          }
          // itemGap: 5
        },
        series: [
          {
            clockwise: false,
            startAngle: 180,
            alignTo: 'edge',
            top: 0 + '%',
            height: '78%',
            left: 'center',
            width: '100%',
            name: 'personnelAge',
            minMargin: 0,
            minAngle: 10,
            // minShowLabelAngle: 11, // 小于这个角度（0 ~ 360）的扇区，不显示标签（label 和 labelLine）。
            type: 'pie',
            showEmptyCircle: false,
            radius: ['30%', '50%'],
            label: {
              show: true,
              position: 'outside',
              align: 'left',
              lineHeight: 16,
              formatter(params) {
                if (params.value > 10) {
                  return `${params.value}人\n占${params.percent}%`
                } else if (params.value > 0 && params.value <= 10) {
                  return `${params.value}人占${params.percent}%`
                } else {
                  return `${params.value}人`
                }
              },
              rich: {
                time: {
                  fontSize: 12
                }
              }
            },
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 0
            },
            labelLine: {
              show: true,
              showAbove: true,
              length: 20,
              minTurnAngle: 10,
              maxSurfaceAngle: 180,
              length2: 30
            },
            labelLayout(params) {
              return {
                fontSize: Math.max(params.rect.width / 10, 5),
                x: params.rect.x + 10,
                y: params.rect.y + params.rect.height / 2,
                verticalAlign: 'middle',
                align: 'left'
              }
            },
            data: []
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
    this.getDataList()
  },
  methods: {
    async getDataList() {
      const postData = {
        projectId: this.projectId
      }
      const data = await screenAgeStatisticList(postData)
      if (data.code === 20000) {
        if (data.data.array.length) {
          const ageList = []
          const numList = []
          data.data.array.map(item => {
            if (item.number !== 0) {
              numList.push(item.number)
            }
            ageList.push({ name: item.AgeEnumsIntro, value: item.number, percent: item.percent })
          })
          this.options.series[0].data = ageList
          this.$nextTick(() => {
            // console.log(this.$refs.personnelAge, 'personnelAge')
            if (this.options.series[0].data.length) {
              this.$refs.personnelAge.initChart()
            }
          })

          const sourceNumber = numList.sort((old, New) => { return New - old }).slice(0, 2) // 选出最大的两个数
          const sourceList = data.data.array.reduce((prev, cur) => { // 过滤两条数据
            const currntNumber = cur.number
            const prevFilterNumbers = prev.filter(item => item.number === currntNumber)// 过滤加入的数组
            const targetFilterNumbers = sourceNumber.filter(item => item === currntNumber) // 过滤所有相同的数据
            return (sourceNumber.includes(currntNumber) && targetFilterNumbers.length > prevFilterNumbers.length) ? [...prev, cur] : prev
          }, [])
          this.$emit('sourceChange', sourceList)
        }
        if (!data.data.array.length) {
          this.options.series[0].data = [{ name: '暂无数据', value: 0 }]
          this.$nextTick(() => {
            this.$refs.personnelAge.initChart()
          })
        }
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.personnelAge {
  width: 100%;
  height: 82%;
}
</style>
