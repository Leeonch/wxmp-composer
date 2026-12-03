<script setup lang="ts">
import Composer from '@/components/Composer/index.vue'
import PageView from '@/components/PageView/PageView.vue'
import { useKeyboardHeight } from '@/composables'

const keyboardHeight = useKeyboardHeight()
const list = [1, 2, 3, 4, 5, 6, 7, 8, 9]
</script>

<template>
  <PageView nav-title="uView Pro Starter" :show-nav-back="false">
    <view class="h-full flex flex-col bg-yellow px-10px overflow-auto">
      <!-- list -->
      <div class="min-h-0 flex-1 overflow-hidden">
        <scroll-view scroll-y class="h-full bg-yellow">
          <div v-for="i in list" :key="i" class="bg-green h-100px mb-10px">
            {{ i }}
          </div>
        </scroll-view>
      </div>
      <Composer />
      <!-- bottom -->
      <view
        class="shrink-0"
        :style="{ height: keyboardHeight > 0 ? `${keyboardHeight}px` : 'env(safe-area-inset-bottom)' }"
      />
    </view>
  </PageView>
</template>
