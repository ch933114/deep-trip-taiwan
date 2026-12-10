<template>
  <div>
    <router-view v-if="$route.meta.raw"></router-view>
    <div v-else>
      <AppHeader class="absolute right-0 z-20"></AppHeader>
      <section>
        <router-view />
      </section>
      <SubscribeMe />
      <AppFooter></AppFooter>
    </div>
  </div>
</template>

<script setup>
import AppFooter from '@/components/layouts/AppFooter.vue'
import AppHeader from '@/components/layouts/AppHeader.vue'
import SubscribeMe from '@/components/global/SubscribeMe.vue'
</script>
