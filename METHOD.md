# Evidence rules / Методика проверки

[English report](README.md) · [Отчёт по-русски](README.ru.md)

## Scope / Границы наблюдения

One parent directed three exchanges in one email conversation. We defined the criteria after the first two replies and before sending the third request. The dataset is a redacted description of that observation, with no control group. It cannot measure whether AI-written prompts outperform messages written by a person. There was no access to internal logs or model identities.

Родитель определял цель каждого из трёх писем в рамках одного обращения. Критерии были записаны после первых двух ответов, до отправки третьего письма. Контрольной группы нет. Нельзя оценить, лучше ли письмо, составленное ИИ, чем текст, написанный человеком. Внутренние журналы и названия моделей нам неизвестны.

## Labels / Значения полей

The two fields are assessed independently. For `human_review`, look for explicit evidence of a completed human review. For `product_referral`, look for confirmation that the proposal reached the relevant product team. A promise to forward it or a ticket identifier alone cannot establish delivery.

Два поля оцениваются отдельно. Для `human_review` требуется явное подтверждение рассмотрения сотрудником. Для `product_referral` требуется подтверждение передачи предложения команде продукта. Номер обращения, обещание передать или будущая очередь сами по себе не подтверждают выполненное действие.

| Value | English | Русский |
|---|---|---|
| `confirmed` | Explicitly reported as completed | Поддержка прямо сообщила о выполненном действии |
| `declined` | Explicit refusal of that specific action | Прямой отказ в запрошенном действии |
| `unconfirmed` | Discussed, but the outcome could not be verified | Вопрос затронут, результат не подтверждён |
| `not_reported` | Reply did not address the status | Ответ не сообщал об этом статусе |

The second reply concerned connecting a particular employee. That is insufficient to classify a request for **any** reviewer as declined. AI disclosures are recorded separately from both outcomes.

Во втором ответе говорится о конкретном сотруднике. Этого недостаточно, чтобы установить отказ в рассмотрении обращения **любым** специалистом. Отметка об участии ИИ учитывается отдельно.

## Reproducibility / Воспроизводимость

The sender’s mailbox timestamps were converted to whole seconds from the first message. Subtract the outgoing offset from the reply offset. The intervals are 46 − 0 = 46 s, 300 − 258 = 42 s and 2184 − 2147 = 37 s. These include any mail delivery delays. The script recalculates the intervals and validates labels. It cannot authenticate the original messages or judge their meaning.

Метки времени из почтового ящика пересчитаны в секунды от первого отправленного письма. Интервалы составляют 46 − 0 = 46 с, 300 − 258 = 42 с и 2184 − 2147 = 37 с. В них входит время доставки. Скрипт проверяет расчёт и допустимые значения полей. Он не устанавливает подлинность писем и не оценивает их смысл.

## Final email / Последнее письмо

The third request explicitly accepted any available staff member and asked where to send a proposal if the assistant could not route it. The reply described an alternative feedback route. The inability to log a request **with confirmation** leaves open the possibility of internal routing without a receipt. The third reply therefore scores as unconfirmed for both outcomes. We stopped the email test at this point. We did not initiate duplicate cases or run an automated contact campaign.

В третьем письме мы прямо уточнили, что подойдёт любой доступный сотрудник, и спросили об альтернативном способе подачи предложения. Ответ назвал канал обратной связи. Невозможность зарегистрировать запрос **с подтверждением передачи** оставляет открытым вопрос о передаче без уведомления. Поэтому по обоим критериям результат остался неподтверждённым. На этом мы завершили почтовую часть эксперимента. Дубликаты обращений не создавали, автоматическую рассылку не запускали.

## After the replies / После ответов

The parent asked the assistant to follow the link in the HTML footer of reply three. The visible notice described a case marked for possible AI assistance. We recorded the screen text and left the button untouched. The [English report](README.md#what-did-the-link-do) quotes the notice. The [Russian report](README.ru.md) translates it. There is no public copy of the private link or raw correspondence.

A separate check of the [Help Center address](https://help.openai.com/en/ai-agent-identification) without case parameters returned an unavailable-link message. Both the request context and the URL differed. We did not inspect how the service implements the notice or attempt to alter the case. A page message cannot establish the previous state of a record, its persistence or its effect on later decisions.

The [observation record](data/guide.json) uses null for unknown values. Only the order of the visit relative to the replies is recorded. No time for the visit was inferred. The local checker validates that order against the published timeline. It cannot independently confirm the private event. The visit is a separate observation, outside the three response intervals.

После получения всех ответов по просьбе родителя ассистент открыл ссылку из HTML-версии третьего ответа. На странице появилось уведомление об отметке о возможном участии ИИ. Мы зафиксировали текст, кнопку не нажимали. В английском отчёте приведён оригинал, в русском — перевод. Исходные письма и персональная ссылка не опубликованы.

Отдельная проверка адреса без параметров обращения показала сообщение о недоступности ссылки. Различались и адрес, и способ просмотра. Устройство сервиса мы не исследовали, менять обращение не пытались. Сообщение на странице не позволяет установить прежнее состояние записи, срок её хранения и влияние на дальнейшие решения.

В [описании наблюдения](data/guide.json) неизвестные значения обозначены как null. Зафиксирована последовательность событий. Точное время перехода не восстанавливали. Программа проверяет согласованность записи с хронологией. Она не подтверждает подлинность частного события. Переход учитывается отдельно и не входит ни в один из трёх интервалов.

## Privacy / Конфиденциальность

The email dataset contains only paraphrases, relative times and annotated outcomes. Do not commit raw emails, screenshots, signatures, identifiers, private links or personal information. A public repository may still identify its owner.

В данных переписки есть только пересказ, относительное время и оценка результата. Не добавляйте письма, снимки экрана переписки, подписи, идентификаторы, личные ссылки или персональные данные. Публичный профиль владельца репозитория может раскрывать его личность.

[OpenAI Support contact process](https://help.openai.com/en/articles/6614161-how-can-i-contact-support) · [Support communication guidance](https://help.openai.com/en/articles/10082939-communicating-with-openai-support)
