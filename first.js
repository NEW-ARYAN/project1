const express=require("express");
const app=express();
const rootdir=require('./utils/root');
const path=require('path');

const bodyParser=require('body-parser');
const { r1 } = require("./router/r1");
const { r2 } = require("./router/r2");
const { r3 } = require("./router/r3");
const { r4 } = require("./router/r4");
const { r5 } = require("./router/r5");

app.use(bodyParser.urlencoded({extended:true}));

app.set('view engine','ejs');
app.set('views','views');

app.use(express.static(path.join(rootdir,'public')));





app.use(r1);
app.use(r2);
app.use(r3);
app.use(r4);
app.use(r5);

const PORT=4567;
app.listen(PORT,()=>{
  console.log(`Server is listening at http://localhost:${PORT}`);
})






