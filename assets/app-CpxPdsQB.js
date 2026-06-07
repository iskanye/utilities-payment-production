import{n as e,r as t,t as n}from"./toast-CsVjVebZ.js";var r=[`bills`,`admin`];function i(){let e=window.location.hash.slice(1),t=r.includes(e)?e:`bills`;r.forEach(e=>{let n=document.querySelector(`#page-${e}`);n&&(n.hidden=e!==t)}),document.querySelectorAll(`.nav-link`).forEach(e=>{let n=e.getAttribute(`href`)?.slice(1);e.classList.toggle(`nav-link--active`,n===t)})}function a(){window.location.hash||(window.location.hash=`#bills`),i(),window.addEventListener(`hashchange`,i)}function o(){return localStorage.getItem(`utilities_token`)}function s(e){e?localStorage.setItem(`utilities_token`,e):localStorage.removeItem(`utilities_token`),l()}function c(){return o()?!0:(window.location.href=`/`,!1)}function l(){let e=o(),t=document.querySelector(`#authStatusText`),n=document.querySelector(`#logoutBtn`);!t||!n||(e?(t.textContent=`авторизован`,t.classList.remove(`auth-status__text--unauthorized`),t.classList.add(`auth-status__text--authorized`),n.disabled=!1):(t.textContent=`не авторизован`,t.classList.remove(`auth-status__text--authorized`),t.classList.add(`auth-status__text--unauthorized`),n.disabled=!0))}function u(){l(),document.querySelector(`#logoutBtn`)?.addEventListener(`click`,async()=>{if(o()){try{await t(`/users/logout`,{method:`POST`,body:{}},!0)}catch(e){console.warn(`Ошибка выхода:`,e.message)}s(null),window.location.href=`/`}})}function d(e,t){let n=document.querySelector(`#${e}`);if(n){if(!t||t.length===0){n.innerHTML=`<p class="hint">Нет данных.</p>`;return}n.innerHTML=`
        <table>
            <thead>
                <tr>
                    <th>ID</th><th>Адрес</th><th>Сумма</th>
                    <th>ID пользователя</th><th>До даты</th>
                </tr>
            </thead>
            <tbody>${t.map(e=>`
        <tr>
            <td>${e.ID??e.id??``}</td>
            <td>${e.Address??e.address??``}</td>
            <td>${e.Amount??e.amount??``}</td>
            <td>${e.UserID??e.user_id??``}</td>
            <td>${e.DueDate??e.due_date??``}</td>
        </tr>
    `).join(``)}</tbody>
        </table>
    `}}function f(e,t){let n=document.querySelector(`#${e}`);if(n){if(!t||t.length===0){n.innerHTML=`<p class="hint">Нет данных.</p>`;return}n.innerHTML=`
        <table>
            <thead>
                <tr><th>ID</th><th>Email</th><th>Админ</th></tr>
            </thead>
            <tbody>${t.map(e=>`
        <tr>
            <td>${e.ID??e.id??``}</td>
            <td>${e.Email??e.email??``}</td>
            <td>${e.IsAdmin??e.is_admin?`Да`:`Нет`}</td>
        </tr>
    `).join(``)}</tbody>
        </table>
    `}}document.addEventListener(`DOMContentLoaded`,()=>{if(!c())return;a(),u();let r=e=>{let t=document.querySelector(`#${e}`);t&&(t.innerHTML=``)},i=async()=>{let e=await t(`/bills`,{},!0);d(`billsList`,Array.isArray(e.bills)?e.bills:[e.bills])};document.querySelector(`#loadBillsBtn`)?.addEventListener(`click`,async()=>{r(`singleBill`);try{await i()}catch(e){n(`Ошибка загрузки счетов: `+e.message)}}),document.querySelector(`#getBillForm`)?.addEventListener(`submit`,async e=>{e.preventDefault();let r=e.target.id.value;try{let e=await t(`/bills/${r}`,{},!0);d(`singleBill`,Array.isArray(e)?e:[e])}catch(e){n(`Ошибка получения счёта: `+e.message)}}),document.querySelector(`#payBillForm`)?.addEventListener(`submit`,async a=>{a.preventDefault();let o=Number(a.target.id.value);try{await t(`/bills/pay`,{method:`POST`,body:{id:o}},!0),e(`Счёт оплачен`),r(`singleBill`);try{await i()}catch(e){n(`Ошибка обновления счетов: `+e.message)}}catch(e){n(`Ошибка оплаты: `+e.message)}}),document.querySelector(`#createBillForm`)?.addEventListener(`submit`,async r=>{r.preventDefault();let{address:i,amount:a,user_id:o}=r.target;try{let n=await t(`/admin/bills`,{method:`POST`,body:{address:i.value.trim(),amount:Number(a.value),user_id:Number(o.value)}},!0);e(`Счёт создан. ID: `+(n.id??n.ID??`неизвестен`))}catch(e){n(`Ошибка создания счёта: `+e.message)}}),document.querySelector(`#loadUsersBtn`)?.addEventListener(`click`,async()=>{try{let e=await t(`/admin/users`,{},!0);f(`usersList`,Array.isArray(e)?e:[e])}catch(e){n(`Ошибка загрузки пользователей: `+e.message)}})});