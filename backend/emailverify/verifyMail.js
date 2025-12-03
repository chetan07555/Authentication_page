import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import handlebars from 'handlebars';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const verifyMail=async(token,email)=>{

        const templateSource=fs.readFileSync(
            path.join(__dirname,"template.hbs"),
            "utf-8"
        )
        const template=handlebars.compile(templateSource);
        const htmltosend=template({token:encodeURIComponent(token)})
    
        const troansporter=nodemailer.createTransport({
            service:'gmail',
            auth:{
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASSWORD
            }
        });
        const mailConfig={
            from:process.env.EMAIL_USER,
            to: email,
            subject:'Email Verification',
            html:htmltosend
        
        }
        troansporter.sendMail(mailConfig,(error,info)=>{
            if(error){
                console.log('Error occurred:',error.message);
            }else{
                console.log('Email sent successfully:',info.response);
            }
        });
    }