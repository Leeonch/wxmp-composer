<script setup lang="ts">
import { nextTick, onUnmounted, ref } from 'vue'

const emit = defineEmits<{ resizeStart: [expanded: boolean], resizeEnd: [] }>()
const transitionDuration = 160
const message = ref('')
const inputExpanded = ref(false)
const inputFocused = ref(false)
let resizeTimer: ReturnType<typeof setTimeout> | undefined

function setInputExpanded(expanded: boolean) {
  clearTimeout(resizeTimer)
  emit('resizeStart', expanded)
  inputExpanded.value = expanded
  resizeTimer = setTimeout(() => emit('resizeEnd'), transitionDuration)
}

async function focusInput() {
  if (inputExpanded.value)
    return

  setInputExpanded(true)
  await nextTick()
  inputFocused.value = true
}

function handleBlur() {
  inputFocused.value = false
  setInputExpanded(false)
}

onUnmounted(() => clearTimeout(resizeTimer))
</script>

<template>
  <view class="shrink-0 rd-10px bg-transparent">
    <view
      class="overflow-hidden"
      :style="{ height: inputExpanded ? '72rpx' : '0', transition: `height ${transitionDuration}ms ease` }"
    >
      <input
        v-model="message"
        type="text"
        class="h-72rpx bg-white"
        placeholder="请输入"
        :focus="inputFocused"
        :adjust-position="false"
        @blur="handleBlur"
      >
    </view>
    <view class="bg-white" @tap="focusInput">
      请输入
    </view>
  </view>
</template>
