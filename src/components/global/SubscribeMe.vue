<template>
  <div class="bg-secondary py-20 flex flex-col sm:flex-row px-4 justify-center gap-4">
    <div class="flex flex-col relative">
      <input
        type="text"
        class="p-4 rounded-[5px] min-w-[250px]"
        placeholder="example@gmail.com"
        v-model="userEmail"
        :class="{ 'border border-red-500': errorMessage }"
      />
      <span v-if="errorMessage" class="text-red-900 text-sm absolute -bottom-7 left-0">
        {{ errorMessage }}
      </span>
    </div>

    <button
      class="bg-primary text-white p-4 rounded-[5px] transition-all duration-200 hover:bg-opacity-80 hover:shadow-lg"
      @click="onSubmit"
    >
      訂閱活動電子報
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useField, useForm } from 'vee-validate'
import * as yup from 'yup'

let shakeError = ref('')

// 1. 建立驗證 schema
const schema = yup.object({
  email: yup.string().required('請輸入您的電子信箱!').email('請輸入正確格式的電子信箱'),
})

// 2. 初始化 form 並拿到 handleSubmit
const { handleSubmit } = useForm({
  validationSchema: schema,
})

// 3. 綁定欄位 (要有正確的 name 對應 schema)
const { value: userEmail, errorMessage } = useField('email')

// 4. 成功送出邏輯
const submitHandler = (values) => {
  window.alert(`感謝您訂閱電子報: ${values.email}`)
}

const submitErrorHandler = () => {
  // 錯誤時顯示提示
  window.alert('輸入信箱格式有誤，請確認輸入內容')

  // 顯示自訂錯誤提示或觸發動畫等
  shakeError.value = true
  setTimeout(() => {
    shakeError.value = false
  }, 400)
}

// 5. 點擊按鈕時用 handleSubmit 包裝
const onSubmit = handleSubmit(submitHandler, submitErrorHandler)
</script>
