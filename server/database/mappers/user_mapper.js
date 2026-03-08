//실제 sql문 수행

const { pool } = require ("../DAO");
const userSql = require('../sql/users.js');

//전체조회
const selectAllUser =  async() => {
  let conn = null;
  try {
    // connectionPool에서 대기중인 connection 반환
    conn = await pool.getConnection();
    //해당 connection을 통해 SQL문 실행 및 결과 반환
    let [result] = await conn.query(userSql.selectAllUser);
    return result;
  } catch(err){
    console.log(err);
  } finally {
    //사용이 끝나 connection을 pool에 돌려줌
    if (conn) conn.release();
  }
}
//단건조회

const selectUserByNo = async(no) => {
    let conn = null;
    try {
      let conn = await pool.getConnection();
      let [result] = await conn.query(userSql.selectUserByNo, no);
      let info = result[0]; //select는 배열이며 단건조회는 무조건 하나이기에 배열을 객체로 만드는것
      return info;
    } catch (err) {
      console.log(err);
    } finally {
      if (conn) conn.release();
    }
}
//등록

const insertUser = async(userInfo) => {
  //userInfo = [user_no,user_id,user_pwd,user_name,user_gender,user_age,join_date]
  let conn = null;
  try {
    let conn = await pool.getConnection();
    let [result] = await conn.query(userSql.insertUser,userInfo);
    return result;
  } catch (err) {
    console.log(err);
  } finally {
    if (conn) conn.release();
  }
}
//수정
const updateUser = async(updateData,userNo) => {
  let conn = null;
  try {
    let conn = await pool.getConnection();
    await conn.beginTransaction(); //auto commit 해제
    let [result] = await conn.query(userSql.updateUser, [updateData, userNo]);
    //추가 DML 실행 같은 트랜잭션으로 묶임
    conn.commit();
    return result;
  } catch (err) {
    console.log(err);
    conn.rollback();
  } finally {
    if (conn) conn.release();
  }
}
//삭제

const deleteUser = async(userNo) => {
  let conn = null;
  try{
    let conn = await pool.getConnection();
    await conn.beginTransaction();
    let [result] = await conn.query(userSql.deleteUser,userNo);
    conn.commit();
    return result;
  }catch(err){
    console.log(err);
  }finally{
    if(conn) conn.release();
  }
}

module.exports = { selectAllUser, selectUserByNo, insertUser, updateUser, deleteUser };