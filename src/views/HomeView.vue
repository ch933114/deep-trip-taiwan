<template>
  <div class="relative">
    <section>
      <HomeBanner></HomeBanner>
    </section>
    <section>
      <HomeDashboard></HomeDashboard>
    </section>
    <section>
      <HomeNews></HomeNews>
    </section>
    <section>
      <SocialStory></SocialStory>
    </section>
    <section>
      <TripIntro></TripIntro>
    </section>
    <section>
      <NavArea></NavArea>
    </section>
    <button
      v-show="showButton"
      @click="scrollToTop"
      class="fixed bottom-3 right-6 bg-black text-white px-4 py-2 rounded-full shadow-lg hover:bg-secondary transition-opacity duration-300"
    >
      ⬆ 回到頂部
    </button>
    <a href="#" class="hidden lg:block lg:fixed lg:bottom-[60px] lg:right-6 lg:animate-spin-slow"
      ><img src="/images/contact_us.svg" alt="聯絡我們" class="w-[100px]"
    /></a>
  </div>
</template>
<script setup>
import HomeBanner from '@/components/features/home/HomeBanner.vue'
import HomeDashboard from '@/components/features/home/HomeDashboard.vue'
import HomeNews from '@/components/features/home/HomeNews.vue'
import SocialStory from '@/components/features/home/SocialStory.vue'
import NavArea from '@/components/features/home/NavArea.vue'
import TripIntro from '@/components/features/home/TripIntro.vue'

import { onBeforeUnmount, onMounted, ref } from 'vue'

const showButton = ref(false)
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
const handleScroll = () => {
  showButton.value = window.scrollY > 300
}
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
