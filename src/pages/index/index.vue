<script setup lang="ts">
import { ref } from 'vue'
import Composer from '@/components/Composer/index.vue'
import PageView from '@/components/PageView/PageView.vue'
import { useKeyboardHeight, useKeyboardScrollAnchor } from '@/composables'

const inputExpanded = ref(false)
const keyboardHeight = useKeyboardHeight(inputExpanded)
const list = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const { listScrollTop, handleListScroll, beginResize, endResize } = useKeyboardScrollAnchor(
  keyboardHeight,
  '#message-list',
  '#message-list-content',
)

function handleComposerResizeStart(expanded: boolean) {
  beginResize()
  inputExpanded.value = expanded
}
</script>

<template>
  <PageView nav-title="uView Pro Starter" :show-nav-back="false">
    <view class="h-full flex flex-col bg-yellow px-10px overflow-hidden">
      <!-- list -->
      <div class="h-0 min-h-0 flex-1 overflow-hidden">
        <scroll-view
          id="message-list"
          scroll-y
          scroll-with-animation
          class="h-full bg-yellow"
          :scroll-top="listScrollTop"
          @scroll="handleListScroll"
        >
          <view id="message-list-content" class="flow-root">
            <view v-for="i in list" :key="i" class="bg-green h-100px mb-10px">
              {{ i }}
            </view>
          </view>
        </scroll-view>
      </div>
      <Composer @resize-start="handleComposerResizeStart" @resize-end="endResize" />
      <!-- bottom -->
      <view
        class="shrink-0"
        :style="{ height: keyboardHeight > 0 ? `${keyboardHeight}px` : 'env(safe-area-inset-bottom)' }"
      />
    </view>
  </PageView>
</template>
