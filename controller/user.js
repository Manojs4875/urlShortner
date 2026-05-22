const { nanoid } = require('nanoid');
const URL=require(`../models/url.js`);
async function handleurl(req,res){
    const body=req.body;
    if(!body.url){
        return res.status(401).json({error:`url is required`});
    }
    const Shortid=nanoid(8);
    await URL.create({
        shortid:Shortid,
        redirect:body.url,
        visitHistory:[]
    })
    return res.json({id:Shortid})
}
module.exports={
    handleurl,
}