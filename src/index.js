const express = require('express');
const morgan = require('morgan');

//Configuarcion inicial
const app = express();
app.set('port', 4000);
app.listen(app.get('port'));
console.log('Server on port', + app.get('port'));


//Middlewares
app.use(morgan('dev'));


//Rutas 
app.get('/productos', (req, res) => {
    res.send('Roger')
});