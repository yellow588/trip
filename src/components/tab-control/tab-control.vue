<template>
  <div class="tab-control">
    <template v-for="(item, index) in titles" :key="item">
      <div class="tab-control-item" @click="itemClick(index)" :class="{ active: index === currentIndex }">
        <span>{{ item }}</span>
      </div>
    </template>
  </div>
</template>

<script>
export default {
  props: {
    titles: {
      type: Array,
      default: () => []
    }
  },
  data(){
    return {
      currentIndex: 0
    }
  },
  emits: ["tabItemClick"],
  methods: {
    itemClick(index){
      this.currentIndex = index
      this.$emit("tabItemClick", index)
    },
    setCurrentIndex(index){
      this.currentIndex = index
    }
  }
}
</script>

<style lang="less" scoped>
  .tab-control{
    display: flex;
    height: 44px;
    line-height: 44px;
    text-align: center;
  }

  .tab-control-item {
    flex: 1;
  }

  .tab-control-item:hover {
    cursor: pointer;
  }

  .tab-control-item.active {
    color: var(--primary-color);
    font-weight: 700;
  }

  .tab-control-item.active span{
    border-bottom: 3px solid var(--primary-color);
    padding: 8px;
  }
</style>