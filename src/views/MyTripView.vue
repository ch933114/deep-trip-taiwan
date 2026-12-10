<template>
  <TripBrowse title="我的旅程" subtitle="看看你的專屬旅程" :articles="filteredMyArticles">
    <template #header-actions>
      <router-link
        to="/my-trip/create"
        class="bg-primary text-white px-4 text-sm md:text-md py-2 rounded"
      >
        新增旅程
      </router-link>
    </template>
    <template #article-actions="{ article }">
      <div class="flex gap-2 justify-end">
        <button
          class="font-bold relative text-danger hover:text-red-800 underline-animate"
          @click="deleteArticleHandler(article.id)"
        >
          刪除文章
        </button>
        <router-link
          :to="`/my-trip/edit/${article.id}`"
          class="font-bold relative text-blue-600 hover:text-blue-800 underline-animate"
        >
          編輯文章
        </router-link>
      </div>
    </template>
  </TripBrowse>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useTripInfoStore } from '@/stores/tripInfo'
import { useUserStore } from '@/stores/user'
import TripBrowse from '@/components/features/trips/TripBrowse.vue'

const tripStore = useTripInfoStore()
const userStore = useUserStore()
const { filteredArticles } = storeToRefs(tripStore)
const { user } = storeToRefs(userStore)

const filteredMyArticles = computed(() =>
  filteredArticles.value.filter((article) => article.authorID === user.value.id),
)

function deleteArticleHandler(id) {
  if (confirm('確定要刪除這篇文章嗎？')) {
    tripStore.deleteArticle(id)
  }
}

onMounted(async () => {
  await tripStore.loadArticles()
})
</script>
