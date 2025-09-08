const express = require('express');
const app = express();

app.listen(3030, () => {
    console.log('포트 3030에서 서버 대기 중');
});

app.get('/', (req, res) => {
    //res.send('<h1>Hello World</h1>');
    res.sendFile(__dirname + '/index.html');
});

app.get('/book', (req, res) => {
    res.send('책 목록 페이지입니다.<br/><a href="/">홈으로</a>')
});