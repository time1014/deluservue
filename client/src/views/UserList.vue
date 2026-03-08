<script setup>
import { ref ,onBeforeMount,computed } from "vue";
const users = ref([]);
const count = computed(() => {
  return users.value.length;
})

const findAllList = async () => {
  let list = await fetch(`/api/users`)
    .then((resp) => resp.json())
    .catch(err => console.log(err))
  users.value = list;
};


const dateFormat = (dateval) => {
  let newDate = new Date(dateval);
  let year = newDate.getFullYear();
  let month = ('0' + (newDate.getMonth() + 1)).slice(-2);
  let day = ('0' + (newDate.getDate() + 1)).slice(-2);
  return `${year}-${month}-${day}`;
}

//router의 index.js에 써둔것에 값을 전달할때
import { useRouter } from "vue-router";
const router = useRouter(); //vue router 객체를 반환
// 특정 회원을 선택 tr 클릭시 상세페이지로 이동
const goToDetail = (userNo) => {
  router.push({ name: 'userInfo', params: { no : userNo } });  //라우터에 요청
}

//컴포넌트 로딩 전 list를 먼저 받아옴
onBeforeMount(() => {
  findAllList();
})

</script>

<template>
  <div class="container">
    <table class="table text-center" >
      <caption>Total : {{ count }}</caption>
      <thead>
        <tr>
          <th>NO</th>
          <th>아이디</th>
          <th>이름</th>
          <th>성별</th>
          <th>가입날짜</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="info in users"
            v-on:click="goToDetail(info.user_no)">
          <th>{{ info.user_no }}</th>
          <th>{{ info.user_id }}</th>
          <th>{{ info.user_name }}</th>
          <th>{{ info.user_gender == 'M' ? "남" : "여" }}</th>
          <th>{{ dateFormat(info.join_date) }}</th> <!--머스태치에서는 함수나 내장객체도 사용 가능-->
        </tr>
      </tbody>
    </table>
  </div>
</template>