import {initializeApp,cert,getApps} from 'firebase-admin/app';
import {getFirestore} from 'firebase-admin/firestore';
import webpush from 'web-push';

export default async function handler(req,res){
  const {CRON_SECRET,FIREBASE_SERVICE_ACCOUNT,VAPID_PUBLIC,VAPID_PRIVATE,VAPID_EMAIL}=process.env;
  if(!CRON_SECRET||req.headers.authorization!==`Bearer ${CRON_SECRET}`)return res.status(401).end();
  if(!getApps().length)initializeApp({credential:cert(JSON.parse(FIREBASE_SERVICE_ACCOUNT))});
  webpush.setVapidDetails(`mailto:${VAPID_EMAIL}`,VAPID_PUBLIC,VAPID_PRIVATE);
  const db=getFirestore();
  const subs=(await db.collection('subs').get()).docs;
  const send=async(title,body)=>{
    let ok=0;
    await Promise.all(subs.map(s=>webpush.sendNotification(s.data(),JSON.stringify({title,body}))
      .then(()=>ok++)
      .catch(e=>[404,410].includes(e.statusCode)?s.ref.delete():console.error(e.statusCode))));
    return ok;
  };

  const fresh=(await db.collection('applications').where('status','==','new').get()).docs.filter(d=>!d.data().notified);
  if(fresh.length&&await send('New application',fresh.length===1?`${fresh[0].data().name} applied`:`${fresh.length} new applications`))
    await Promise.all(fresh.map(d=>d.ref.update({notified:true})));

  // Change the time zone to the company's state
  const today=new Date().toLocaleDateString('en-CA',{timeZone:'America/New_York'});
  const due=(start,m)=>{const [y,mo,day]=start.split('-').map(Number);const last=new Date(Date.UTC(y,mo+m,0)).getUTCDate();return new Date(Date.UTC(y,mo-1+m,Math.min(day,last))).toISOString().slice(0,10)};
  for(const d of (await db.collection('plans').get()).docs){
    const p=d.data(),n=p.paid+1;
    if(p.paid>=p.months||p.alerted===n||due(p.start,n)>=today)continue;
    if(await send('Payment overdue',`${p.vehicle}: payment ${n} was due ${due(p.start,n)}`))await d.ref.update({alerted:n});
  }
  res.status(200).json({ok:true,newApplications:fresh.length});
}
