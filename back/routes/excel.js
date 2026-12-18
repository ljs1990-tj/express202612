const express = require('express');
const ExcelJS = require("exceljs");
const router = express.Router();

let connection;
router.setConnection = (conn) => {
    connection = conn;
}

router.get('/student', async (req, res) => {
  const { } = req.query;
  try {
    let query = `SELECT * FROM STUDENT`
    const result = await connection.execute(query);
    const columnNames = result.metaData.map(column => column.name);
    // 쿼리 결과를 JSON 형태로 변환
    let rows = result.rows.map(row => {
      // 각 행의 데이터를 컬럼명에 맞게 매핑하여 JSON 객체로 V변환
      const obj = {};
      columnNames.forEach((columnName, index) => {
        obj[columnName] = row[index];
      });
      return obj;
    });
    rows = [
    [ '20153088', '이태연', '기계', 3, 'C', 'F', 162, 50 ],
    [ '20143054', '유가인', '기계', 2, 'C', 'F', 154, 47 ],
    [ '20152088', '조민우', '전기전자', 2, 'C', 'M', 188, 90 ],
    [ '20142021', '심수정', '전기전자', 2, 'A', 'F', 168, 45 ],
    [ '20132003', '박희철', '전기전자', 3, 'B', 'M', null, 63 ],
    [ '20151062', '김인중', '컴퓨터정보', 1, 'B', 'M', 166, 67 ],
    [ '20131001', '김종헌', '컴퓨터정보', 3, 'C', 'M', null, 72 ],
    [ '20131025', '옥성우', '컴퓨터정보', 3, 'A', 'F', 172, 63 ]
  ]
    console.log(result)
    const workbook =  new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("학생관리");
    sheet.addRows(rows);
    await workbook.xlsx.writeFile("student.xlsx");

    res.json({
        result : "success",
        list : rows
    });
  } catch (error) {
    console.error('Error executing query', error);
    res.status(500).send('Error executing query');
  }
});

router.get('/', async (req, res) => {
    const workbook =  new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("회원관리");
    // sheet.getCell("A1").value = "아이디";
    // sheet.getCell("B1").value = "이름";
    // sheet.getCell("C1").value = "나이";

    // sheet.getCell("A2").value = "test123";
    // sheet.getCell("B2").value = "홍길동";
    // sheet.getCell("C2").value = 30;

    sheet.addRow(["아이디", "이름", "나이"]);
    sheet.addRow(["hong", "홍길동", 30]);
    sheet.addRow(["kim", "김철수", 25]);

    let users = [
      ["park", "박영희", 20],
      ["lee", "이수근", 35]
    ]
    sheet.addRows(users);
    await workbook.xlsx.writeFile("test.xlsx");
    res.send("Hello");

});

module.exports = router;