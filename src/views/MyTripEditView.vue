<template>
  <TripForm v-if="article" title="旅程編輯" :article="article" @save="saveArticle" />
  <div v-else class="p-6 max-w-[1296px] mx-auto mt-20">
    <p>找不到這篇文章</p>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useTripInfoStore } from '@/stores/tripInfo'
import TripForm from '@/components/features/trips/TripForm.vue'

const route = useRoute()
const articleId = route.params.id
const tripStore = useTripInfoStore()
const article = ref(null)

onMounted(async () => {
  await tripStore.loadArticles()
  article.value = tripStore.articles.find((item) => String(item.id) === String(articleId)) ?? null
})

function saveArticle(updatedArticle) {
  tripStore.updateArticle(articleId, updatedArticle)
  article.value = JSON.parse(JSON.stringify(updatedArticle))
  window.alert('儲存成功！')
}
</script>
