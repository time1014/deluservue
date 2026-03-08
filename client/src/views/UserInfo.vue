<script setup>
//router로 전달한거 받는건 route
import { useRoute } from 'vue-router';
import { useRouter } from 'vue-router';
const route = useRoute();
const router = useRouter();
const selectNo = route.params.no; 
import { ref ,computed , onBeforeMount } from "vue";
const user = ref({});

const findByNo = async(userNo) => { //selectNo 바로 받지 말고 매개변수 인자로 받을것
  let info = await fetch(`/api/users/${userNo}`)
    .then((resp) => resp.json())
    .catch((err) => console.log(err))
  user.value = info;
}

//삭제 fetch 불러올 함수
const delBtnClick = async(userDelNo)=>{
  await fetch(`/api/users/${userDelNo}`,{
    method: 'delete'
  })
  .then((resp)=>resp.json())
  .then((data)=>{
    if(data.status){
      alert('삭제 성공');
      router.push({path: '/users/list'});
    }else{
      alert('삭제 실패')
    }
  })
  .catch((err)=>console.log(err));
}

onBeforeMount(() => {
  findByNo(selectNo);
})

</script>

<template>
  <div class="container">
    <!--12칸-->
    <div class="row">
      <div class="col-4">NO</div>
      <div class="col-8">{{ user.user_no }}</div>
    </div>
    <div class="row">
      <div class="col-4">아이디</div>
      <div class="col-8">{{ user.user_id }}</div>
    </div>
    <div class="row">
      <div class="col-4">비밀번호</div>
      <div class="col-8">{{ user.user_pwd }}</div>
    </div>
    <div class="row">
      <div class="col-4">이름</div>
      <div class="col-8">{{ user.user_name }}</div>
    </div>
    <div class="row">
      <div class="col-4">성별</div>
      <div class="col-8">{{ user.user_gender }}</div>
    </div>
    <div class="row">
      <div class="col-4">나이</div>
      <div class="col-8">{{ user.user_age }}</div>
    </div>
    <div class="row">
      <div class="col-4">가입날짜</div>
      <div class="col-8">{{ user.join_date }}</div>
    </div>
    <div>
      <!--bootstrap 스타일-->
      <button class="btn btn-info">수정</button>
      <button class="btn btn-light">목록</button>
      <button class="btn btn-warning" v-on:click="delBtnClick(selectNo)">삭제</button> <!--클릭시 삭제함수 실행하도록-->
    </div>
  </div>
</template>

<style>
div{
  text-align: center;
}
</style>