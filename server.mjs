import express from 'express';import{createRegistry}from'./domain.mjs';const r=createRegistry(),a=express();a.use(express.json());a.get('/health',(_,s)=>s.json({status:'ok',service:'supplier-identity-verification-governance',records:r.count()}));a.listen(Number(process.env.IDENTITY_PORT||29700),'0.0.0.0');

