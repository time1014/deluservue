//라우팅  = 사용자의 요청 (URI+METHOD) + SERVICE + 응답 (VIEW or DATA)

const express = require('express');
const router = express.Router();
//제공할 서비스 객체
const userService = require('../services/user_service.js');


//전체조회 | URI(/users) + METHOD(GET)
router.get(`/users`, async (req, res) => {
  let result = await userService.findAll();
  res.send(result);
})
//단건조회 | URI(/user/:no) + METHOD(GET)
router.get(`/users/:id`, async (req, res) => {
  const id = req.params.id
  let result = await userService.findInfoByNo(id);
  res.send(result);
})
//등록 | URI(/user) + METHOD(POST)
router.post(`/users`, async (req, res) => {
  let target = req.body;
  let result = await userService.craeteInfo(target);
  res.send(result)
});
//수정 | URI(/user/:no) + METHOD(PUT)

router.put('/users/:no', async (req, res) => {
  let userNo = req.params.no;
  let target = req.body;
  let result = await userService.modifyInfo(target,userNo);
  res.send(result)
})
//삭제 | URI(/user/:no) + METHOD(DELETE)
router.delete('/users/:no',async(req,res)=>{
  let userNo = req.params.no;
  let result = await userService.removeInfo(userNo);
  res.send(result);
})

module.exports = router; // 이코드 뒤로는 적용안됨