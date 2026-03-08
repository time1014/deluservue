// 사이트에서 제공하는 기능 => 비즈니스 로직
//async await 있어야됨

const userMapper = require('../database/mappers/user_mapper');

//전체 회원조회
const findAll = async() => {
  let list = await userMapper.selectAllUser();
  return list;
}
//회원 상세조회
const findInfoByNo = async(userNo) => {
  let info = await userMapper.selectUserByNo(userNo);
  return info;
}

//회원 등록
const craeteInfo = async(userObj) => {
  // 1.객체를 배열로 변환
  // 1-1 객체에서 필요한 값만 가져오기
  const {user_id,user_pwd,user_name,user_gender,user_age,join_date } = userObj;
  // 1-2 해당값을 이용해 배열로 생성
  let insertData = [user_id, user_pwd, user_name, user_gender, user_age, join_date];
  // 2. mapper를 실행
  let result = await userMapper.insertUser(insertData);
  // 3. 결과를 처리
  let resObj = {
    //성공여부
    status : result.insertId > 0 ? "success" : "fail",
    //primary key(user_no) 반환
    user_no : result.insertId,
  }
  return resObj;
}

//회원 정보 수정
const modifyInfo = async(userInfo ,no) => {
  let result = await userMapper.updateUser(userInfo, no);
  let resObj = {
    status: result.changedRows > 0,
    target: {
      'user_no': no,
      ...userInfo,
    }
  }
  return resObj;
}
//회원 삭제
const removeInfo = async(userNo)=>{
  let result = await userMapper.deleteUser(userNo);
  let resObj = {
    status: result.affectedRows > 0    //삭제는 affectedRows 있어서 이거 씀
  }
  return resObj;
}


module.exports = {findAll ,findInfoByNo ,craeteInfo,modifyInfo , removeInfo};