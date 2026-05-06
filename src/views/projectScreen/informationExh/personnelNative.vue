<template>
  <div class="personnelNative">
    <div v-if="options.series[0].data.length" id="china_map" class="china_map" />
  </div>
</template>
<script>
import * as echarts from 'echarts'
import 'echarts/map/js/china'
// import './china'
import { screenPlaceStatisticList } from '@/api/screenProject'
import { mapGetters } from 'vuex'
export default {
  data() {
    return {
      options: {
        tooltip: {
          triggerOn: 'mousemove', // mousemove、click
          padding: [2, 14],
          borderWidth: 1,
          borderColor: '#659CE4',
          backgroundColor: '#343C74',
          textStyle: {
            color: '#fff',
            fontSize: 12
          },
          formatter: function(e, t, n) {
            const data = e.data
            // 模拟数据
            const context = `
               <div>
                <p><b style="font-size:15px;">民工数量</b></p>
                   <p><b style="font-size:15px;">${data.name} : ${data.value}</b></p>
               </div>
            `
            return context
          }
        },
        visualMap: {
          show: true,
          min: 0,
          max: 500,
          left: 26,
          bottom: 60,
          text: ['高', '低'],
          showLabel: true,
          realtime: false, // 拖拽时，是否实时更新。 false 结束时更新
          calculable: true, // 是否显示拖拽用的手柄
          // color: ['red', 'blue', '#5E63EB'],
          textStyle: {
            color: '#fff'
          },
          inRange: {
            color: ['#1A2148', '#336DA9', '#68A3E0']
          },
          pieces: [
            {
              gte: 100,
              label: '>= 1000',
              color: '#1f307b'
            },
            {
              gte: 500,
              lt: 999,
              label: '500 - 999',
              color: '#3c57ce'
            },
            {
              gte: 100,
              lt: 499,
              label: '100 - 499',
              color: '#6f83db'
            },
            {
              gte: 10,
              lt: 99,
              label: '10 - 99',
              color: '#9face7'
            },
            {
              lt: 10,
              label: '<10',
              color: '#bcc5ee'
            }
          ]
        },
        geo: {
          map: 'china',
          roam: true,
          scaleLimit: {
            min: 1,
            max: 3
          },
          zoom: 1,
          top: 0,
          label: {
            normal: {
              show: true,
              fontSize: '10',
              color: '#DEE0Ff'
            }
          },
          emphasis: {
            itemStyle: {
              areaColor: '#245C96',
              shadowOffsetX: 0,
              shadowOffsetY: 0,
              borderWidth: 0
            },
            label: {
              show: true,
              color: '#fff'
            }
          }
        },
        series: [
          {
            name: '地图',
            type: 'map',
            geoIndex: 0,
            data: []
          }
        ]
      },
      // echart data
      dataList: [
        {
          name: '南海诸岛',
          value: 0
          // eventTotal: 100,
          // specialImportant: 10,
          // import: 10,
          // compare: 10,
          // common: 40,
          // specail: 20
        },
        {
          name: '北京',
          value: 0
        },
        {
          name: '天津',
          value: 0
        },
        {
          name: '上海',
          value: 0
        },
        {
          name: '重庆',
          value: 0
        },
        {
          name: '河北',
          value: 0
        },
        {
          name: '河南',
          value: 0
        },
        {
          name: '云南',
          value: 0
        },
        {
          name: '辽宁',
          value: 0
        },
        {
          name: '黑龙江',
          value: 0
        },
        {
          name: '湖南',
          value: 0
        },
        {
          name: '安徽',
          value: 0
        },
        {
          name: '山东',
          value: 0
        },
        {
          name: '新疆',
          value: 0
        },
        {
          name: '江苏',
          value: 0
        },
        {
          name: '浙江',
          value: 0
        },
        {
          name: '江西',
          value: 0
        },
        {
          name: '湖北',
          value: 0
        },
        {
          name: '广西',
          value: 0
        },
        {
          name: '甘肃',
          value: 0
        },
        {
          name: '山西',
          value: 0
        },
        {
          name: '内蒙古',
          value: 0
        },
        {
          name: '陕西',
          value: 0
        },
        {
          name: '吉林',
          value: 0
        },
        {
          name: '福建',
          value: 0
        },
        {
          name: '贵州',
          value: 0
        },
        {
          name: '广东',
          value: 0
        },
        {
          name: '青海',
          value: 0
        },
        {
          name: '西藏',
          value: 0
        },
        {
          name: '四川',
          value: 0
        },
        {
          name: '宁夏',
          value: 0
        },
        {
          name: '海南',
          value: 0
        },
        {
          name: '台湾',
          value: 0
        },
        {
          name: '香港',
          value: 0
        },
        {
          name: '澳门',
          value: 0
        }
      ]

    }
  },
  computed: {
    ...mapGetters([
      'projectId'
    ])

  },
  created() {
    this.setEchartOption()
    this.placeList()
  },
  mounted() {
    this.$nextTick(() => {
      this.initEchartMap()
    })
  },
  methods: {
    // 初始化中国地图
    initEchartMap() {
      const mapDiv = document.getElementById('china_map')
      const myChart = echarts.init(mapDiv)
      myChart.setOption(this.options)
    },
    // 修改echart配制
    setEchartOption() {
      this.options.series[0]['data'] = this.dataList
    },
    async placeList() {
      const postData = {
        projectId: this.projectId
      }
      const data = await screenPlaceStatisticList(postData)
      if (data.code === 20000) {
        if (data.data.array.length) {
          const cityList = []
          const numList = []
          data.data.array.map(item => {
            numList.push(item.number)
            cityList.push({ name: item.place, value: item.number })
          })
          this.options.visualMap.max = numList.sort((old, New) => { return New - old })[0]
          cityList.map(item => {
            this.dataList.map(x => {
              if (item.name === x.name) {
                x.value = item.value
              }
            })
          })
          this.options.series[0]['data'] = this.dataList
          this.$nextTick(() => {
            this.initEchartMap()
          })
        }
      }
    }
  }
}
</script>
<style scoped lang='scss'>
.personnelNative {
 height:100%;
  width: 100%;
  position: relative;
}

.personnelNative .china_map {
  height:100%;
  width: 100%;
}
.personnelNative .china_map_logo {
  position: absolute;
  top: 0;
  left: 0;
  width: 45px;
}
</style>
<style>
.china_map .tooltip_style {
  line-height: 1.7;
  overflow: hidden;
}
.china_map .tooltip_left {
  float: left;
}
.china_map .tooltip_right {
  float: right;
}
</style>

