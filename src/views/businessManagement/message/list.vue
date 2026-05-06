<template>
  <div class="businessManagement padd15">
    <el-row>
      <el-form ref="businessForm" :inline="true" :model="businessForm">
        <el-form-item label="企业名称" prop="name">
          <el-input v-model="businessForm.name" class="w200" placeholder="请输入企业名称" />
        </el-form-item>
        <el-form-item label="统一社会信用代码" prop="code" label-width="120px">
          <el-input v-model="businessForm.code" v-Alphabet maxlength="18" class="w200" placeholder="请输入统一社会信用代码" />
        </el-form-item>
        <el-form-item label-width="40px">
          <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('businessForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button>
        </el-form-item>

      </el-form>
    </el-row>
    <el-row class="text-r">
      <div class="dis-flex-bet">
        <div class="text-l">
          <el-button type="primary" size="small" class=" but-search but mr5" @click="addEnterprise">
            <svg-icon icon-class="tianjia1 " class="mr5" font-size="16px" />
            新增
          </el-button>
        </div>
        <div class="text-r">
          <!-- <el-button type="primary" size="small" class=" but-search but" @click="search">
            <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" />查询
          </el-button>
          <el-button size="small" class=" but-reset but" @click="reset('businessForm')">
            <svg-icon icon-class="reset" class="mr5" font-size="16px" />重置
          </el-button> -->
        </div>
      </div>
    </el-row>
    <table-list ref="table" class="mt20" api="/api/home/user/organize/list" :search-param="businessForm" :keep-alive="true">
      <el-table-column :label="'企业名称'">
        <template slot-scope="scope">
          {{ scope.row.name }}
        </template>
      </el-table-column>
      <el-table-column :label="'统一社会信用代码'">
        <template slot-scope="scope">
          {{ scope.row.code }}
        </template>
      </el-table-column>
      <el-table-column :label="'法定代表人'">
        <template slot-scope="scope">
          {{ scope.row.legalPerson }}
        </template>
      </el-table-column>
      <el-table-column :label="'办公电话'">
        <template slot-scope="scope">
          {{ scope.row.telephone }}
        </template>
      </el-table-column>
      <el-table-column :label="'注册日期'">
        <template slot-scope="scope">
          {{ scope.row.registerTime | parseTime('{y}-{m}-{d}') }}
        </template>
      </el-table-column>
      <el-table-column :label="'操作'">
        <template slot-scope="scope">
          <div class="just_warp">
            <span class="opr-btn btn-edit" @click="details(scope.row,'details')">详情</span>
            <span class="opr-btn btn-edit" @click="details(scope.row,'edit')">编辑</span>
          </div>
        </template>
      </el-table-column>
    </table-list>
    <el-dialog v-if="businessShow" width="40%" :title="businessTitle" :close-on-click-modal="true" :visible.sync="businessShow">
      <el-form ref="businessAddForm" :model="addForm" :rules="businessFormRules">
        <form-row :label="'统一社会信用代码:'" :alt="'code'" :need="businessTitle !== '企业详情'? true:false">
          <div slot="con">
            <el-input v-if="businessTitle !== '企业详情'" v-model="addForm.code" v-Alphabet v-trim maxlength="18" :disabled="businessTitle !== '添加企业'?true:false" placeholder="请输入统一社会信用代码" />
            <span v-else>{{ addForm.code | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'企业名称:'" :alt="'name'" :need="businessTitle !== '企业详情'? true:false">
          <div slot="con">
            <el-input v-if="businessTitle !== '企业详情'" v-model="addForm.name" v-trim placeholder="请输入企业名称" />
            <span v-else>{{ addForm.name | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'注册日期:'" :alt="'registerTime'" :need="businessTitle !== '企业详情'? true:false">
          <div slot="con">
            <el-date-picker v-if="businessTitle !== '企业详情'" v-model="addForm.registerTime" type="date" placeholder="请选择注册日期" value-format="timestamp" />
            <span v-else>{{ addForm.registerTime | parseTime('{y}-{m}-{d}') }}</span>
          </div>
        </form-row>
        <form-row :label="'注册区域:'" :alt="'areaCode'">
          <div slot="con">
            <el-cascader v-show="businessTitle !== '企业详情'" ref="myCascader" v-model="addForm.areaId" placeholder="请选择参建单位地区" :options="areaTypes" :props="areaProps" />
            <span v-show="businessTitle === '企业详情'">{{ areaParent | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'企业营业地址:'" :alt="'address'">
          <div slot="con">
            <el-input v-if="businessTitle !== '企业详情'" v-model="addForm.address" v-trim placeholder="请输入企业营业地址" />
            <span v-else>{{ addForm.address | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'法定代表人:'" :alt="'legalPerson'" :need="businessTitle !== '企业详情'? true:false">
          <div slot="con">
            <el-input v-if="businessTitle !== '企业详情'" v-model="addForm.legalPerson" v-trim placeholder="请输入法定代表人" />
            <span v-else>{{ addForm.legalPerson | isExist }}</span>
          </div>
        </form-row>
        <form-row :label="'办公电话:'" :alt="'telephone'">
          <div slot="con">
            <el-input v-if="businessTitle !== '企业详情'" v-model="addForm.telephone" maxlength="11" placeholder="请输入办公电话" @keyup.native="addForm.telephone=figure(addForm.telephone)" />
            <span v-else>{{ addForm.telephone | isExist }}</span>
          </div>
        </form-row>
      </el-form>
      <span v-if="businessTitle !== '企业详情'" slot="footer" class="dialog-footer">
        <el-button size="small" @click="businessShow=false">取消</el-button>
        <el-button type="primary" size="small" :loading="butDis" @click="saveAddBusiness">保存</el-button>
      </span>
    </el-dialog>
  </div>

</template>
<script>
import { getArea } from '@/api/config'
import { organizeAdd, organizeInfo, organizeEdit } from '@/api/businessMessage'
import { isvalidatePhone, figure, NumberCheck } from '@/utils/validate'
export default {
  data() {
    const validatePhone = (rule, value, callback) => {
      if (value && !isvalidatePhone(value)) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    return {
      figure,
      NumberCheck,
      businessTitle: '添加企业',
      businessForm: {
        name: '',
        code: ''
      },
      butDis: false,
      addForm: {
        name: '',
        code: '',
        areaId: '',
        address: '',
        registerTime: '',
        legalPerson: '',
        telephone: ''
      },
      businessFormRules: {
        code: {
          required: true,
          trigger: 'blur',
          message: '请输入统一社会信用代码'
        },
        name: {
          required: true,
          trigger: 'blur',
          message: '请输入企业名称'
        },
        registerTime: {
          required: true,
          trigger: 'change',
          message: '请选择注册日期'
        },
        legalPerson: {
          required: true,
          trigger: 'blur',
          message: '请输入法定代表人'
        },
        telephone: {
          trigger: 'blur',
          validator: validatePhone
        }
      },
      areaParent: '', // 地区扩展
      businessShow: false,
      areaProps: {
        value: 'id',
        label: 'name',
        children: 'children'
      },
      areaTypes: []
    }
  },
  mounted() {
    this._getArea()
  },
  methods: {
    async _getArea() {
      const data = await getArea()
      if (data.code === 20000) {
        const area = this.$fn.filterArea(data.data.children)
        this.areaTypes = area
      }
    },
    async details(row, val) {
      const postData = {
        organizeId: row.organizeId
      }
      const data = await organizeInfo(postData)
      if (data.code === 20000) {
        this.businessShow = true
        this.$fn.setVal(this.addForm, data.data)
        if (val === 'details') {
          this.businessTitle = '企业详情'
          this.addForm.registerTime = new Date(this.addForm.registerTime)
          this.$nextTick(() => {
            this.addForm.areaId = data.data.areaParentIds
            this.areaParent = this.$refs.myCascader.getCheckedNodes()[0].pathLabels.join('-')
          })
        }
        if (val === 'edit') {
          this.businessTitle = '编辑企业'
          this.addForm.organizeId = data.data.organizeId
          this.addForm.areaId = data.data.areaParentIds
        }
      }
    },
    saveAddBusiness() { // 企业新增
      this.$refs.businessAddForm.validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = this.$fn.deepClone(this.addForm)
          if (postData.areaId) {
            postData.areaId = postData.areaId[postData.areaId.length - 1]
          }
          if (this.businessTitle === '添加企业') {
            const data = await organizeAdd(postData)
            if (data.code === 20000) {
              this.successMess('添加成功')
            } else {
              this.butDis = false
            }
          }
          if (this.businessTitle === '编辑企业') {
            const data = await organizeEdit(postData)
            if (data.code === 20000) {
              this.successMess('修改成功')
            } else {
              this.butDis = false
            }
          }
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return false
        }
      })
    },
    successMess(val) {
      this.$message.success(val)
      this.butDis = false
      this.businessShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    search() {
      this.$refs.table.pageNum = 1
      this.$refs.table.fetchData()
    },
    pageReset() {
      this.$refs.table.fetchData()
    },
    addEnterprise() {
      this.businessTitle = '添加企业'
      this.$fn.resetVal(this.addForm)
      this.businessShow = true
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.search()
    }
  }
}
</script>
<style lang="scss" scoped>
.businessManagement {
}
</style>
