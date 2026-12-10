<template>
  <div class="relative bg-[url('/images/banner.png')] bg-cover bg-center h-[70vh] w-full">
    <div class="absolute left-0 top-0 h-[70vh] w-full bg-[black] bg-opacity-70 z-5"></div>
    <div class="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] z-10 text-center">
      <h1 class="text-white text-3xl md:text-[60px] mb-6">{{ title }}</h1>
      <h2 class="text-white text-lg md:text-3xl">{{ subtitle }}</h2>
    </div>
  </div>

  <div class="max-w-[1296px] mx-auto px-2 py-8">
    <div class="flex justify-center my-6 px-4">
      <div
        class="flex gap-2 items-center w-full max-w-3xl border border-secondary py-2 px-3 rounded-[40px] text-xs md:text-md"
      >
        <button
          type="button"
          class="bg-primary text-white rounded-[20px] py-2 px-4"
          @click="showModal = true"
        >
          篩選條件
        </button>
        <input
          v-model="keyword"
          type="text"
          placeholder="請輸入旅程關鍵字"
          class="p-2 outline-none flex-1 min-w-[100px]"
        />
      </div>
    </div>

    <PopupModal :visible="showModal" @close="showModal = false">
      <template #content>
        <h2 class="text-2xl font-semibold py-2">旅程篩選</h2>
        <hr class="bg-primary h-[1px] border-0 mb-4" />
        <div class="mb-4">
          <h3 class="text-lg font-medium mb-2">選擇旅程類型</h3>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="category in categoryTags"
              :key="category"
              :class="[
                'px-3 py-1 rounded-full border transition',
                selectedCategory.includes(category)
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100',
              ]"
              @click="toggleCategory(category)"
            >
              {{ category }}
            </button>
          </div>
        </div>
      </template>
      <template #button>
        <div class="text-right">
          <button
            class="mt-4 px-4 py-2 bg-primary text-white rounded hover:bg-secondary transition"
            @click="applyFilters"
          >
            套用篩選
          </button>
        </div>
      </template>
    </PopupModal>

    <slot name="header-actions" />

    <div class="flex justify-end items-center my-8">
      <button
        class="p-2"
        :class="{ 'bg-primary-light': displayType === 'card' }"
        aria-label="卡片檢視"
        @click="displayType = 'card'"
      >
        <img src="/images/grid.svg" class="w-[30px]" alt="" />
      </button>
      <button
        class="p-2"
        :class="{ 'bg-primary-light': displayType === 'list' }"
        aria-label="列表檢視"
        @click="displayType = 'list'"
      >
        <img src="/images/list.svg" class="w-[30px]" alt="" />
      </button>
    </div>

    <TripCard :displayType="displayType" :filteredArticles="articles">
      <template #default="{ article }"><slot name="article-actions" :article="article" /></template>
    </TripCard>
    <TripList :displayType="displayType" :filteredArticles="articles">
      <template #default="{ article }"><slot name="article-actions" :article="article" /></template>
    </TripList>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTripInfoStore } from '@/stores/tripInfo'
import PopupModal from '@/components/ui/PopupModal.vue'
import TripCard from './TripCard.vue'
import TripList from './TripList.vue'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  articles: { type: Array, required: true },
})

const tripStore = useTripInfoStore()
const { keyword, tag } = storeToRefs(tripStore)
const displayType = ref('card')
const showModal = ref(false)
const selectedCategory = ref([...tag.value])
const categoryTags = ['自然', '歷史', '美食']

function toggleCategory(category) {
  const index = selectedCategory.value.indexOf(category)
  index > -1 ? selectedCategory.value.splice(index, 1) : selectedCategory.value.push(category)
}

function applyFilters() {
  tag.value = [...selectedCategory.value]
  showModal.value = false
}
</script>
