<template>
  <div class="teamGroupAtten">
    <MyChart v-if="options.series[0].data.length" :id="'teamGroupAtten'" ref="teamGroupAtten" :options="options" />
    <div class="legend">
      <el-row v-for="(item,index) in options.series[0].data" :key="index+'teamGroupAtten'" :gutter="10" class="mb10">
        <el-col :span="16">
          <i class="mark" :style="{'background-color': options.color[index%5]}" />
          <span class="name">{{ item.name }}</span>
        </el-col>
        <el-col :span="8" :style="{'color': options.color[index%5]}">{{ item.value }}人</el-col>
      </el-row>
    </div>

  </div>
</template>
<script>
import MyChart from '@/components/MyChart'
import { screenWorkTypeList } from '@/api/screenProject'
export default {
  components: {
    MyChart
  },
  props: {
    projectId: {
      type: [Number, String],
      default: null
    }
  },
  data() {
    return {
      options: {
        color: ['#FECA57', '#CB891C', '#4EB09D', '#59BCFB', '#5E63EB'],
        // toolbox: {
        //   show: true,
        //   feature: {
        //     mark: { show: true }, // 自定义工具按钮
        //     dataView: { show: true, readOnly: false }, // 数据视图工具，可以展现当前图表所用的数据，编辑后可以动态更新。
        //     restore: { show: true, title: '还原' },
        //     saveAsImage: { show: true }
        //   }
        // },
        showEmptyCircle: true,
        tooltip: {
          show: true,
          trigger: 'item',
          formatter: function(parms) {
            var str = parms.marker + '' + parms.data.name + '</br>' + '数量：' + parms.data.value + '</br>' + '占比：' + parms.percent + '%'
            return str
          }
        },
        series: [
          {
            type: 'pie',
            radius: ['15%', '70%'],
            roseType: 'radius',
            itemStyle: {
              borderRadius: 0
            },
            label: {
              show: false,
              position: 'outer',
              formatter: function(parms) {
                return parms.data.name
              }
            },
            data: []
          }
        ]
      }
    }
  },
  created() {
    this.teamGroupList()
  },
  mounted() {
  },
  methods: {
    async teamGroupList() {
      const postData = {
        projectId: this.projectId
      }
      const data = await screenWorkTypeList(postData)
      if (data.code === 20000) {
        const teamArray = data.data.array.slice(0, 5)
        this.options.series[0].data = teamArray.map(item => {
          return {
            name: item.workTypeIntro,
            value: item.signNumber
          }
        })
        if (!data.data.array.length) {
          this.options.series[0].data = [{ name: '暂无数据', value: 0 }]
        }
        this.$nextTick(() => {
          // console.log(this.options.series[0].data, '13232')
          if (this.options.series[0].data[0].name !== '暂无数据') {
            this.$refs.teamGroupAtten.initChart()
          }
        })
      }
    }
  }
}
</script>
<style lang="scss">
.teamGroupAtten {
  height: 180px;
  width: 100%;
  display: flex;
  .legend {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    /*display: flex;*/
    /*flex-direction: column;*/
    /*align-items: center;*/
    /*justify-content: center;*/
    height: 180px;
    margin-left: 20px;
    font-size: 14px;
    .mark {
      display: inline-block;
      width: 10px;
      height: 10px;
      margin-right: 10px;
    }
    .name {
      color: #b5b9e9;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      line-height: 14px;
    }
  }
}
</style>
