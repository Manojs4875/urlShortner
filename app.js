const express=require(`express`);
const app=express();
const URL=require(`./models/url.js`);
const port=8000;
app.use(express.json());
const {connect}=require(`./connection`)
connect(`mongodb://127.0.0.1:27017/shorturl`);
const urlroute=require(`./routes/user.js`);
app.use(`/url`,urlroute);
app.get(`/:shortId`,async (req,res)=>{
    const shortid=req.params.shortId;
   const start= await URL.findOneAndUpdate({shortid},{
        $push:{
            visitedHistory:{
                timestamp:Date.now()
            },
        }
    
    });
    res.redirect(start.redirect)


})

app.listen(port,console.log(`Server Started`))