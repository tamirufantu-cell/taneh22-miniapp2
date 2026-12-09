import 'dotenv/config';
import express from 'express';
import TelegramBot from 'node-telegram-bot-api';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const app=express(), port=process.env.PORT||3000;
const dir=path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(dir,'public')));
app.get('/health',(_,res)=>res.json({ok:true}));
if(process.env.BOT_TOKEN && process.env.WEB_APP_URL){
 const bot=new TelegramBot(process.env.BOT_TOKEN,{polling:true});
 bot.onText(/\\/start/,async msg=>{
  if(msg.chat.type!=='private') return;
  await bot.sendMessage(msg.chat.id,'Welcome. Open the contact-sharing demo below. You decide whether to share your phone number.',{reply_markup:{inline_keyboard:[[{text:'Open Mini App',web_app:{url:process.env.WEB_APP_URL}}]]}});
 });
 bot.on('contact',async msg=>{
  const c=msg.contact;
  if(!c||!c.user_id||c.user_id!==msg.from.id){await bot.sendMessage(msg.chat.id,'For privacy, only your own contact can be shared.');return;}
  // Intentionally do not store or log the phone number.
  await bot.sendMessage(msg.chat.id,'Thanks. Your contact was shared. This demo does not save your phone number.');
 });
 bot.on('polling_error',e=>console.error('Telegram polling error:',e.message));
 console.log('Bot polling started.');
}else console.warn('Set BOT_TOKEN and WEB_APP_URL to enable the bot.');
app.listen(port,()=>console.log('Listening on '+port));
