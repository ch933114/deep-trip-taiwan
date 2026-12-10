<template>
  <AppHeader :hiddenNav="true" :joined="joined" class="absolute right-0 z-20"></AppHeader>
  <div
    v-if="!joined"
    class="relative bg-[url('/images/banner.png')] bg-cover bg-center h-[70vh] w-full"
  >
    <div class="absolute left-0 top-0 h-[70vh] w-full bg-[black] bg-opacity-70 z-5"></div>
    <div class="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] z-10 text-center">
      <h1 class="text-white text-3xl md:text-[60px] mb-6">旅行樹洞</h1>
      <h2 class="text-white text-lg md:text-3xl">輕鬆找人，聊聊旅行吧!</h2>
    </div>
  </div>
  <div v-if="!joined" class="max-w-[1296px] mx-auto px-4 py-16">
    <ul class="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4 mb-10">
      <li class="max-w-full rounded-[10px] h-auto overflow-hidden border boreder-primary">
        <div>
          <img src="/images/trip_japan.jpg" alt="" class="" />
          <div class="p-4 flex flex-col gap-2">
            <h3 class="text-center text-2xl font-bold">關鍵字主題房</h3>
            <div class="flex flex-col gap-4">
              <span class="font-bold">房間說明 : </span>輸入關鍵字後，進入同好們的談天歡愉時光。
              <div class="flex justify-between gap-2">
                <input
                  v-model="userCustom"
                  placeholder="輸入暱稱"
                  class="w-1/2 p-2 border border-primary rounded-[5px]"
                />
                <input
                  v-model="room"
                  placeholder="輸入關鍵字"
                  class="w-1/2 p-2 border border-primary rounded-[5px]"
                />
              </div>
              <button
                @click="joinRoom('custom')"
                class="bg-primary text-white p-4 rounded-[5px] hover:bg-opacity-80 hover:shadow-lg"
              >
                加入聊天室
              </button>
            </div>
          </div>
        </div>
      </li>
      <li class="max-w-full rounded-[10px] h-auto overflow-hidden border boreder-primary">
        <div>
          <img src="/images/trip_japan.jpg" alt="" class="" />
          <div class="p-4 flex flex-col gap-2">
            <h3 class="text-center text-2xl font-bold">隨機主題房</h3>
            <div class="flex flex-col gap-4">
              <span class="font-bold">房間說明 : </span
              >沒有明確的旅行主題，想聊什麼就聊什麼，享受自由帶來的幸福。
              <div class="flex justify-between gap-2">
                <input
                  v-model="userRandom"
                  placeholder="輸入暱稱"
                  class="w-1/2 p-2 border border-primary rounded-[5px]"
                />
              </div>
              <button
                @click="joinRoom('random')"
                class="bg-primary text-white p-4 rounded-[5px] hover:bg-opacity-80 hover:shadow-lg"
              >
                加入聊天室
              </button>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </div>
  <div v-else class="flex flex-col gap-4 p-4 h-[100vh] max-w-[800px] mx-auto">
    <h2 class="text-xl sm:text-3xl font-bold text-center">房間主題 - {{ room }}</h2>
    <div
      ref="chatBox"
      class="flex flex-col sm:gap-2 p-5 h-full bg-primary text-white rounded-[5px] overflow-y-auto"
    >
      <div
        v-for="(msg, index) in messages"
        :key="index"
        :class="[
          'p-2 rounded bg-primary text-white max-w-[80%]',
          msg.user === user ? 'self-end bg-accent1 text-black' : 'self-start',
        ]"
        style="word-break: break-word"
      >
        <strong class="block font-bold mb-1 text-accent1">{{ msg.user }}:</strong>

        <p v-if="msg.text" class="mb-2">{{ msg.text }}</p>

        <img
          v-if="msg.image"
          :src="'data:image/png;base64,' + msg.image"
          alt="image"
          class="max-w-full max-h-64 rounded"
        />
      </div>
    </div>
    <div class="flex flex-col gap-2 w-full justify-center">
      <div class="flex flex-col sm:flex-row gap-2 items-center">
        <button @click="triggerFileSelect" class="bg-secondary text-white px-4 py-2 rounded">
          上傳圖片
        </button>
        <p>{{ fileName }}</p>
      </div>
      <textarea
        v-model="input"
        placeholder="輸入訊息..."
        @keyup.enter="sendMessage"
        class="py-2 px-4 w-full border border-primary rounded-[5px]"
      ></textarea>
      <!-- 檔案上傳欄 -->
      <input type="file" ref="fileInput" @change="onFileChange" accept="image/*" class="hidden" />
      <div class="flex justify-end gap-2">
        <button
          @click="leaveRoom"
          class="font-bold px-4 py-2 rounded-[5px] border border-primary hover:bg-primary-light sm:w-[10%]"
        >
          返回
        </button>
        <button
          @click="sendMessage"
          class="bg-primary text-white px-4 py-2 rounded-[5px] sm:w-[10%]"
        >
          送出
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import AppHeader from '@/components/layouts/AppHeader.vue'

const fileInput = ref(null)
const ws = new WebSocket('wss://chatroom-backend-i477.onrender.com')
const user = ref('')
const userCustom = ref('')
const userRandom = ref('')
const room = ref('')
const input = ref('')
const messages = ref([])
const joined = ref(false)
const chatBox = ref(null)
const fileName = ref('')

let selectedImageBase64 = ref(null)

ws.onmessage = (event) => {
  const data = JSON.parse(event.data)
  messages.value.push(data)
}

const joinRoom = (type) => {
  if (type === 'custom') {
    if (!userCustom.value) return alert('請輸入暱稱')
    if (!room.value) return alert('請輸入關鍵字')
    user.value = userCustom.value
  } else if (type === 'random') {
    if (!userRandom.value) return alert('請輸入暱稱')
    room.value = 'Random'
    user.value = userRandom.value
  }
  ws.send(JSON.stringify({ type: 'join', room: room.value }))
  joined.value = true
}

// 圖片上傳改變時
const onFileChange = (e) => {
  const file = e.target.files[0]
  if (!file) return

  fileName.value = file.name

  const reader = new FileReader()
  reader.onload = () => {
    selectedImageBase64.value = reader.result.split(',')[1] // 只要 base64 字串，不含前綴
  }
  reader.readAsDataURL(file)
}

const sendMessage = () => {
  if (!(input.value || selectedImageBase64.value)) return alert('請輸入內容') // 沒內容就不送

  ws.send(
    JSON.stringify({
      type: 'message',
      user: user.value,
      text: input.value || '',
      image: selectedImageBase64.value || null,
    }),
  )
  input.value = ''
  fileName.value = ''
  selectedImageBase64.value = null
}

const triggerFileSelect = () => {
  if (fileInput.value) {
    fileInput.value.click() // 觸發 input file 點擊開啟檔案選擇器
  }
}

const leaveRoom = () => {
  joined.value = false
  messages.value = []
  room.value = ''
  input.value = ''
  selectedImageBase64.value = null
  fileName.value = ''
}

// 傳訊息後自動滾動至最新
watch(
  () => messages.value.length,
  async () => {
    await nextTick()
    if (chatBox.value) {
      chatBox.value.scrollTop = chatBox.value.scrollHeight
    }
  },
  { flush: 'post' },
)
</script>
