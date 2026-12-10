<template>
  <div class="p-6 max-w-[1296px] mx-auto">
    <h1 class="text-4xl font-bold mb-4 mt-20">{{ title }}</h1>

    <label class="block mb-2 font-bold" for="trip-title">標題</label>
    <input id="trip-title" v-model="draft.title" type="text" class="border p-2 w-full mb-4" />

    <label class="block mb-2 font-bold" for="trip-published-at">發布時間</label>
    <input
      id="trip-published-at"
      v-model="draft.publishedAt"
      type="datetime-local"
      class="border p-2 w-full mb-4"
    />

    <label class="block mb-2 font-bold" for="trip-author">發布者</label>
    <input id="trip-author" v-model="draft.author" type="text" class="border p-2 w-full mb-4" />

    <div class="flex flex-wrap gap-2 mb-4">
      <span
        v-for="(tag, index) in draft.tags"
        :key="tag"
        class="bg-primary-light text-sm px-2 py-1 rounded-full flex items-center gap-1"
      >
        {{ tag }}
        <button
          type="button"
          :aria-label="`移除 ${tag}`"
          class="text-red-500"
          @click="removeTag(index)"
        >
          ×
        </button>
      </span>
      <input
        v-model="editTag"
        aria-label="新增標籤"
        placeholder="新增標籤..."
        class="border px-2 py-1 rounded"
      />
      <button type="button" class="bg-primary text-white px-4 py-2 rounded" @click="addTag">
        新增標籤
      </button>
    </div>

    <label class="block mb-2 font-bold" for="trip-summary">旅程簡介</label>
    <textarea
      id="trip-summary"
      v-model="draft.summary"
      class="border p-2 w-full mb-4"
      rows="6"
    ></textarea>

    <div class="flex flex-col sm:flex-row gap-4 mb-6">
      <button
        v-for="item in draft.itinerary"
        :key="item.day"
        type="button"
        :class="[
          'cursor-pointer p-4 rounded',
          selectedDay === item.day ? 'bg-primary text-white' : 'bg-primary-light',
        ]"
        @click="selectedDay = item.day"
      >
        第 {{ item.day }} 天
      </button>
      <button
        type="button"
        class="bg-green-500 text-white px-4 py-2 rounded"
        @click="addItineraryDay"
      >
        新增一天行程
      </button>
      <button
        type="button"
        class="bg-red-500 text-white px-4 py-2 rounded"
        @click="removeItineraryDay"
      >
        刪除選定天數
      </button>
    </div>

    <div v-if="selectedDayData">
      <label class="block mb-2 font-bold" for="day-title">當日旅程標題</label>
      <input
        id="day-title"
        v-model="selectedDayData.title"
        type="text"
        class="border p-2 w-full mb-4"
      />
      <label class="block mb-2 font-bold" for="day-description">當日行程描述</label>
      <textarea
        id="day-description"
        v-model="selectedDayData.description"
        class="w-full border rounded p-2"
        rows="6"
      ></textarea>
    </div>

    <div class="text-right">
      <button
        type="button"
        class="bg-primary text-white px-4 py-2 rounded"
        @click="emit('save', draft)"
      >
        儲存
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  article: { type: Object, required: true },
})
const emit = defineEmits(['save'])

const draft = ref({})
const editTag = ref('')
const selectedDay = ref(null)

watch(
  () => props.article,
  (article) => {
    draft.value = {
      ...JSON.parse(JSON.stringify(article)),
      tags: [...(article.tags ?? [])],
      itinerary: JSON.parse(JSON.stringify(article.itinerary ?? [])),
    }
    selectedDay.value = draft.value.itinerary[0]?.day ?? null
    editTag.value = ''
  },
  { immediate: true },
)

const selectedDayData = computed(
  () => draft.value.itinerary?.find((item) => item.day === selectedDay.value) ?? null,
)

function addTag() {
  const newTag = editTag.value.trim()
  if (newTag && !draft.value.tags.includes(newTag)) {
    draft.value.tags.push(newTag)
  } else {
    window.alert('請輸入未加入的標籤名稱')
  }
  editTag.value = ''
}

function removeTag(index) {
  draft.value.tags.splice(index, 1)
}

function addItineraryDay() {
  const day = draft.value.itinerary.length + 1
  draft.value.itinerary.push({ day, title: '', description: '' })
  selectedDay.value = day
}

function removeItineraryDay() {
  const index = draft.value.itinerary.findIndex((item) => item.day === selectedDay.value)
  if (index === -1 || !window.confirm(`確定要刪除第 ${selectedDay.value} 天的行程嗎？`)) return

  draft.value.itinerary.splice(index, 1)
  draft.value.itinerary.forEach((item, itemIndex) => {
    item.day = itemIndex + 1
  })
  selectedDay.value = draft.value.itinerary[0]?.day ?? null
}
</script>
