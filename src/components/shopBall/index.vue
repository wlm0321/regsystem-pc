<template>
  <!-- shop-cart.vue -->
  <div class="shop-cart">
    <!-- <div class="cart">车</div> -->
    <shop-cart-balls ref="ball" />
  </div>
</template>
<script>
// shop-cart.vue
import ShopCartBalls from './shopCartBalls.vue'
export default {
  components: {
    ShopCartBalls
  },
  methods: {
    drop(target) {
      this.$refs.ball.drop(target)
    }
  }
}
</script>
