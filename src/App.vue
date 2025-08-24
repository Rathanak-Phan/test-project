<script setup>
import Header from './components/header/Header.vue';
import Footer from './components/footer/Footer.vue';
</script>

<template>
  <div>
    <Header />
    <main>
      <router-view></router-view>
    </main>
    <Footer />
  </div>
</template>


