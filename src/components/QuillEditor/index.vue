<template>

  <div>
    <quill-editor
      ref="myQuillEditor"
      v-model="content"
      :options="editorOption"
      @change="editorChange"
    />
    <upload-span
      :id="'upload-img'"
      :filters="[{
        title: 'img',
        extensions: 'bmp,jpg,png,jpeg,tif,gif,pcx,tga,exif,fpx,svg,psd,cdr,pcd,dxf,ufo,eps,ai,raw,WMF,webp'
      }]"
      @success="imgSuccess"
    />
    <upload-span
      :id="'upload-file'"
      :filters="[]"
      @success="fileSuccess"
    />
  </div>
</template>

<script>
// require styles
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import 'quill/dist/quill.bubble.css'
import * as Quill from 'quill'
// 引入编辑器

import {
  quillEditor
} from 'vue-quill-editor'
import UploadSpan from '@/components/UploadSpan'
export default {
  components: {
    quillEditor,
    UploadSpan
  },
  props: {
    height: {
      type: Number,
      default: 170
    }
  },
  data() {
    var Link = Quill.import('formats/link')
    class FileBlot extends Link { // 继承Link Blot
      static create(value) {
        let node
        if (value && !value.href) { // 适应原本的Link Blot
          node = super.create(value)
        } else { // 自定义Link Blot
          node = super.create(value.href)
          // node.setAttribute('download', value.innerText);  // 左键点击即下载
          node.innerText = value.innerText
          node.download = value.innerText
        }
        return node
      }
    }
    FileBlot.blotName = 'link'
    FileBlot.tagName = 'A'
    Quill.register(FileBlot)
    // const fontSizeStyle = Quill.import('attributors/style/size')
    // console.info(fontSizeStyle)
    // fontSizeStyle.whitelist = ['10px', '12px', '14px', '16px', '20px', '24px', '36px', false]
    // Quill.register({
    //   'attributors/class/size': fontSizeStyle
    // }, true)
    // Quill.register({
    //   'formats/size': fontSizeStyle
    // }, true)

    // const LineHeightClass = new Parchment.Attributor.Style('lineHeight', 'line-height', {
    //   scope: Parchment.Scope.INLINE,
    //   whitelist: ['20px', '30px']
    // })
    // Quill.register({
    //   'formats/lineHeight': LineHeightClass
    // }, true)
    // 自定义插入a链接
    const toolbarOptions = [
      // ['bold', 'italic', 'underline', 'strike'], // 加粗，斜体，下划线，删除线
      ['bold', 'italic'], // 加粗，斜体，下划线，删除线
      // ['blockquote', 'code-block'], // 引用，代码块
      ['blockquote'], // 引用，代码块
      // [{ 'header': 1 }, { 'header': 2 }], // 标题，键值对的形式；1、2表示字体大小
      [{
        'list': 'ordered'
      }, {
        'list': 'bullet'
      }], // 列表
      // [{ 'script': 'sub' }, { 'script': 'super' }], // 上下标
      [{
        'indent': '-1'
      }, {
        'indent': '+1'
      }], // 缩进
      // [{ 'direction': 'rtl' }], // 文本方向
      // 欢迎加入前端全栈开发交流圈一起吹水聊天学习交流：619586920
      // [{ 'size': fontSizeStyle.whitelist }], // 字体大小
      [{
        'size': ['small', false, 'large', 'huge']
      }], // 字体大小
      [{
        'header': [1, 2, 3, 4, 5, 6, false]
      }], // 几级标题

      [{
        'color': []
      }, {
        'background': []
      }], // 字体颜色，字体背景颜色
      // [{ 'font': [] }], // 字体
      [{
        'align': []
      }], // 对齐方式
      ['clean'], // 清除字体样式
      ['link'], // 链接
      ['image', 'video', 'upload'] // 上传图片、上传视频
    ]
    return {
      content: '',
      editorOption: {
        placeholder: '请输入内容',
        modules: {
          toolbar: {
            container: toolbarOptions, // 工具栏
            handlers: {
              'image': function(value) {
                if (value) {
                  document.getElementById('upload-img').click()
                } else {
                  this.quill.format('image', false)
                }
              },
              'upload': (value) => {
                if (value) {
                  document.getElementById('upload-file').click()
                }
              }
              // 'lineHeight': function(val) {
              //   console.info(val)
              //   // const sourceEditorButton = document.querySelector('.ql-lineHeight')
              //   // sourceEditorButton.style.cssText = 'width:80px;'
              //   // sourceEditorButton.innerText = '源码编辑'
              // }
            }
          }
          // toolbar: '#toolbar'
        }
      }
    }
  },
  mounted() {
    this.$refs.myQuillEditor.quill.container.style.height = `${this.height}px`
  },
  methods: {
    customButtonClick() {},
    editorChange(val) {
      this.$emit('update:value', val.html)
    },
    imgSuccess(res) {
      // 图片的远程路径
      const value = res
      // 将图片添加到富文本内容区域
      this.addRange = this.$refs.myQuillEditor.quill.getSelection()
      // 调用编辑器的 insertEmbed 方法，插入URL
      this.$refs.myQuillEditor.quill.insertEmbed(this.addRange !== null ? this.addRange.index : 0, 'image', value,
        Quill.sources.USER)
    },
    fileSuccess(res, file) {
      const fileNameLength = file.name.length
      // 插入链接
      const quill = this.$refs.myQuillEditor.quill
      const length = quill.getSelection().index
      quill.insertEmbed(length, 'link', {
        href: res,
        innerText: file.name
      }, 'api')
      quill.setSelection(length + fileNameLength)
    }
  }
}
</script>

