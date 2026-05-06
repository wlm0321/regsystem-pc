<template>
  <div>
    <el-row>
      <el-col :span="labelSpan ? labelSpan:6" class="add-label pos-r" :offset="(offset)?Number(offset):2">
        {{ label }}
        <span class="dis-in" />
        <span v-show="need" class="color-red need">*</span>
      </el-col>
      <el-col :span="conSpan ? conSpan: 12" class="pos-r">
        <el-form-item :prop="alt" :rules="rules">
          <slot name="con" />
          <div class="after-input">
            <slot name="after" />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="2" :offset="2">
        <span>&nbsp;&nbsp;</span>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  components: {

  },
  props: {
    label: {
      type: String,
      default: ''
    },
    alt: {
      type: String,
      default: ''
    },
    labelSpan: {
      type: Number,
      default: null
    },
    offset: {
      type: [Number, String],
      default: null
    },
    conSpan: {
      type: Number,
      default: null
    },
    need: {
      type: Boolean,
      default: false
    },
    rules: {
      type: Object,
      default: null
    }
  },
  data() {
    return {

    }
  },
  created() {},
  mounted() {},
  methods: {}
}

</script>

<style rel="stylesheet/scss" lang="scss" scoped>
  .need{
    position: absolute;
    right: 10px;
    top: 0;
  }
  .after-input{
    position: absolute;
    left: 102%;
    top: 0;
    width: 80px;
    font-size: 12px;
  }

</style>
