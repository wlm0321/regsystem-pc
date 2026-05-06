// import { DirectiveOptions } from 'vue'

export const trim = {
  update(el, binding, vNode) {
    // @ts-ignore
    vNode.componentInstance.handleBlur = () => {
      // @ts-ignore
      vNode.componentInstance.$emit('input', vNode.data.model.value.replace(/^\s+|\s+$/gm, ''))
    }
  }
}
export const Alphabet = { // 只能输入字母和数字
  inserted: function(el) {
    const input = el.querySelector('.el-input__inner')
    input.onkeyup = function(e) {
      input.value = input.value.replace(/[^A-Za-z0-9]/g, '')
    }
    input.onblur = function(e) {
      input.value = input.value.replace(/[^A-Za-z0-9]/g, '')
    }
  }
}
const evil = function(fn) {
  const Fn = Function
  return new Fn('return ' + fn)()
}
export const limitPositive = {
  update(el, { value = 0 }, vnode) { // 当被绑定的元素插入到 DOM 中时
    let iscancel = false
    const num = value
    const inputEvent = e => {
      if (iscancel) {
        return false
      }
      const res = '/^\\\d*(\\\.?\\\d{0,' + num + '})/g'
      if (num) {
        e.target.value = (e.target.value.match(evil('(' + res + ')'))[0]) || null
      } else {
        e.target.value = (e.target.value.match(/^\d*/g)[0]) || null
      }

      const v = e.target.value// 为绑定的值
      vnode.data.model.callback(v)// 改变虚拟节点上v-model的值
    }
    el.oninput = inputEvent
    // 解决输入中文的问题
    el.addEventListener('compositionstart', e => {
      iscancel = true
    })
    el.addEventListener('compositionend', e => {
      iscancel = false
      inputEvent(e)
    })
  }
}
