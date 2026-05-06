<template>
  <div>
    <upload-span
      :id="'upload-video'"
      :filters="filtersArr"
      @err="videoErr"
      @add="videoAdd"
      @progress="videoProgress"
      @success="videoSuccess"
    >
      <div>
        <el-button v-if="!disabled && !(videoList.length !== 0 && single)" type="primary">
          选择文件
        </el-button>
      </div>
    </upload-span>
    <div class="clearfix">
      <div v-for="(v,index) in videoList" :key="index" class="fll mt10 mr16">
        <div class="font50 text-c pos-r">
          <!-- <svg-icon :icon-class="'movie'" /> -->
          <img v-if="image" :src="image" class="cover-img">
          <img v-else :src="v.url + '?vframe/jpg/offset/1'" class="cover-img">
          <div class="font12 line-h20">
            <div>
              {{ v.oldName }}
            </div>
            <div v-if="v.isUpload">
              {{ v.newName }}
            </div>
            <div v-if="!v.isUpload">
              <span class="opr-span my-cursor color-the" @click="play(v)">播放</span>
            </div>
          </div>
          <span v-if="!disabled" class="movie-close" @click="delVideo(v,index)">
            <svg-icon :icon-class="'close'" />
          </span>
        </div>
      </div>
      <div v-if="videoList.length === 0 && disabled" class="text-c color-999 mt10 font12">
        暂无视频
      </div>
      <el-dialog
        v-if="diaShow"
        width="800px"
        :title="diaTitle"
        :visible.sync="diaShow"
      >
        <div class="video-show text-c">
          <audio v-if="type === 101" :src="src" controls="controls" />
          <video v-else :src="src" controls="controls" />
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import UploadSpan from '@/components/UploadSpan'
import {
  getSuffix,
  downloadFile
} from '@/utils'
export default {
  components: {
    UploadSpan
  },
  props: {
    list: {
      type: Array,
      default: null
    },
    disabled: {
      type: Boolean,
      default: null
    },
    single: {
      type: Boolean,
      default: null
    },
    filters: {
      type: Boolean,
      default: null
    },
    // 100视频，101音频
    type: {
      type: String,
      default: null
    },
    image: {
      type: Array || String,
      default: null
    }
  },
  data() {
    return {
      videoList: [],
      isLoading: false,
      diaTitle: '视频播放',
      diaShow: false,
      src: '',
      filtersArr: []
    }
  },
  watch: {
    'list': function(newVal) {
      this.videoList = this.$fn.deepClone(this.list)
      this.videoList.map(v => {
        v.isUpload = false
        v.newName = v.title
        v.oldName = v.title
      })
    },
    deep: true
  },
  created() {
    this.filtersArr = this.filters || [
      {
        title: 'video',
        extensions: 'rm,rmvb,mpeg,mov,mtv,dat,wmv,avi,3gp,amv,dmv,flv,mp4,mkv'
      }
    ]
    this.videoList = this.$fn.deepClone(this.list)
    this.videoList.map(v => {
      v.isUpload = false
      v.newName = v.title
      v.oldName = v.title
    })
  },
  methods: {
    play(v) {
      if (this.type === 101) {
        this.diaTitle === '音频播放'
      } else {
        this.diaTitle === '视频播放'
      }
      this.src = v.url
      this.diaShow = true
    },
    delVideo(v, index) {
      this.$confirm('确定删除该文件吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(() => {
        if (v.isUpload) {
          v.destroy()
          this.videoList.splice(index, 1)
        } else {
          this.videoList.map((q, qIndex) => {
            if (q.id === v.id) {
              this.videoList.splice(qIndex, 1)
            }
          })
          this.$message({
            type: 'success',
            message: '删除成功!'
          })
          this.emit()
        }
        this.$emit('delSuccess')
      }).catch(() => {})
    },
    download(v) {
      downloadFile(v.url, v.newName)
    },
    videoErr() {
      this.isLoading = false
    },
    videoAdd(file) {
      const obj = file
      obj.oldName = obj.name
      obj.newName = '等待上传中...'
      obj.isUpload = true
      if (this.single) {
        this.videoList = []
        this.videoList.push(obj)
      } else {
        this.videoList.push(obj)
      }
    },
    videoProgress(file) {
      this.videoList.map(v => {
        if (v.id === file.id) {
          v.newName = '正在上传中' + file.percent + '%...'
        }
      })
      this.isLoading = true
    },
    videoSuccess(res, file) {
      this.isLoading = false
      console.info(res)
      this.videoList.map(v => {
        if (v.id === file.id) {
          v.newName = file.oldName
          v.url = res
          v.isUpload = false
          this.$message({
            type: 'success',
            message: '上传成功!'
          })
        }
      })
      this.emit()
    },
    emit() {
      const list = []
      this.videoList.map(v => {
        if (!v.isUpload) {
          if (this.single) {
            list[0] = {
              title: v.newName,
              type: 100,
              fileSize: v.size,
              url: v.url,
              name: v.newName,
              suffix: getSuffix(v.newName)
            }
          } else {
            list.push({
              title: v.newName,
              type: 100,
              fileSize: v.size,
              url: v.url,
              name: v.newName,
              suffix: getSuffix(v.newName)
            })
          }
        }
      })
      this.$emit('update:list', list)
    }
  }
}
</script>

<style lang="scss" scoped>
@import "src/styles/mixin.scss";
.video-show {
  padding: 0 10px;
  video {
    width: 100%;
    height: auto;
  }
}
.movie-close {
  position: absolute;
  top: -5px;
  right: -10px;
  font-size: 16px;
  color: $theme;
  cursor: pointer;
}
.cover-img{
  width: 160px;
  height: auto;
}
</style>
