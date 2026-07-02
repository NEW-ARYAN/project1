const express=require('express');
const zero = require('../controller/manage');
const r4=express.Router();

r4.get('/home/:HomeId',zero.z5);

exports.r4=r4;

