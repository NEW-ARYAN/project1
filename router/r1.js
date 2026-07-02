const express=require('express');
const zero = require('../controller/manage');
const r1=express.Router();

r1.get('/',zero.z1);

r1.post('/submit',zero.z2);

exports.r1=r1;


