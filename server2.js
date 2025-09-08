const express = require('express');
const mysql = require('mysql2');

const bodyParser = require('body-parser');

const app = express();
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'spring5fs',
    port: 3305
});

conn.connect();

conn.query('SELECT * FROM dept ', (err, rows) => {
    if(err) throw err;
        console.log(rows);
});

app.post('/save', (req, res) => {
    const deptno = req.body.deptno;
    const dname = req.body.dename;
    const loc = req.body.loc;

    const sql = 'INSERT INTO dept (deptno, dname, loc) VALUES (?, ?, ?)';
    conn.query(sql, [deptno, dname, loc], (err, result) => {
        if (err) throw err;
            console.log(result);
        res.send('저장 완료<br/><a href="/">홈으로</a>');
    });
});

app.get('/list', (req, res) => {
    conn.query('SELECT * FROM dept', (err, rows) => {
        if(err) throw err;
            console.log(rows);
        res.render('list', { posts: rows });
    });
});

app.listen(3030, () => {
    console.log('포트 3030에서 서버 대기 중');
});

app.get('/', (req, res) => {
    //res.send('<h1>Hello World</h1>');
    res.sendFile(__dirname + '/index.html');
});

app.get('/write', (req, res) => {
    res.sendFile(__dirname + '/write.html');
}) 

app.get('/book', (req, res) => {
    res.send('책 목록 페이지입니다.<br/><a href="/">홈으로</a>')
});