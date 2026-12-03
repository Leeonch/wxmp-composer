<script setup lang="ts">
import { nextTick, ref } from 'vue'

const message = ref('')
const showInput = ref(false)
const inputFocused = ref(false)

async function focusInput() {
  showInput.value = true
  await nextTick()
  inputFocused.value = true
}

function blurInput() {
  inputFocused.value = false
  showInput.value = false
}
</script>

<template>
  <view class="rd-10px bg-white">
    <input
      v-show="showInput"
      v-model="message"
      type="text"
      placeholder="请输入"
      :focus="inputFocused"
      :adjust-position="false"
      @blur="blurInput"
    >
    <view @tap="focusInput">
      {{ '请输入' }}
    </view>
  </view>
</template>
