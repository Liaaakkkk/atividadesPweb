const express = require('express');
const app = express();
const port = 3000;

app.use((req, res, next) => {
    console.log(`Acessou: ${req.method} ${req.url}`);
    next();
});

function rota(nome) {
    return (req, res) => {
        res.send(`<h1>${nome}</h1>`);
    };
}

app.get('/', rota('Home'));
app.get('/about', rota('About'));
app.get('/data', rota('Data'));
app.get('/users', (req, res) => {
    res.redirect('/users/signup');
});
app.get('/users/signin', rota('Signin'));
app.get('/users/signup', rota('Signup'));

app.get('/users/:userid', (req, res) => {
    const userid = req.params.userid;

    if (!userid) {
        return res.redirect('/users/signup');
    }

    res.send(`<h1>Bem-vindo, ${userid}!</h1>`);
});

app.use(express.json());
app.post('/data', (req, res) => {
    res.send('Dados recebidos via POST');
});

app.use((req, res) => {
    res.status(404).send(`
        <h1>Erro 404</h1>
        <a href="/">Home</a>
    `);
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});