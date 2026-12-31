import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const config={apiKey:"AIzaSyAwL-b4n3fufL_rpNZ7oqXBnX205ANbd3k",authDomain:"carcompany-538b6.firebaseapp.com",projectId:"carcompany-538b6",storageBucket:"carcompany-538b6.firebasestorage.app",messagingSenderId:"927783113968",appId:"1:927783113968:web:635aafb10d6541a6bc5e35"};
export const COMPANY="DriveEasy Motors";
export const app=initializeApp(config), db=getFirestore(app);
export const $=s=>document.querySelector(s);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const money=n=>'$'+Number(n).toLocaleString('en-US',{maximumFractionDigits:2});
export const monthly=(bal,apr,n)=>{const r=apr/1200;return Math.round((r?bal*r/(1-Math.pow(1+r,-n)):bal/n)*100)/100};
export const due=(start,m)=>{const d=new Date(start+'T12:00'),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+m);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return d};
// 2. Fill these in
export const SITE="export const SITE="https://easydrive-drab.vercel.app/";
export const VAPID="BC7duCz72q1XjBHuxzloNfDgC0CiZzMzTBszDvBTZTs0TR2xUNTr2FA_U2PvdraiHuc9fQhe1-l5p7naG3sRtA0";
