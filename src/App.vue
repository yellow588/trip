<template>
  <div class="app">
<!--    <keep-alive include="home">-->
<!--      <router-view></router-view>-->
<!--    </keep-alive>-->
    <router-view v-slot="props">
      <keep-alive includes="home">
        <component :is="props.Component"></component>
      </keep-alive>
    </router-view>
<!--    <tab-bar v-if="!route.meta.hideTabBar"></tab-bar>-->
    <tab-bar v-show="!route.meta.hideTabBar"></tab-bar>
    <loading></loading>
  </div>
</template>

<script setup>
import TabBar from "@/components/tab-bar/tab-bar.vue";
import Loading from "@/components/loading/loading.vue"
import {useRoute} from "vue-router";

const route = useRoute()

</script>


<style scoped>
</style>
