<template>
  <div class="home" ref="homeRef">
    <home-nav-bar></home-nav-bar>
    <div class="banner"><img src="@/assets/img/home/banner.webp" alt=""></div>
    <home-search-box></home-search-box>
    <home-categories></home-categories>
    <div v-if="isShowSearchBar" class="search-bar">
      <search-bar></search-bar>
    </div>
    <home-content></home-content>
  </div>
</template>
<script>
export default { name: "home" }
</script>
<script setup>
import {watch, ref, computed, onActivated} from "vue";
import HomeNavBar from "@/views/home/cpns/home-nav-bar.vue";
import HomeSearchBox from "@/views/home/cpns/home-search-box.vue";
import useHomeStore from "@/stores/modules/home.js";
import HomeCategories from "@/views/home/cpns/home-categories.vue";
import HomeContent from "@/views/home/cpns/home-content.vue";
import SearchBar from "@/components/search-bar/search-bar.vue";
import useScroll from "@/hooks/useScroll.js";
// import {onMounted, onUnmounted} from "vue";

// 发送网络请求
const homeStore = useHomeStore()
homeStore.fetchHotSuggestData()
homeStore.fetchCategoriesData()
homeStore.fetchHouseListData()

//监听window窗口的滚动
// 1.当我们离开页面时，我们移除监听
// 2.如果别的页面也进行类似的监听，会编写重复代码
// const scorllListenerHandler = () => {
//   const clientHeight = document.documentElement.clientHeight
//   const scrollTop = document.documentElement.scrollTop
//   const scrollHeight = document.documentElement.scrollHeight
//   if (clientHeight + scrollTop >= scrollHeight){
//     homeStore.fetchHouseListData()
//   }
// }
//
// onMounted(() => {
//   window.addEventListener("scroll", scorllListenerHandler)
// })
//
// onUnmounted(() => {
//   window.removeEventListener("scroll", scorllListenerHandler)
// })
// useScroll(() => {
//   homeStore.fetchHouseListData()
// })

const homeRef = ref()
const { isReachBottom, scrollTop } = useScroll(homeRef)
watch(isReachBottom, (newValue) => {
  if (newValue){
    homeStore.fetchHouseListData().then(() => {
      isReachBottom.value = false
    })
  }
})

// //搜索框显示控制
// const isShowSearchBar = ref(false)
// watch(scrollTop, (newTop) => {
//   isShowSearchBar.value = newTop > 100
// })
// 定义的可响应式数据，依赖另外一个可响应式的数据，那么可以使用计算属性computed
const isShowSearchBar = computed(() => {
  return scrollTop.value >= 350
})

// 跳转回home时保留原来的位置
onActivated(() => {
  homeRef.value?.scrollTo({
    top: scrollTop.value
  })
})

</script>

<style lang="less" scoped>
.banner{
  img{
    width: 100%;
  }
}

.home{
  padding-bottom: 60px;
  height: 100vh;
  overflow-y: auto;
  box-sizing: border-box;

  button{
    width: 50px;
    height: 100px;
  }
}

.search-bar{
  position: fixed;
  z-index: 9;
  top: 0;
  left: 0;
  right: 0;
  height: 0;
  padding: 16px 16px 10px;
  background-color: #fff;
}
</style>