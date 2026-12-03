import type { Ref } from 'vue'
import { onReady } from '@dcloudio/uni-app'
import { ref, watch } from 'vue'

export function useKeyboardScrollAnchor(
  keyboardHeight: Ref<number>,
  viewportSelector: string,
  contentSelector: string,
) {
  const listScrollTop = ref(0)
  let currentScrollTop = 0
  let contentHeight = 0
  let viewportHeight = 0

  function handleListScroll({ detail }: { detail: { scrollTop: number, scrollHeight: number } }) {
    currentScrollTop = detail.scrollTop
    contentHeight = detail.scrollHeight
  }

  function measureList(keepBottom = false) {
    const query = uni.createSelectorQuery()
    query.select(viewportSelector).boundingClientRect()
    query.select(contentSelector).boundingClientRect()
    query.exec(([viewport, content]) => {
      if (!viewport || !content)
        return

      viewportHeight = viewport.height
      contentHeight = content.height
      if (keepBottom) {
        currentScrollTop = Math.max(0, contentHeight - viewportHeight)
        listScrollTop.value = currentScrollTop
      }
    })
  }

  onReady(() => measureList())
  watch(keyboardHeight, () => {
    const wasNearBottom = viewportHeight > 0 && contentHeight - currentScrollTop - viewportHeight <= 16
    measureList(wasNearBottom)
  }, { flush: 'post' })

  return { listScrollTop, handleListScroll }
}
