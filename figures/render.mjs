/** Render only aggregate labels and intervals. This script never reads private messages. */
import {readFileSync, writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const rows=JSON.parse(readFileSync(new URL('../data/rounds.json',import.meta.url),'utf8'));
assert.equal(rows.length,3);
const guide=JSON.parse(readFileSync(new URL('../data/guide.json',import.meta.url),'utf8'));
assert.equal(guide.opened_after_reply,rows.at(-1).round);
assert.equal(guide.notice_meaning,'page_reported_possible_ai_assistance_on_case');
assert.equal(guide.notice_observed,true);
assert.equal(guide.effect_on_routing,null);
const strings={
  en:{
    tag:'ONE SUPPORT THREAD', question:'Can a parent verify the handoff?',
    cols:['Exchange','Reply time','Human review','Product referral'],
    names:['Feature idea','Human review','Routing question'], suffix:' s',
    labels:{not_reported:'Not addressed',unconfirmed:'Unconfirmed',declined:'Declined',confirmed:'Confirmed'},
    note:'Each reply disclosed AI assistance. Timing alone cannot identify who was involved.',
    after:'AFTER REPLY 3', event:'The assistant opened the email link.',
    detail:'The page reported possible AI use on the case. Any effect on routing is unknown.'
  },
  ru:{
    tag:'ОДНА ПЕРЕПИСКА С ПОДДЕРЖКОЙ',question:'Что удалось подтвердить?',
    cols:['Запрос','Интервал','Рассмотрел человек','Передали команде'],
    names:['Новая функция','Участие сотрудника','Путь к специалисту'],suffix:' с',
    labels:{not_reported:'Нет сведений',unconfirmed:'Не подтверждено',declined:'Отказ',confirmed:'Подтверждено'},
    note:'Все три ответа содержат отметку об участии ИИ. Скорость ответа не определяет авторство.',
    after:'ПОСЛЕ ТРЕТЬЕГО ОТВЕТА', event:'Ассистент открыл ссылку из письма.',
    detail:'Страница сообщила о возможном участии ИИ в обращении. Последствия неизвестны.'
  }
};
assert.ok(rows.every(r=>r.ai_assistance_disclosed));
for (const [lang,t] of Object.entries(strings)){
 const out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1030 496" width="1030" height="496" role="img" aria-labelledby="title desc">',
 '<title id="title">'+t.question+'</title><desc id="desc">'+t.note+' '+t.after+'. '+t.event+' '+t.detail+'</desc>',
 '<rect width="1030" height="496" rx="22" fill="#102438"/>',
 '<g font-family="Segoe UI,Arial,sans-serif">'];
 const label=(x,y,v,size,fill,weight=400)=>out.push('<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-weight="'+weight+'">'+v+'</text>');
 const rule=y=>out.push('<path d="M36 '+y+'H994" stroke="#365064"/>');
 const col=[39,323,493,765];
 label(39,37,t.tag,16,'#6fddca',700);
 label(37,85,t.question,36,'#ffffff',700);
 t.cols.forEach((c,i)=>label(col[i],131,c,19,'#bdd4e6',600));
 rule(146);
 rows.forEach((r,i)=>{
  const d=r.reply_offset_s-r.request_offset_s;
  assert.ok(Number.isSafeInteger(d)&&d>0);
  const y=182+i*56;
  label(col[0],y,t.names[i],21,'#f5faff',600);
  label(col[1],y,d+t.suffix,22,'#82e0cf',700);
  [r.human_review,r.product_referral].forEach((k,j)=>{
   assert.ok(Object.hasOwn(t.labels,k));
   label(col[2+j],y,t.labels[k],20,({not_reported:'#bdd4e6',unconfirmed:'#ffdc92',confirmed:'#82e0cf',declined:'#ffb3b3'})[k],500);
  });
  rule(y+19);
 });
 label(39,350,t.note,18,'#c1d9ec');
 out.push('<path d="M0 376H1030V474Q1030 496 1008 496H22Q0 496 0 474Z" fill="#19364b"/>');
 label(39,411,t.after,16,'#6fddca',700);
 label(39,445,t.event,24,'#ffffff',700);
 label(39,474,t.detail,18,'#e1f1fa');
 out.push('</g></svg>');
 const target=new URL('./summary.'+lang+'.svg',import.meta.url);
 const data=out.join('\n')+'\n';
 if(process.argv.includes('--check')) assert.equal(readFileSync(target,'utf8'),data);
 else writeFileSync(target,data);
}
