const express=require(`express`);
const router=express.Router();
const {handleurl}=require(`../controller/user`)
router.post(`/`,handleurl)
module.exports=router;