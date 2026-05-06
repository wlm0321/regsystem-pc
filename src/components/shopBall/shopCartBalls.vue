<template>
  <div class="ball-container">
    <transition-group tag="div" @before-enter="beforeEnter" @enter="enter" @after-enter="afterEnter">
      <div v-for="(item, index) in balls" v-show="item.show" :key="index+'balls'" class="ball" transition="drop">
        <div class="inner inner-hook">
          <p class="hint">提示</p>
          <el-image
            style="width: 40px; height: 40px"
            :src="qrCodeImg"
            fit="cover"
          />
        </div>
      </div>
    </transition-group>
  </div>
</template>
<script>
export default {
  data() {
    return {
      balls: [
        { show: false }
        // { show: false }
      ],
      qrCodeImg: require('@/img/navbar/qrcode.jpg'),
      dropBalls: []
    }
  },
  methods: {
    drop(target) {
      for (var i = 0; i < this.balls.length; i++) {
        const ball = this.balls[i]
        if (!ball.show) {
          ball.show = true
          ball.el = target
          this.dropBalls.push(ball)
          return
        }
      }
    },
    beforeEnter(el) {
      let count = this.balls.length
      while (count--) {
        const ball = this.balls[count]
        if (ball.show) {
          const rect = ball.el.getBoundingClientRect() // 获取小球的相对于视口的位移(小球高度)
          const x = -(window.innerWidth - rect.left - rect.width - 166)
          const y = rect.top - 20// 负数是从左上角往下的的方向, 正数是往上
          el.style.display = '' // 清空display
          el.style.webkitTransform = `translate3d(0, ${y}px, 0)`
          el.style.transform = `translate3d(0, ${y}px, 0)`
          // 处理内层动画
          const inner = el.getElementsByClassName('inner-hook')[0] // 使用inner-hook类来单纯被js操作
          inner.style.webkitTransform = `translate3d(${x}px, 0, 0)`
          inner.style.transform = `translate3d(${x}px, 0, 0)`
        }
      }
    },
    enter(el, done) {
      /* eslint-disable no-unused-vars */
      const rf = el.offsetHeight // 触发重绘html
      this.$nextTick(() => {
        // 让动画效果异步执行,提高性能
        el.style.webkitTransform = 'translate3d(0, 0, 0)'
        el.style.transform = 'translate3d(0, 0, 0)'
        // 处理内层动画
        const inner = el.getElementsByClassName('inner-hook')[0] // 使用inner-hook类来单纯被js操作
        inner.style.webkitTransform = 'translate3d(0, 0, 0)'
        inner.style.transform = 'translate3d(0, 0, 0)'
        el.addEventListener('transitionend', done) // Vue为了知道过渡的完成，必须设置相应的事件监听器。
      })
    },
    afterEnter(el) {
      const ball = this.dropBalls.shift() // 完成一次动画就删除一个dropBalls的小球
      if (ball) {
        ball.show = false
        el.style.display = 'none' // 隐藏小球
      }
    }
  }
}
</script>
<style lang="scss">
/* shop-cart-balls.vue */
.ball-container {
  width: 100%;
  height: 100%;
  .ball {
  width: 120px;
  height: 120px;
  text-align: center;
    &.v-enter-active {
      /* 可以在上面的工具里跳出自己想要的曲线，调整参数 */
      transition: all 0.6s cubic-bezier((0.49,-0.29,0.75,0.41));
    }
    .inner {
      width: 100%;
      background: #fff;
      transition: all 0.6s linear;
      .hint{
         color: #fff;
         font-size: 12px;
         line-height: 18px;
         height: 18px;
        background: #5fa2dd;
      }
    }
  }
}
</style>

