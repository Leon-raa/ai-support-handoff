/** Offline consistency check. Assessments are manual. Does not access a mailbox. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync(new URL('./data/rounds.json', import.meta.url), 'utf8'));
const lang = process.argv.includes('--ru') ? 'ru' : 'en';
const ru = lang === 'ru';
assert.ok(Array.isArray(rows) && rows.length);
let previous = -1;
const states = new Set(['confirmed', 'declined', 'unconfirmed', 'not_reported']);
const text = {
  confirmed: 'подтверждено', declined: 'прямой отказ',
  unconfirmed: 'нет подтверждения', not_reported: 'не указано'
};
const status = (s) => ru ? text[s] : s.replaceAll('_', ' ');
console.log(ru ? '| Обмен | Интервал | Рассмотрение человеком | Передача команде |' :
                 '| Exchange | Interval | Human review | Product referral |');
console.log('|---|---:|---|---|');
for (const [i, row] of rows.entries()) {
  const {round, request_offset_s: start, reply_offset_s: end, human_review, product_referral} = row;
  assert.equal(round, i + 1);
  assert.ok(Number.isSafeInteger(start) && Number.isSafeInteger(end) && start >= 0);
  assert.ok(start >= previous && end >= start);
  if (i === 0) assert.equal(start, 0);
  for (const k of ['en', 'ru']) for (const f of ['title', 'request', 'reply']) {
    assert.ok(typeof row[k][f] === 'string' && row[k][f].trim().length);
  }
  assert.ok(states.has(human_review) && states.has(product_referral));
  assert.equal(typeof row.ai_assistance_disclosed, 'boolean');
  previous = end;
  console.log('| '+round+'. '+row[lang].title+' | '+(end-start)+(ru?' с':' s')+' | '+status(human_review)+' | '+status(product_referral)+' |');
}
const ai = rows.filter(r => r.ai_assistance_disclosed).length;
console.log(ru ? '\nПометка об участии ИИ в ответах — '+ai+' из '+rows.length+'.' :
                '\nReplies disclosing AI assistance — '+ai+' of '+rows.length+'.');
console.log(ru ? 'Расчёт по внесённым данным. Время ответа не определяет его автора.' :
                'Calculated from the supplied records. Timing cannot identify an author.');

const guide = JSON.parse(readFileSync(new URL('./data/guide.json', import.meta.url),'utf8'));
assert.equal(guide.source_reply,rows.at(-1).round);
assert.equal(guide.opened_after_reply,rows.at(-1).round);
assert.equal(guide.elapsed_seconds_after_reply,null);
assert.equal(guide.public_address,'https://help.openai.com/en/ai-agent-identification');
assert.equal(guide.notice_observed,true);
assert.equal(guide.notice_meaning,'page_reported_possible_ai_assistance_on_case');
assert.equal(guide.correction_button_observed,true);
assert.equal(guide.correction_button_pressed,false);
assert.equal(guide.additional_support_messages_in_test,0);
assert.equal(guide.internal_record_verified,false);
assert.equal(guide.separate_public_address_check.same_session_comparison,false);
assert.equal(guide.separate_public_address_check.result,'link_unavailable_use_support_conversation_or_email');
for (const k of ['prior_flag_state','effect_on_routing','effect_on_priority','effect_on_human_review']) {
  assert.equal(guide[k],null);
}
for (const locale of ['en','ru']) {
  const doc = readFileSync(new URL(locale==='ru'?'./README.ru.md':'./README.md',import.meta.url),'utf8');
  const stamp = n => Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  for (const row of rows) {
    const a=row.request_offset_s, b=row.reply_offset_s;
    const expected='| '+stamp(a)+' | '+stamp(b)+' | '+(b-a)+(locale==='ru'?' с':' s')+' |';
    assert.ok(doc.includes(expected),'Missing interval in '+locale+' report: '+expected);
  }
  assert.ok(doc.includes('('+guide.public_address+')'));
}
console.log(ru ? 'Переход записан после ответа №'+guide.opened_after_reply+'. Влияние на обработку неизвестно.' :
                 'The visit is recorded after reply '+guide.opened_after_reply+'. Its effect on case handling is unknown.');
