const express = require('express');
const cors = require('cors');
const path = require('path');
// const oracledb = require('oracledb');
const db = require("./db");
var QRCode = require('qrcode');

const studentRouter = require('./routes/student');
const professorRouter = require('./routes/professor');
const userRouter = require('./routes/user');

const app = express();
app.use(cors());
app.use(express.json())

// ejs 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '.')); // .은 경로

app.get('/qrcode', async (req, res) => {
  let qrcode = await QRCode.toDataURL('https://www.naver.com');
  res.send(`<img src=${qrcode}>`);
});


// 서버 시작
async function startServer(){
    await db.init(); 
    let connection = await db.getConnection();
    studentRouter.setConnection(connection);
    professorRouter.setConnection(connection);
    userRouter.setConnection(connection);


    app.use("/student", studentRouter);
    app.use("/professor", professorRouter);
    app.use("/user", userRouter);

    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
}
startServer();

