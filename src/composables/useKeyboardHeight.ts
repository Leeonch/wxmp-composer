import type { Ref } from 'vue'
import { onMounted, onUnmounted, ref, watch } from 'vue'

export function useKeyboardHeight(
  inputExpanded?: Ref<boolean>,
  { resetOnOpenTimeout = false }: { resetOnOpenTimeout?: boolean } = {},
) {
  const keyboardHeight = ref(0)
  let cachedHeight = 0
  let awaitingKeyboard = false
  let predictionTimer: ReturnType<typeof setTimeout> | undefined

  function cancelPrediction() {
    clearTimeout(predictionTimer)
    predictionTimer = undefined
    awaitingKeyboard = false
  }

  function handleKeyboardHeightChange({ height }: { height: number }) {
    if (height > 0) {
      cachedHeight = height
      cancelPrediction()
    }
    else if (awaitingKeyboard) {
      return
    }

    keyboardHeight.value = height
  }

  if (inputExpanded) {
    watch(inputExpanded, (expanded) => {
      if (!expanded) {
        if (awaitingKeyboard) {
          cancelPrediction()
          keyboardHeight.value = 0
        }
        return
      }

      if (!cachedHeight || keyboardHeight.value > 0)
        return

      keyboardHeight.value = cachedHeight
      awaitingKeyboard = true
      if (resetOnOpenTimeout) {
        predictionTimer = setTimeout(() => {
          cancelPrediction()
          keyboardHeight.value = 0
        }, 700)
      }
    }, { flush: 'sync' })
  }

  onMounted(() => uni.onKeyboardHeightChange(handleKeyboardHeightChange))
  onUnmounted(() => {
    cancelPrediction()
    uni.offKeyboardHeightChange(handleKeyboardHeightChange)
  })

  return keyboardHeight
}
