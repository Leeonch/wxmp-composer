import type { Ref } from 'vue'
import { onReady } from '@dcloudio/uni-app'
import { ref, watch } from 'vue'

export function useKeyboardScrollAnchor(
  bottomInset: Ref<number>,
  viewportSelector: string,
  contentSelector: string,
) {
  const listScrollTop = ref(0)
  let currentScrollTop = 0
  let contentHeight = 0
  let viewportHeight = 0
  let keepBottomDuringResize: boolean | undefined
  let measuredInset = bottomInset.value

  function handleListScroll({ detail }: { detail: { scrollTop: number, scrollHeight: number } }) {
    currentScrollTop = detail.scrollTop
    contentHeight = detail.scrollHeight
  }

  function measureList(keepBottom = false) {
    measuredInset = bottomInset.value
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

  function isNearBottom() {
    return viewportHeight > 0 && contentHeight - currentScrollTop - viewportHeight <= 16
  }

  function beginResize() {
    keepBottomDuringResize ??= isNearBottom()
  }

  function endResize() {
    if (keepBottomDuringResize === undefined)
      return

    measureList(keepBottomDuringResize)
    keepBottomDuringResize = undefined
  }

  onReady(() => measureList())
  watch(bottomInset, (inset) => {
    if (keepBottomDuringResize === undefined && inset !== measuredInset)
      measureList(isNearBottom())
  }, { flush: 'post' })

  return { listScrollTop, handleListScroll, beginResize, endResize }
}
