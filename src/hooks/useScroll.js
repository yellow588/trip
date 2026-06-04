import {onMounted, onUnmounted, ref} from "vue";
import { throttle } from "underscore";

// export default function useScroll(reachBottomCB){
//     const scorllListenerHandler = () => {
//       const clientHeight = document.documentElement.clientHeight
//       const scrollTop = document.documentElement.scrollTop
//       const scrollHeight = document.documentElement.scrollHeight
//       if (clientHeight + scrollTop >= scrollHeight){
//         if (reachBottomCB) reachBottomCB()
//       }
//     }
//
//     onMounted(() => {
//       window.addEventListener("scroll", scorllListenerHandler)
//     })
//
//     onUnmounted(() => {
//       window.removeEventListener("scroll", scorllListenerHandler)
//     })
// }

export default function useScroll(reachBottomCB){
    const isReachBottom = ref(false)
    const clientHeight = ref(0)
    const scrollTop = ref(0)
    const scrollHeight = ref(0)

    // 防抖，节流
    const scorllListenerHandler = throttle(() => {
      clientHeight.value = document.documentElement.clientHeight
      scrollTop.value = document.documentElement.scrollTop
      scrollHeight.value = document.documentElement.scrollHeight
      if (clientHeight.value + scrollTop.value >= scrollHeight.value){
        isReachBottom.value = true
      }
    }, 100)

    onMounted(() => {
      window.addEventListener("scroll", scorllListenerHandler)
    })

    onUnmounted(() => {
      window.removeEventListener("scroll", scorllListenerHandler)
    })

    return { isReachBottom, clientHeight, scrollTop, scrollHeight }
}