import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/users/list',
      name: 'userList',
      component: ()=> import('../views/UserList.vue')
    },
    {
      path: '/users/info/:no',
      name: 'userInfo',
      component: ()=> import('../views/UserInfo.vue') //lazy 필요할때만 import
    },
  ],
})

export default router
