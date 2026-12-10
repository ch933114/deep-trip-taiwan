<template>
  <TripBrowse title="旅程推薦" subtitle="找找你的行程點子" :articles="filteredArticles">
    <template #article-actions="{ article }">
      <div class="inline-block ml-auto">
        <router-link
          :to="`/trip-intro/${article.id}`"
          class="font-bold relative text-blue-600 hover:text-blue-800 underline-animate"
        >
          查看旅程
        </router-link>
      </div>
    </template>
  </TripBrowse>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useTripInfoStore } from '@/stores/tripInfo'
import TripBrowse from '@/components/features/trips/TripBrowse.vue'

const tripStore = useTripInfoStore()
const { filteredArticles } = storeToRefs(tripStore)

onMounted(() => {
  tripStore.loadArticles()
})
</script>
