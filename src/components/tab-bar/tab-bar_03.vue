<template>
  <div class="tab-bar">
    <van-tabbar v-model="currentIndex" active-color="#ff9854">
      <template v-for="(item, index) in tabbarData">
        <van-tabbar-item :to="item.path" icon="home-o">
          <span>{{ item.text }}</span>
        </van-tabbar-item>
      </template>
    </van-tabbar>
  </div>
</template>
<script setup>
import tabbarData from "@/assets/data/tabbar.js"
import getAssetUrl from "@/utils/get_assets_img.js";
import { ref } from "vue";

const currentIndex = ref(0)

</script>

<style lang="less" scoped>
.tab-bar{
  // 局部定义一个变量：只针对tab-bar子元素生效
  //--van-tabbar-item-icon-size: 30px !important;

  //找到类，对类中的CSS属性重写
  //:deep(.class)找到子组件的类，让子组件的类也可以生效
  :deep(.van-tabbar-item__icon){
    font-size: 50px;
  }

  //1.用插槽插入自己的元素，那么在自己的作用域中直接修改这个元素
  img{
    height: 30px;
  }
}
</style>