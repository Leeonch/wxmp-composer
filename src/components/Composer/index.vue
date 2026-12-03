<script setup lang="ts">
import { nextTick, ref } from 'vue'

const emit = defineEmits<{
  resizeStart: [heightRpx: number]
  resizeEnd: []
  focusChange: [focused: boolean]
}>()
const expandedHeightRpx = 72
const message = ref('')
const inputExpanded = ref(false)
const inputFocused = ref(false)

function setInputExpanded(expanded: boolean) {
  if (inputExpanded.value === expanded)
    return

  emit('resizeStart', expanded ? expandedHeightRpx : 0)
  inputExpanded.value = expanded
}

async function focusInput() {
  if (inputFocused.value)
    return

  setInputExpanded(true)
  emit('focusChange', true)
  await nextTick()
  inputFocused.value = true
}

function handleFocus() {
  inputFocused.value = true
  emit('focusChange', true)
}

function handleBlur() {
  inputFocused.value = false
  if (!message.value)
    setInputExpanded(false)
  emit('focusChange', false)
}
</script>

<template>
  <view class="shrink-0 rd-10px bg-transparent">
    <view
      class="overflow-hidden transition-height"
      :style="{ height: inputExpanded ? `${expandedHeightRpx}rpx` : '0' }"
      @transitionend="emit('resizeEnd')"
    >
      <input
        v-model="message"
        type="text"
        class="bg-white"
        :style="{ height: `${expandedHeightRpx}rpx` }"
        placeholder="请输入"
        :focus="inputFocused"
        :adjust-position="false"
        @focus="handleFocus"
        @blur="handleBlur"
      >
    </view>
    <view class="bg-white" @tap="focusInput">
      请输入
    </view>
  </view>
</template>

<style scoped>
.transition-height {
  transition: height 160ms ease;
}
</style>
