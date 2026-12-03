import { onMounted, onUnmounted, ref } from 'vue'

export function useKeyboardHeight() {
  const keyboardHeight = ref(0)

  function handleKeyboardHeightChange({ height }: { height: number }) {
    keyboardHeight.value = height
  }

  onMounted(() => uni.onKeyboardHeightChange(handleKeyboardHeightChange))
  onUnmounted(() => uni.offKeyboardHeightChange(handleKeyboardHeightChange))

  return keyboardHeight
}
