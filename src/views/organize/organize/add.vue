<template>
  <div class="box pd30">
    <el-form
      ref="post"
      label-width="140px"
      :model="post"
      :rules="rules"
    >
      <el-form-item label="机构名称" prop="name">
        <el-input v-model="post.name" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="地区" prop="projectArea">
        <el-cascader
          v-model="post.projectArea"
          placeholder="请选择"
          :options="areaTypes"
          :props="areaProps"
        />
      </el-form-item>
      <el-form-item label="所属街道" prop="name">
        <el-input v-model="post.name" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="详细住址" prop="address" class="pos-r">
        <el-input v-model="post.address" :disabled="true" placeholder="请输入" />
        <el-button type="primary" class="address-btn" @click="addAddress">选择位置</el-button>
      </el-form-item>
      <el-form-item label="联系人" prop="contactName">
        <el-input v-model="post.contactName" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="手机号" prop="contactPhone">
        <el-input v-model="post.contactPhone" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="有效时间" prop="timerange">
        <el-date-picker
          v-model="post.timerange"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="timestamp"
          @change="dateChange"
        />
      </el-form-item>
      <el-form-item label="">
        <button-async
          type="primary"
          class="ml30"
          size="small"
          :on-click="save"
        >保存</button-async>
        <el-button class="cancel" @click="cancel">
          取消
        </el-button>
      </el-form-item>
    </el-form>
    <el-dialog
      v-if="mapShow"
      :title="mapTitle"
      :visible.sync="mapShow"
      width="50%"
      class="back-dia"
    >
      <div class="all-map">
        <div id="addressMap" class="addressMap">
          <map-components :position.sync="position" />
        </div>
      </div>

      <div slot="footer" class="cancel pos-r">
        <el-button class="cancel" @click="mapShow = false">取消</el-button>

        <el-button type="primary" :loading="butDis" @click="saveMap">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  organizeAdd,
  organizeEdit,
  organizeInfo
} from '@/api/organize'
import MapComponents from '@/components/MapComponents'
import { isvalidatePhone } from '@/utils/validate'
// import { areaTree } from '@/api/config'
export default {
  components: {
    MapComponents
  },
  data() {
    const validatePhone = (rule, value, callback) => {
      if (!isvalidatePhone(value)) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    return {
      id: this.$route.query.id,
      post: {
        organizeId: '',
        name: '',
        address: '',
        areaId: '',
        lat: '',
        lon: '',
        contactPhone: '',
        contactName: '',
        projectArea: [],
        effectiveDate: '',
        expirationDate: '',
        timerange: []
      },
      rules: {
        name: [{
          required: true,
          trigger: 'blur',
          message: '请输入机构名称'
        }],
        areaId: [{
          required: true,
          trigger: 'blur',
          message: '请选择地区'
        }],
        address: [{
          required: true,
          trigger: 'change',
          message: '请选详细住址'
        }],
        contactPhone: [{
          required: true,
          trigger: 'blur',
          validator: validatePhone
        }],
        contactName: [{
          required: true,
          trigger: 'blur',
          message: '请输入联系人'
        }],
        timerange: [{
          required: true,
          type: 'array',
          message: '请选择'
        }],
        projectArea: [{
          required: true,
          type: 'array',
          message: '请选择'
        }]
      },
      timerange: [],
      position: {},
      mapShow: false,
      mapTitle: '',
      butDis: false,
      areaTypes: [],
      areaProps: {
        value: 'areaId',
        label: 'name',
        children: 'children'
      }
    }
  },
  created() {
    // areaTree().then(res => {
    //   const arr = res.data.children
    //   arr.map(v => {
    //     this.dealArr(v)
    //   })
    //   this.areaTypes = arr
    // })
    this.id && this.init()
  },
  mounted() {},
  methods: {
    dateChange(val) {
      this.post.effectiveDate = Date.parse(val[0])
      this.post.expirationDate = Date.parse(val[1])
    },
    dealArr(v) {
      if (v.children.length > 0) {
        v.children.map(q => {
          this.dealArr(q)
        })
      } else {
        v.children = null
      }
    },
    addAddress() {
      this.mapShow = true
      this.mapTitle = '选择位置'
      this.position.longitude = this.post.lon
      this.position.latitude = this.post.lat
      this.position.address = this.post.address
    },
    saveMap() {
      if (!this.position.address) {
        this.$message.error('请输入地址')
        return
      }
      if (!this.position.latitude) {
        this.$message.error('请选择位置')
        return
      }
      this.mapShow = false
      this.post.lon = this.position.longitude
      this.post.lat = this.position.latitude
      this.post.address = this.position.address
    },
    init() {
      organizeInfo({
        organizeId: this.id
      }).then(res => {
        this.$fn.setVal(this.post, res.data)
        this.post.timerange = [this.post.effectiveDate, this.post.expirationDate]
        this.post.projectArea = res.data.areas
      })
    },
    handleRes() {
      this.$notify({
        title: '成功',
        message: '保存成功',
        type: 'success',
        duration: 3000
      })
      this.butDis = false
      this.cancel()
    },
    save() {
      let promise = null
      this.$refs.post.validate(valid => {
        if (valid) {
          this.butDis = true
          const post = this.$fn.deepClone(this.post)
          post.areaId = post.projectArea[post.projectArea.length - 1]
          console.log(post.address)
          post.effectiveDate = post.timerange[0]
          post.expirationDate = post.timerange[1]
          delete post.timerange
          if (!this.id) {
            promise = organizeAdd(post)
              .then(() => {
                this.handleRes()
              })
          } else {
            promise = organizeEdit(post)
              .then(() => {
                this.handleRes()
              })
          }
        }
      })
      return promise
    },
    cancel() {
      this.$router.push({
        path: '/organize/organize/list'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import "src/styles/mixin.scss";

.address-btn {
  position: absolute;
  right: -100px;
  top: 0;
}

.all-map {
  padding: 0 30px;
}

.box {
  width: 800px;
}
</style>
