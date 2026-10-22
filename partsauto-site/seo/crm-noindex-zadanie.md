Задание для сессии, которая ведёт CRM (razbor-admin, crm.razbor-vykup.ru): закрыть CRM от индексации поисковиками

Контекст: поддомен https://crm.razbor-vykup.ru (служебная CRM, ею пользуются только менеджеры) попал в индекс Яндекса (виден по запросу site:crm.razbor-vykup.ru). Нужно, чтобы поисковики его не индексировали. Основной сайт razbor-vykup.ru и его конфиг (`/etc/nginx/sites-enabled/razbor-vykup`) не трогать.

Что сделать (конфиг `/etc/nginx/sites-enabled/razbor-crm`, блок HTTPS `listen 443`, `server_name crm.razbor-vykup.ru`):
1. Сделать копию конфига перед правкой (как раньше, с датой в имени).
2. Добавить в HTTPS-блок рядом с остальными заголовками: `add_header X-Robots-Tag "noindex, nofollow, noarchive" always;`
3. nginx не наследует `add_header` из сервера в location, где есть свои `add_header`. Поэтому тот же заголовок добавить в `location /uploads/` (там уже перечислены свои заголовки).
4. Проверить `nginx -t`, затем `systemctl reload nginx` (не restart).
5. Проверить заголовок командой `curl -sI https://crm.razbor-vykup.ru/`, `.../login`, `.../uploads/<любой существующий файл>`, а также ответ 404: везде должен быть `x-robots-tag: noindex, nofollow, noarchive`. Убедиться, что CRM по-прежнему работает (вход, API, картинки).
6. В `robots.txt` CRM запрет `Disallow: /` пока НЕ добавлять: если закрыть обход, Яндекс не прочитает `noindex` и страницы дольше останутся в индексе. Запрет можно добавить через 3–4 недели, когда `site:crm.razbor-vykup.ru` в Яндексе покажет 0 страниц (напомнить Владимиру).
7. Записать изменение в свою документацию/память по CRM (дата, что за заголовок и зачем).

Отчёт Владимиру: что изменено, результат проверок curl, путь к резервной копии.
