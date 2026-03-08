// DAO : Database Access Object db접근객체
const mysql = require('mysql2/promise');

const connectionPool = mysql.createPool({
  host: process.env.DB_HOST,
  port:  process.env.DB_PORT, //포트 절대적인거 아님 확인 필요
  user:  process.env.DB_USERNAME,
  password:  process.env.DB_PASSWORD,
  database:  process.env.DB_DATABASE,
  connectionLimit: 5, //default 10
  // debug:true, // ?로 작성된 쿼리를 실제 실행하는것
});

module.exports = {
  pool : connectionPool, // pool이라는 이름으로 export
}