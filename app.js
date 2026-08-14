import express from 'express'
const app = express()
import nodemailer from 'nodemailer';
import { fileURLToPath } from "url";
import dotenv from 'dotenv'
import path from 'path'
dotenv.config();
const PORT = 3000
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.json());
app.use(express.urlencoded({ 
    extended: true
}));

const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASSWORD
    }
})

app.post('/send-email' , async(req, res)=>{
    const {to , subject , text} = req.body || {};
   try {
     const info = await transport.sendMail({
     from: `"Muhammad" <${process.env.EMAIL_USER}>` ,
     to: to ,
     subject: subject,
     text: text,
     attachments: [{
        path: path.join(__dirname, 'files','null.pdf')
     }]
    });
    res.status(200).json({
        success: true ,
        message: 'Email send Successfully' ,
        info
    })
   } catch (error) {
    res.status(500).json({
        success: false,
        message: 'Something happened in this moment',
        error: error.message
    })
   }
})
app.set("view engine" , "ejs");
app.get('/' , (req, res)=>{
    res.render('mailpage')
});


app.listen(PORT , ()=>{
    console.log(`server running on this port ${PORT}`);
})