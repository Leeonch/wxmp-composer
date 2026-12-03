<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'

const emit = defineEmits<{
  resizeStart: [heightRpx: number]
  resizeEnd: []
  focusChange: [focused: boolean]
}>()
const maxLines = 6
const lineHeightRpx = 40
const verticalPaddingRpx = 16
const message = ref('')
const visibleLines = ref(1)
const inputExpanded = ref(false)
const inputFocused = ref(false)
const textareaHeightRpx = computed(() => visibleLines.value * lineHeightRpx + 2 * verticalPaddingRpx)
const expandedHeightRpx = computed(() => inputExpanded.value ? textareaHeightRpx.value : 0)

watch(expandedHeightRpx, height => emit('resizeStart', height), { flush: 'sync' })

function handleLineChange({ detail }: { detail: { lineCount: number } }) {
  visibleLines.value = Math.min(maxLines, Math.max(1, detail.lineCount))
}

async function focusInput() {
  if (inputFocused.value)
    return

  inputExpanded.value = true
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
  if (!message.value) {
    inputExpanded.value = false
    visibleLines.value = 1
  }
  emit('focusChange', false)
}
</script>

<template>
  <view class="shrink-0 rd-10px bg-transparent">
    <view
      class="overflow-hidden transition-height"
      :style="{ height: `${expandedHeightRpx}rpx` }"
      @transitionend="emit('resizeEnd')"
    >
      <textarea
        v-model="message"
        class="composer-textarea bg-white"
        :style="{
          height: `${textareaHeightRpx}rpx`,
          lineHeight: `${lineHeightRpx}rpx`,
          padding: `${verticalPaddingRpx}rpx 0`,
        }"
        placeholder="请输入"
        confirm-type="return"
        :show-confirm-bar="false"
        :maxlength="-1"
        :disable-default-padding="true"
        :focus="inputFocused"
        :adjust-position="false"
        @linechange="handleLineChange"
        @focus="handleFocus"
        @blur="handleBlur"
      />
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

.composer-textarea {
  box-sizing: border-box;
  width: 100%;
  overflow-y: auto;
}
</style>
