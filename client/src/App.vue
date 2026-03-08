<script setup>
import { RouterLink ,RouterView } from 'vue-router';
</script>

<template>
  <div class="container">
    <header>
      <p><RouterLink to="/users/list">전체회원</RouterLink></p> <!--routerlink -> a태그와 동일 -->
    </header>
    <main>
      <RouterView/> <!--해당 router의 컴포넌트-->
    </main>
    <footer></footer>
  </div>
</template>
<style scoped></style>
