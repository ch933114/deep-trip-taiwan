<template>
  <TripForm title="新增旅程" :article="newArticle" @save="saveArticle" />
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useTripInfoStore } from '@/stores/tripInfo'
import { useUserStore } from '@/stores/user'
import TripForm from '@/components/features/trips/TripForm.vue'

const tripStore = useTripInfoStore()
const userStore = useUserStore()
const router = useRouter()

const newArticle = {
  title: '',
  publishedAt: '',
  author: userStore.user.name,
  authorID: userStore.user.id,
  tags: [],
  summary: '',
  itinerary: [],
}

function saveArticle(article) {
  tripStore.addArticle(article)
  window.alert('新增成功！')
  router.push('/my-trip')
}
</script>
