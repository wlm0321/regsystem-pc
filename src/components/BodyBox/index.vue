<template>
  <div class="line-h40">
    <el-row>
      <el-col :span="24">
        <div class="clearfix">
          <div class="muscel-box text-c">
            <div class="tit">
              肌肉示意图
            </div>
            <div class="body-all" :style="{'height': 750 * scale + 'px','width': 750 * scale + 'px'}">
              <img src="https://oss.zhihanyun.com/jjydmp_body_bg.png">
              <img src="https://oss.zhihanyun.com/jjydmp_body_front112-bg.png" class="zIndex2">
              <img src="https://oss.zhihanyun.com/jjydmp_body_back113-bg.png">
              <div v-for="(v,index) in post.muscleList" :key="index">
                <div v-if="v.type && v.orientation === 100">
                  <img v-if="v.importance !== 101" :class="{'zIndex2': v.type === 112}" :src="`https://oss.zhihanyun.com/jjydmp_body_front${v.type}.png`">
                  <img v-else :class="{'zIndex2': v.type === 112}" :src="`https://oss.zhihanyun.com/jjydmp_body_front${v.type}-less.png`">
                </div>
              </div>
              <div v-for="(v,index) in post.muscleList" :key="'back' + index">
                <div v-if="v.type && v.orientation === 101">
                  <img v-if="v.importance !== 101" :class="{'zIndex2': v.type !== 113}" :src="`https://oss.zhihanyun.com/jjydmp_body_back${v.type}.png`">
                  <img v-else :class="{'zIndex2': v.type !== 113}" :src="`https://oss.zhihanyun.com/jjydmp_body_back${v.type}-less.png`">
                </div>
              </div>

            </div>
          </div>
          <div class="muscel-box">
            <div class="tit">
              肌肉设置
            </div>
            <div>
              <el-row v-for="(v,index) in post.muscleList" :key="index">
                <el-col :span="1">
                  <div class="dis-in" />
                </el-col>
                <el-col :span="5">
                  <el-select v-model="v.orientation" placeholder="正反面" @change="orientationChange($event, v)">
                    <el-option
                      v-for="(q,qindex) in $enums.muscleOrientation"
                      :key="qindex"
                      :value="q.value"
                      :label="q.label"
                    >
                      {{ q.label }}
                    </el-option>
                  </el-select>
                </el-col>
                <el-col :span="1">
                  <div class="dis-in" />
                </el-col>
                <el-col :span="5">
                  <el-select
                    v-if="v.orientation === 100"
                    v-model="v.type"
                    placeholder="肌肉名称"
                    @change="muscleChange"
                  >
                    <el-option
                      v-for="(q,qindex) in $enums.muscleFrontType"
                      :key="qindex"
                      :value="q.value"
                      :label="q.label"
                    >
                      {{ q.label }}
                    </el-option>
                  </el-select>
                  <el-select
                    v-if="v.orientation === 101"
                    v-model="v.type"
                    placeholder="肌肉名称"
                    @change="muscleChange"
                  >
                    <el-option
                      v-for="(q,qindex) in $enums.muscleBackType"
                      :key="qindex"
                      :value="q.value"
                      :label="q.label"
                    >
                      {{ q.label }}
                    </el-option>
                  </el-select>
                  <el-select
                    v-if="v.orientation === null"
                    v-model="v.type"
                    placeholder="肌肉名称"
                    @change="muscleChange"
                  />
                </el-col>
                <el-col :span="1">
                  <div class="dis-in" />
                </el-col>
                <el-col :span="5">
                  <el-select v-model="v.importance" placeholder="重要程度" @change="muscleChange">
                    <el-option
                      v-for="(q,qindex) in $enums.muscleImportance"
                      :key="qindex"
                      :value="q.value"
                      :label="q.label"
                    >
                      {{ q.label }}
                    </el-option>
                  </el-select>
                </el-col>
                <el-col :span="1">
                  <div class="dis-in" />
                </el-col>
                <el-col :span="5">
                  <div class="text-l font12 line-h40 color-blue">
                    <span class="my-cursor" @click="del(index)">
                      删除
                    </span>
                  </div>
                </el-col>
              </el-row>
              <div class="line-h30">
                <span class="my-cursor color-blue font12 ml24" @click="add">
                  添加
                </span>
              </div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  props: {
    muscleList: {
      type: Array,
      default: null
    }
  },
  data() {
    return {
      post: {
        muscleList: []
      },
      scale: 0.5
    }
  },
  watch: {
    muscleList() {
      this.post.muscleList = this.muscleList
    },
    deep: true
  },
  created() {
    if (this.muscleList.length === 0) {
      this.post.muscleList.push({
        type: null,
        orientation: 100,
        importance: null
      })
      this.post.muscleList.push({
        type: null,
        orientation: 101,
        importance: null
      })
    }
  },
  mounted() {},
  methods: {
    del(index) {
      this.post.muscleList.splice(index, 1)
      this.$emit('update:muscleList', this.post.muscleList)
    },
    add() {
      this.post.muscleList.push({
        type: null,
        orientation: null,
        importance: null
      })
      this.$emit('update:muscleList', this.post.muscleList)
    },
    muscleChange() {
      this.$emit('update:muscleList', this.post.muscleList)
    },
    orientationChange(e, v) {
      v.type = null
      this.$emit('update:muscleList', this.post.muscleList)
    }
  }
}
</script>

<style lang="scss" scoped>
.no-import {
  opacity: 0.6;
}

.zIndex2 {
  z-index: 2;
}

.muscel {
  position: absolute;
}

.body-all {
  position: relative;
  display: inline-block;

  img {
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: 100%;
  }
}

.front {
  position: relative;
  float: left;
  margin: 20px 40px;

  img {
    height: 100%;
    width: 100%;
  }
}

.back {
  position: relative;
  float: left;
  margin: 20px 0 20px 30px;

  img {
    height: 100%;
    width: 100%;
  }
}

.action-label {
  float: left;
  width: 100px;
}

.muscel-box {
  width: 400px;
  min-height: 400px;
  border: 1px solid #dddddd;
  float: left;
  margin-right: 30px;
  margin-top: 10px;

  .tit {
    height: 40px;
    line-height: 40px;
    border-bottom: 1px solid #dddddd;
    text-align: center;
    background: #eaeaea;
  }
}
</style>
