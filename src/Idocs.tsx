import {useEffect,useState} from 'react';
import {LogOut} from 'lucide-react';
import BankNavigation from './BankNavigation';
import {api,catalog} from './api';
import './idocs.css';

const packages=[
 {title:'Я никогда не пользовался IDocs',category:'Новый пользователь',description:'Для клиентов Банка, впервые регистрирующихся в сервисе по рекомендации Банка.',price:'1 месяц бесплатно',terms:['До 100 входящих и 100 исходящих трансграничных электронных документов.','Льготный период начинается с даты регистрации в сервисе.','Предложение действует до окончания месяца или исчерпания лимита документов — в зависимости от того, что наступит раньше.']},
 {title:'У меня есть регистрация, но я ещё не начал обмен',category:'Зарегистрированный пользователь, не начавший обмен',description:'Для клиентов Банка, которые уже зарегистрированы в сервисе, но ещё не обменивались трансграничными электронными документами.',price:'1 месяц бесплатно',terms:['До 100 входящих и 100 исходящих трансграничных электронных документов.','Льготный период начинается с даты активации специального предложения.','Предложение действует до окончания месяца или исчерпания лимита документов — в зависимости от того, что наступит раньше.']},
 {title:'Уже пользовался IDocs',category:'Нерегулярный пользователь',description:'Для клиентов Банка, которые зарегистрированы и уже обменивались трансграничными электронными документами, но используют сервис нерегулярно.',price:'Специальный тариф',terms:['1 500 ₸ за каждый исходящий трансграничный электронный документ.','500 ₸ за каждый входящий трансграничный электронный документ.','НДС не облагается.']},
];

export default function Idocs(){
 const [url,setUrl]=useState(''),[error,setError]=useState('');
 useEffect(()=>{void (async()=>{try{await api.session();const service=(await catalog.list()).find(s=>s.id==='S01');if(!service?.connectUrl?.startsWith('https://'))throw new Error('Ссылка партнёра временно недоступна.');setUrl(service.connectUrl);}catch(e){setError(e instanceof Error?e.message:'Не удалось загрузить предложение.');}})()},[]);
 async function logout(){try{await api.logout();location.assign('/login/ru.html');}catch{setError('Не удалось завершить сессию. Повторите попытку.');}}
 return <div className="app-shell">
  <header className="app-header"><a className="brand" href="/panel" aria-label="VTB Business"><img src="/reference/ru/img/new/logo.png" alt="VTB"/><span>БИЗНЕС</span></a><div className="header-right"><span className="user-avatar">К</span><span className="username">klim</span><button className="logout" onClick={logout} aria-label="Выйти"><LogOut size={19}/></button></div></header>
  <main className="main-content idocs-page"><BankNavigation current="panel"/>
   <a className="idocs-back" href="/panel">Все партнёрские сервисы</a>
   <section className="idocs-intro"><span>IDocs · Электронный документооборот с Российской Федерацией</span><h1>Выберите свой пакет IDocs</h1><p>Льготные условия для клиентов VTB Kazakhstan. Выберите вариант, который соответствует вашему опыту использования сервиса.</p></section>
   {error&&<p role="alert">{error}</p>}
   <div className="idocs-packages">{packages.map(p=><article className="idocs-package" key={p.category}><p className="idocs-category">{p.category}</p><h2>{p.title}</h2><p className="idocs-description">{p.description}</p><h3>{p.price}</h3><ul>{p.terms.map(t=><li key={t}>{t}</li>)}</ul>{url?<a className="idocs-connect" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Подключить: ${p.category}`}>Подключить</a>:<button className="idocs-connect" disabled>{error?'Недоступно':'Загрузка…'}</button>}<small>Переход на сайт партнёра</small></article>)}</div>
   <section className="idocs-conditions"><h2>Общие условия</h2><p>Предложение предоставляется после подтверждения права клиента Банка на льготные условия. Льготы не суммируются с другими скидками, акциями и специальными предложениями партнёра, если иное не согласовано сторонами письменно.</p><p>После завершения льготного периода действуют тарифы партнёра. Оплата производится на портале партнёра. Условия предоставления сервиса и активацию предложения подтверждает IDocs.</p></section>
  </main>
 </div>;
}
