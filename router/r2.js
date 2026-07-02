const express=require('express');
const zero = require('../controller/manage');

const r2=express.Router();

r2.get('/',zero.z3);


exports.r2=r2;
