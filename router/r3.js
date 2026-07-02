const express=require('express');
const zero = require('../controller/manage');
const r3=express.Router();


r3.get('/home',zero.z4);

exports.r3=r3;



