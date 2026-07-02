const express=require('express');
const zero = require('../controller/manage');
const r5=express.Router();

r5.get('/favorites',zero.z6);

r5.post('/favorites',zero.z7);

exports.r5=r5;





