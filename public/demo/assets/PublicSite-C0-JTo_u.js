import{r as e,t}from"./jsx-runtime-DM8jjn2R.js";import{A as n,C as r,E as i,F as a,H as o,I as s,K as c,L as l,O as u,R as d,S as f,T as p,W as m,_ as h,a as g,b as _,c as v,d as y,f as b,i as x,j as S,k as C,l as w,m as T,n as E,o as D,p as O,r as k,s as A,t as j,u as M,v as N,w as P,x as F,y as I,z as L}from"./birthDate-dNiB2-CC.js";import{t as R}from"./supabase-C4MhMhMq.js";var z=e();function ee(e,t=new Date){return e.filter(e=>[`pending`,`confirmed`].includes(e.status)?new Date(`${e.appointment_date}T${String(e.start_time).slice(0,5)}:00`).getTime()>t.getTime():!1).sort((e,t)=>`${e.appointment_date}${e.start_time}`.localeCompare(`${t.appointment_date}${t.start_time}`))[0]??null}var B=`https://agendamentosmiriansilva.com.br/`,V=`indicacao`,H=`mirian-pending-referral-code`;function U(e){let t=(e??``).trim().toUpperCase().replace(/[^A-Z0-9]/g,``);return t.length>=6&&t.length<=32?t:``}function te(){if(typeof window>`u`)return null;try{let e=new URL(window.location.href),t=U(e.searchParams.get(V));return t?(window.localStorage.setItem(H,t),e.searchParams.delete(V),window.history.replaceState({},document.title,`${e.pathname}${e.search}${e.hash}`),t):U(window.localStorage.getItem(`mirian-pending-referral-code`))||null}catch(e){return console.warn(`Não foi possível guardar o código de indicação:`,e),null}}function ne(){let[e,t]=z.useState(te),n=z.useRef(e),r=z.useRef(0),i=z.useRef(null),[a,o]=z.useState(null),[s,c]=z.useState(``),[l,u]=z.useState(null),[d,f]=z.useState([]),[p,m]=z.useState(null),[h,g]=z.useState([]),[_,v]=z.useState(!1),[,y]=z.useState(!0),[b,x]=z.useState(!1),[S,C]=z.useState(!1),[w,T]=z.useState(`profile`),[E,D]=z.useState(!0),[,O]=z.useState(!1);return{activeReferrals:h,clientAccountSection:w,clientAppointments:d,clientAuthRequestIdRef:r,clientAuthUserIdRef:i,clientHomeActive:E,clientProfile:l,clientUserEmail:s,clientUserId:a,isLoadingClientAccount:b,isLoadingReferralSummary:_,pendingReferralCode:e,pendingReferralCodeRef:n,referralSummary:p,setActiveReferrals:g,setClientAccountSection:T,setClientAppointments:f,setClientHomeActive:D,setClientProfile:u,setClientUserEmail:c,setClientUserId:o,setFocusClientAppointments:O,setIsCheckingClientSession:y,setIsLoadingClientAccount:x,setIsLoadingReferralSummary:v,setPendingReferralCode:t,setReferralSummary:m,setShowClientAccount:C,showClientAccount:S}}function re(e){let{clientAppointments:t,clientProfile:n,clientUserId:r}=e,i=typeof window<`u`&&window.location.pathname===`/client/reminder`?new URLSearchParams(window.location.search).get(`appointment_id`):null,a=typeof window<`u`&&new URLSearchParams(window.location.search).get(`mock`)===`1`,o=i?t.find(e=>e.id===i)??null:null;return{closeReminderModal:function(){window.history.back()},mockReminder:a,nextClientAppointment:z.useMemo(()=>ee(t),[t]),reminderAppointment:o,shouldShowReminderModal:a||!!(i&&r&&n&&o)}}function W(e,t,r,i,a,s,l){let u=S(e,r,a,l),d=n(t),f=r.filter(t=>t.date===e&&t.id!==l&&t.status!==`cancelled`&&t.status!==`no-show`).map(e=>{let t=c(e.startTime);return{start:t,end:t+n(e.durationMinutes)}}),p=i.filter(t=>t.date===e).map(e=>({start:c(e.startTime),end:c(e.endTime)}));return u.allStarts.filter(e=>{if(!C(e,t,u,s))return!1;let n=e+d;return!f.some(t=>o(e,n,t.start,t.end))&&!p.some(t=>o(e,n,t.start,t.end))})}function ie(){let[e,t]=z.useState(1),[n,r]=z.useState(``),[i,o]=z.useState(``),[s,c]=z.useState(``),[l,u]=z.useState(``),[f,p]=z.useState(``),[m,h]=z.useState(``),[g,_]=z.useState([]),[v,y]=z.useState([]),[b,x]=z.useState([]),[S,C]=z.useState(!0),[w,T]=z.useState(!1),[E,D]=z.useState(a),[O,k]=z.useState(null),[A,j]=z.useState(!1),[M,N]=z.useState(()=>d(new Date)),[P,F]=z.useState(!0),[I,L]=z.useState(()=>{let e=new Date;return new Date(e.getFullYear(),e.getMonth(),1)});return{appointments:g,bookingError:m,bookingStep:e,calendarMonth:I,clientName:n,clientPhone:i,editingClientAppointment:O,isCancellingClientAppointment:A,isConfirmingBooking:w,isLoadingAppointments:S,scheduleBlocks:v,scheduleTimeOverrides:b,selectedDate:l,selectedService:s,selectedTime:f,services:E,setAppointments:_,setBookingError:h,setBookingStep:t,setCalendarMonth:L,setClientName:r,setClientPhone:o,setEditingClientAppointment:k,setIsCancellingClientAppointment:j,setIsConfirmingBooking:T,setIsLoadingAppointments:C,setScheduleBlocks:y,setScheduleTimeOverrides:x,setSelectedDate:u,setSelectedService:c,setSelectedTime:p,setServices:D,setShowMonthCalendar:F,setWeekReferenceDate:N,showMonthCalendar:P,weekReferenceDate:M}}function G(){let[e,t]=z.useState([]),[n,r]=z.useState(``),[i,a]=z.useState(``),[o,s]=z.useState([]),[c,l]=z.useState(()=>new Date(new Date().getFullYear(),new Date().getMonth(),1)),[u,d]=z.useState(!1),[f,p]=z.useState(!1),[m,h]=z.useState(``),[g,_]=z.useState(``),[v,y]=z.useState([]);return{clientWaitlistDate:i,clientWaitlistError:g,clientWaitlistLoading:u,clientWaitlistMessage:m,clientWaitlistMonth:c,clientWaitlistRequests:e,clientWaitlistSaving:f,clientWaitlistServiceId:n,clientWaitlistServices:v,clientWaitlistTimes:o,setClientWaitlistDate:a,setClientWaitlistTimes:s,setClientWaitlistError:_,setClientWaitlistLoading:d,setClientWaitlistMessage:h,setClientWaitlistMonth:l,setClientWaitlistRequests:t,setClientWaitlistSaving:p,setClientWaitlistServiceId:r,setClientWaitlistServices:y}}function ae(e){let{selectedDate:t,setAppointments:n,setBookingError:r,setClientWaitlistServices:i,setIsLoadingAppointments:a,setScheduleBlocks:o,setScheduleTimeOverrides:s,setServices:c}=e;z.useEffect(()=>{(async function(){let{data:e,error:t}=await R.from(`services`).select(`id, name, description, duration_minutes, price_cents, display_order`).eq(`is_active`,!0).order(`price_cents`,{ascending:!1}).order(`name`,{ascending:!0});!t&&e?.length&&(i(e.map(e=>({id:Number(e.id),name:e.name}))),c(e.map(e=>({name:e.name,description:e.description??``,duration:L(e.duration_minutes),durationMinutes:e.duration_minutes,price:l(e.price_cents),priceCents:e.price_cents}))))})()},[i,c]),z.useEffect(()=>{let e=!1;async function t(){e||a(!0);let t=d(new Date),[{data:i,error:c},{data:l,error:u},{data:f,error:p}]=await Promise.all([_((e,n)=>R.from(`occupied_appointments`).select(`id, appointment_date, start_time, duration_minutes, status`).gte(`appointment_date`,t).neq(`status`,`cancelled`).order(`id`).range(e,n)),_((e,n)=>R.from(`client_schedule_blocks`).select(`id, block_date, start_time, end_time`).gte(`block_date`,t).order(`id`).range(e,n)),_((e,n)=>R.from(`schedule_time_overrides`).select(`id, override_date, start_time, is_available, created_at, updated_at`).gte(`override_date`,t).order(`id`).range(e,n))]);if(p&&console.warn(`Exceções de horário ainda não disponíveis:`,p),c||u){console.error(`Erro ao carregar horários:`,c||u),r(`Não foi possível carregar os horários ocupados. Atualize a página e tente novamente.`),a(!1);return}let m=(i??[]).map(e=>({id:e.id,clientName:``,clientPhone:``,clientEmail:``,serviceName:``,date:e.appointment_date,startTime:String(e.start_time).slice(0,5),durationMinutes:e.duration_minutes,status:e.status})),h=(l??[]).map(e=>({id:e.id,date:e.block_date,startTime:String(e.start_time).slice(0,5),endTime:String(e.end_time).slice(0,5),reason:``})),g=(f??[]).map(e=>({id:e.id,override_date:e.override_date,start_time:String(e.start_time).slice(0,5),is_available:!!e.is_available,created_at:e.created_at,updated_at:e.updated_at}));n(m),o(h),s(g),e=!0,a(!1)}t();let i=()=>{document.visibilityState===`visible`&&t()},c=window.setInterval(i,6e4);window.addEventListener(`focus`,i);let l=R.channel(`public-appointments-updates`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`appointments`},()=>{t()}).subscribe(),u=R.channel(`public-schedule-time-overrides-updates`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`schedule_time_overrides`},()=>{t()}).subscribe();return()=>{R.removeChannel(l),R.removeChannel(u),window.clearInterval(c),window.removeEventListener(`focus`,i)}},[n,r,a,o,s]);let u=d(new Date);return z.useEffect(()=>{if(!t)return;let e=!1;return async function(){let[{data:r,error:i},{data:a,error:c},{data:l,error:u}]=await Promise.all([R.from(`occupied_appointments`).select(`id, appointment_date, start_time, duration_minutes, status`).eq(`appointment_date`,t).neq(`status`,`cancelled`),R.from(`client_schedule_blocks`).select(`id, block_date, start_time, end_time`).eq(`block_date`,t),R.from(`schedule_time_overrides`).select(`id, override_date, start_time, is_available, created_at, updated_at`).eq(`override_date`,t)]);if(e||i||c||u)return;let d=(r??[]).map(e=>({id:e.id,clientName:``,clientPhone:``,clientEmail:``,serviceName:``,date:e.appointment_date,startTime:String(e.start_time).slice(0,5),durationMinutes:e.duration_minutes,status:e.status})),f=(a??[]).map(e=>({id:e.id,date:e.block_date,startTime:String(e.start_time).slice(0,5),endTime:String(e.end_time).slice(0,5),reason:``})),p=(l??[]).map(e=>({id:e.id,override_date:e.override_date,start_time:String(e.start_time).slice(0,5),is_available:!!e.is_available,created_at:e.created_at,updated_at:e.updated_at}));n(e=>[...e.filter(e=>e.date!==t),...d]),o(e=>[...e.filter(e=>e.date!==t),...f]),s(e=>[...e.filter(e=>e.override_date!==t),...p])}(),()=>{e=!0}},[t,n,o,s]),{today:u}}function oe(e){let{appointments:t,calendarMonth:n,editingClientAppointment:r,referralSummary:i,scheduleBlocks:a,scheduleTimeOverrides:o,selectedDate:s,selectedService:c,services:u,setBookingError:f,setCalendarMonth:p,setSelectedDate:g,setSelectedTime:_,setShowMonthCalendar:v,setWeekReferenceDate:y,today:x,weekReferenceDate:S}=e,C=u.find(e=>e.name===c)??(r&&r.service_name===c?{name:r.service_name,description:``,duration:L(r.duration_minutes),durationMinutes:r.duration_minutes,price:l(r.price_cents??0),priceCents:r.price_cents??0}:void 0),w=!!(i&&(i.reward_status===`available`||i.reward_status===`reserved`&&i.discounted_appointment_id===r?.id)),E=C?Math.round(C.priceCents*(100-(i?.discount_percent??30))/100):null,D=z.useMemo(()=>h(S),[S]);function O(e,t){if(e!==x)return!1;let n=new Date;return t<=n.getHours()*60+n.getMinutes()}return{availableTimes:z.useMemo(()=>!C||!s?[]:function(e,n){return!e||b(e)?[]:W(e,n,t,a,o,C?.name,r?.id).filter(t=>!O(e,t)).map(m)}(s,C.durationMinutes),[t,a,o,s,C,r]),getMonthCalendarCells:function(){let e=n.getFullYear(),t=n.getMonth(),r=new Date(e,t,1),i=new Date(e,t+1,0).getDate(),a=r.getDay();return[...Array.from({length:a},()=>null),...Array.from({length:i},(n,r)=>{let i=new Date(e,t,r+1);return d(i)})]},moveBookingWeek:function(e){let t=I(N(S)),n=d(T(t,e*7));y(n);let r=h(n).find(e=>e>=x);r&&(g(r),_(``),f(``))},moveCalendarMonth:function(e){p(t=>new Date(t.getFullYear(),t.getMonth()+e,1))},openMonthCalendar:function(){let e=N(s||S||x);p(new Date(e.getFullYear(),e.getMonth(),1)),v(e=>!e)},referralDiscountAppliesToCurrentBooking:w,selectBookingDate:function(e){e<x||b(e)||(g(e),y(e),_(``),f(``),v(!0))},selectedServiceDiscountedPriceCents:E,selectedServiceInformation:C,visibleWeekDates:D}}var se=`Este horário não está mais disponível. Escolha outro horário.`;function ce(e){if(typeof e!=`object`||!e)return!1;let{code:t,message:n}=e;if(t===`23P01`)return!0;if(typeof n!=`string`)return!1;let r=n.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase();return/horario.*(indisponivel|invalido|ocupado|bloqueado|reservado|limite|ultrapassar|nao permitido|fora da agenda)/.test(r)||/servico nao permitido as 13:00/.test(r)}function le(){let[e,t]=z.useState(!1),[n,r]=z.useState(!1),[i,a]=z.useState(``),[o,s]=z.useState(``),[c,l]=z.useState(``),[u,d]=z.useState(``),[f,p]=z.useState(``),[m,h]=z.useState(!1),[g,_]=z.useState(!1),[v,y]=z.useState(``),[b,x]=z.useState(``),[S,C]=z.useState(``),[w,T]=z.useState(!1),[E,D]=z.useState(``),[O,k]=z.useState(``),[A,j]=z.useState(!1),[M,N]=z.useState(`login`),[P,F]=z.useState(``),[I,L]=z.useState(``),[R,ee]=z.useState(``),[B,V]=z.useState(``),[H,U]=z.useState(!1),[te,ne]=z.useState(``),[re,W]=z.useState(``),[ie,G]=z.useState(!1),[ae,oe]=z.useState(!1),[se,ce]=z.useState(``),[le,K]=z.useState(``),[q,J]=z.useState(``),[Y,X]=z.useState(!1),[Z,Q]=z.useState(!1),[ue,de]=z.useState(null),[et,tt]=z.useState(``),[nt,rt]=z.useState(``),[it,at]=z.useState(!1),[ot,st]=z.useState(``),[ct,lt]=z.useState(``),[ut,dt]=z.useState(!1);return{adminLoginEmail:v,adminLoginError:S,adminLoginPassword:b,authEmail:R,authError:te,authFullName:P,authPassword:B,authPhone:I,authSuccess:re,clientAuthMode:M,isSavingProfileEdit:A,isSendingRecoveryEmail:Y,isSubmittingAdminLogin:w,isSubmittingAuth:ie,isUpdatingRecoveryPassword:ut,profileEditEmail:c,profileEditError:E,profileEditName:i,profileEditPassword:u,profileEditPasswordConfirm:f,profileEditPhone:o,profileEditSuccess:O,recoveryConfirmPassword:nt,recoveryEmail:se,recoveryNewPassword:et,recoveryRequestError:le,recoveryRequestSuccess:q,recoveryResetError:ot,recoveryResetSuccess:ct,recoverySessionUserId:ue,setAdminLoginEmail:y,setAdminLoginError:C,setAdminLoginPassword:x,setAuthEmail:ee,setAuthError:ne,setAuthFullName:F,setAuthPassword:V,setAuthPhone:L,setAuthSuccess:W,setClientAuthMode:N,setIsSavingProfileEdit:j,setIsSendingRecoveryEmail:X,setIsSubmittingAdminLogin:T,setIsSubmittingAuth:G,setIsUpdatingRecoveryPassword:dt,setProfileEditEmail:l,setProfileEditError:D,setProfileEditName:a,setProfileEditPassword:d,setProfileEditPasswordConfirm:p,setProfileEditPhone:s,setProfileEditSuccess:k,setRecoveryConfirmPassword:rt,setRecoveryEmail:ce,setRecoveryNewPassword:tt,setRecoveryRequestError:K,setRecoveryRequestSuccess:J,setRecoveryResetError:st,setRecoveryResetSuccess:lt,setRecoverySessionUserId:de,setShowAdminLogin:_,setShowAuthPassword:U,setShowClientAuth:t,setShowClientProfileEditor:r,setShowPasswordRecoveryRequest:oe,setShowPasswordRecoveryReset:Q,setShowProfileEditPassword:h,setShowRecoveryPassword:at,showAdminLogin:g,showAuthPassword:H,showClientAuth:e,showClientProfileEditor:n,showPasswordRecoveryRequest:ae,showPasswordRecoveryReset:Z,showProfileEditPassword:m,showRecoveryPassword:it}}function K(){return/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1}function q(){return window.matchMedia?.(`(display-mode: standalone)`).matches===!0||navigator.standalone===!0}function J(){return i()}async function Y(){await navigator.serviceWorker.register(`/push-sw.js`,{scope:`/`});let e=await navigator.serviceWorker.ready;if(!e.active)throw Error(`O Service Worker de notificações ainda não está ativo.`);return e}async function X(e,t){let{error:n}=await R.functions.invoke(`client-web-push`,{body:{action:e,subscription:t.toJSON()}});if(n)throw n}async function Z(){if(!J())return!1;let e=await(await Y()).pushManager.getSubscription();if(!e)return!1;let{data:t,error:n}=await R.functions.invoke(`client-web-push`,{body:{action:`status`,subscription:e.toJSON()}});if(n)throw n;return t?.registered===!0}async function Q(){return K()&&!q()?`ios-home-screen`:J()?p()?Notification.permission===`denied`?`blocked`:Notification.permission!==`granted`||!await(await Y()).pushManager.getSubscription()?`inactive`:await Z()?`active`:`inactive`:`configuration-error`:`unsupported`}async function ue(){if(K()&&!q())throw Error(`Para receber notificações no iPhone, adicione este site à Tela de Início e abra pelo ícone criado.`);if(!J())throw Error(`Este navegador não oferece suporte a notificações Web Push.`);if(!p())throw Error(u);if(await Notification.requestPermission()!==`granted`)throw Error(`A permissão de notificações não foi concedida.`);let e=await Y(),t=await e.pushManager.getSubscription(),n=t??await e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:function(e){let t=`=`.repeat(1),n=window.atob((e+t).replace(/-/g,`+`).replace(/_/g,`/`));return Uint8Array.from(n,e=>e.charCodeAt(0))}(`BF4XG33DE3lIMbCJyRbr1efqA4wkn2Q1tsJLFbEnFnXFXEb1gngX-bkfOkUdQTvEeTm8VErnXkQ8u5fD7E6-gPI`)});try{if(await X(`subscribe`,n),!await Z())throw Error(`O backend não confirmou a ativação das notificações neste aparelho.`)}catch(e){throw t||await n.unsubscribe(),e}}async function de(){if(!J())return;let e=await(await Y()).pushManager.getSubscription();if(e&&(await X(`unsubscribe`,e),await Z()))throw Error(`O backend ainda reconhece as notificações como ativas.`)}function et(){let[e,t]=z.useState(`loading`),[n,r]=z.useState(``),[i,a]=z.useState(!1),[o,s]=z.useState([]),[c,l]=z.useState(null),[u,d]=z.useState(!1),[f,p]=z.useState(!1),[m,h]=z.useState(``);return{clientNotifications:o,clientOpportunity:c,clientOpportunityClaiming:f,clientOpportunityError:m,clientOpportunityLoading:u,clientPushError:n,clientPushState:e,setClientNotifications:s,setClientOpportunity:l,setClientOpportunityClaiming:p,setClientOpportunityError:h,setClientOpportunityLoading:d,setClientPushError:r,setClientPushState:t,setShowIosPushGuide:a,showIosPushGuide:i}}function tt(e){let{clientAuthRequestIdRef:t,clientAuthUserIdRef:n,clientUserId:r,pendingReferralCodeRef:i,referralSummary:a,setActiveReferrals:o,setAuthError:c,setClientAppointments:l,setClientName:u,setClientPhone:d,setClientProfile:f,setClientUserEmail:p,setClientUserId:m,setClientWaitlistError:h,setClientWaitlistLoading:g,setClientWaitlistRequests:_,setIsLoadingClientAccount:v,setIsLoadingReferralSummary:y,setPendingReferralCode:b,setReferralSummary:x}=e;function S(e){return e?Array.isArray(e)?e[0]??null:e:null}async function C(e,t=()=>!0){let{data:n,error:r}=await R.rpc(`get_my_client_appointments_v3`);if(r&&[`PGRST202`,`42883`].includes(r.code??``)&&({data:n,error:r}=await R.rpc(`get_my_client_appointments_v2`)),!t())return;if(r){console.error(`Erro ao carregar agendamentos da cliente:`,r),l([]);return}let i=(n??[]).filter(t=>t.client_id===e).sort((e,t)=>{let n=new Date(`${e.appointment_date}T${String(e.start_time).slice(0,5)}:00`).getTime();return new Date(`${t.appointment_date}T${String(t.start_time).slice(0,5)}:00`).getTime()-n});l(i)}async function w(e=r,t=()=>!0){if(!e)return null;y(!0);try{let{data:e,error:n}=await R.rpc(`get_my_referral_summary`);if(!t())return null;if(n)return console.warn(`Resumo de indicação indisponível:`,n),x(null),null;let r=S(e);x(r);let{data:i,error:a}=await R.rpc(`get_my_active_referrals`);return t()?(a||o(i??[]),r):null}finally{t()&&y(!1)}}async function T(e=r,t=()=>!0){let n=``;try{n=window.localStorage.getItem(`mirian-pending-referral-code`)??``}catch{}let a=U(i.current||n);if(a&&e&&t())try{let{data:e,error:n}=await R.rpc(`register_my_referral`,{p_referral_code:a});if(!t())return;if(n){console.warn(`Não foi possível registrar a indicação:`,n);return}let r=String(Array.isArray(e)?e[0]??``:e??``);if(r&&r!==`profile_not_found`){try{window.localStorage.removeItem(H)}catch{}i.current=null,b(null)}}catch(e){console.warn(`Erro ao registrar código de indicação:`,e)}}async function E(e,t=()=>!0){let{data:n,error:r}=await R.rpc(`get_my_client_profile`);if(!t())return null;r&&console.error(`Erro ao carregar perfil da cliente:`,r);let i=S(n);if(!i){let n=e.user_metadata??{},r=typeof n.full_name==`string`?n.full_name:``,a=typeof n.phone==`string`?n.phone:``;if(r&&a){let{data:n,error:o}=await R.rpc(`claim_client_profile`,{p_full_name:r,p_phone:a,p_email:e.email??null});if(!t())return null;o?(console.error(`Erro ao vincular perfil da cliente:`,o),c(`Sua conta foi autenticada, mas não foi possível vincular o perfil. Fale com a Mirian.`)):i=S(n)}}return f(i),i?(u(i.full_name),d(s(i.phone)),await C(i.id,t)):l([]),i}async function D(e,r=++t.current){let i=()=>r===t.current;if(i()){n.current&&n.current!==e.id&&(f(null),u(``),d(``),l([]),x(null),o([])),n.current=e.id,v(!0),m(e.id),p(e.email??``);try{let t=await E(e,i);if(!i())return;if(t){if(await T(e.id,i),!i())return;await w(e.id,i)}else x(null),o([])}catch(e){if(!i())return;console.error(`Erro ao carregar dados da conta da cliente:`,e),c(`Não foi possível carregar os dados da conta. Verifique sua conexão e tente novamente.`),f(null),u(``),d(``),l([]),x(null),o([])}finally{i()&&v(!1)}}}return{loadAuthenticatedClient:D,loadAuthenticatedClientRef:z.useRef(D),loadClientAppointments:C,loadClientWaitlistRequests:async function(){g(!0);try{let{data:e,error:t}=await R.rpc(`get_my_waitlist_requests`);if(t)throw t;_(e??[]),h(``)}catch{h(`Não foi possível carregar suas solicitações.`)}finally{g(!1)}},loadReferralSummary:w,normalizeRpcRow:S,shareReferralOnWhatsApp:async function(){let e=a;if(e?.referral_code||(e=await w()),!e?.referral_code){window.alert(`Não foi possível gerar seu link de indicação agora. Tente novamente em alguns instantes.`);return}let t=[`Oi! Quero te indicar a Mirian Silva Nail Design 💅`,``,`Crie sua conta e agende seu horário pelo link:`,`${B}?${V}=${encodeURIComponent(e.referral_code)}`].join(`
`);window.open(`https://wa.me/?text=${encodeURIComponent(t)}`,`_blank`,`noopener,noreferrer`)}}}function nt(e){let{clientProfile:t,editingClientAppointment:n,loadClientAppointments:r,loadReferralSummary:i,setBookingError:a,setBookingStep:o,setClientAccountSection:c,setClientHomeActive:l,setClientName:u,setClientPhone:d,setEditingClientAppointment:f,setFocusClientAppointments:p,setIsCancellingClientAppointment:m,setSelectedDate:h,setSelectedService:g,setSelectedTime:_,setShowClientAccount:v,setWeekReferenceDate:y}=e;function b(e){return e.status!==`confirmed`&&e.status!==`pending`?!1:new Date(`${e.appointment_date}T${String(e.start_time).slice(0,5)}:00`).getTime()>Date.now()}return{cancelEditingClientAppointment:async function(){if(n&&t&&window.confirm(`Deseja realmente cancelar este agendamento? O horário ficará disponível para outra cliente.`)){m(!0),a(``);try{let{error:e}=await R.rpc(`cancel_my_appointment`,{p_appointment_id:n.id});if(e)throw e;await Promise.all([r(t.id),i()]),f(null),g(``),h(``),_(``),o(1),v(!0)}catch(e){console.error(`Erro ao cancelar agendamento:`,e),a(`Não foi possível cancelar o agendamento. Tente novamente.`)}finally{m(!1)}}},closeClientAccountModal:function(){v(!1),l(!0)},getClientAppointmentDisplayStatus:function(e){return e.completion_recorded_without_time?{label:`Antecipada`,className:`completed`}:e.status===`cancelled`?{label:`Cancelado`,className:`cancelled`}:e.status===`completed`?{label:`Realizado`,className:`completed`}:e.confirmation_sent_at?{label:`Confirmado`,className:`confirmed`}:{label:`Agendado`,className:`pending`}},isClientAppointmentEditable:b,openClientAppointments:function(){p(!0),c(`appointments`),v(!0),Promise.all([t?r(t.id):Promise.resolve(),i()]),window.setTimeout(()=>{document.getElementById(`client-account-appointments`)?.scrollIntoView({behavior:`auto`,block:`start`})},0)},openEditClientAppointment:function(e){b(e)&&(f(e),g(e.service_name),h(e.appointment_date),y(e.appointment_date),_(``),a(``),u(t?.full_name??``),d(t?s(t.phone):``),v(!1),o(2))}}}function rt(e){let{clientOpportunity:t,clientOpportunityClaiming:n,clientOpportunityError:r,clientOpportunityLoading:i,clientProfile:a,loadClientAppointments:o,loadClientWaitlistRequests:s,normalizeRpcRow:c,setBookingStep:l,setClientOpportunity:u,setClientOpportunityClaiming:d,setClientOpportunityError:f,setClientOpportunityLoading:p,setShowClientAccount:m}=e,h=z.useEffectEvent(()=>{m(!1)}),g=a?.id;z.useEffect(()=>{let e=new URLSearchParams(typeof window<`u`?window.location.search:``).get(`opportunity`);if(!e||!g)return;let t=!0;return queueMicrotask(()=>{t&&p(!0)}),(async()=>{try{let{data:n,error:r}=await R.rpc(`get_my_waitlist_opportunity`,{p_opportunity_id:e});if(!t)return;h();let i=c(n);if(!r&&i){if(u(i),i.available&&await R.rpc(`mark_waitlist_opportunity_opened`,{p_opportunity_id:e}),!t)return;i.available?f(``):(f(`Esta vaga não está mais disponível.`),m(!1),l(1))}else u(null),f(`Esta vaga não está mais disponível.`),m(!1),l(1)}catch(e){if(!t)return;console.error(`Erro ao carregar oportunidade da lista de espera:`,e),u(null),f(`Não foi possível carregar esta oportunidade. Tente novamente.`),m(!1),l(1)}finally{t&&p(!1)}})(),()=>{t=!1}},[g,l,u,f,p,m]);function _(){if(typeof window>`u`)return;let e=new URL(window.location.href);e.searchParams.delete(`opportunity`),window.history.replaceState({},``,`${e.pathname}${e.search}${e.hash}`)}let v=typeof window<`u`?new URLSearchParams(window.location.search).get(`opportunity`):null,y=!!v;return{claimClientOpportunity:async function(){if(!t||n)return;d(!0),f(``);let{data:e,error:r}=await R.rpc(`claim_waitlist_opportunity`,{p_opportunity_id:t.id}),i=e?.result;r||!i?f(r?.message||`Não foi possível confirmar esta vaga.`):i===`claimed`?(u(null),_(),await Promise.all([o(a?.id??``),s()])):f(i===`already_claimed_by_you`?`Você já agendou esta vaga.`:i===`already_claimed`?`Esta vaga já foi preenchida.`:`Esta vaga não está mais disponível.`),d(!1)},clientProfileId:g,dismissClientOpportunity:async function(){let e=t?.id??v;e&&await R.rpc(`dismiss_waitlist_opportunity`,{p_opportunity_id:e}),u(null),f(``),p(!1),_()},hasOpportunityDeepLink:y,opportunityDeepLinkId:v,shouldShowOpportunityModal:y&&!!a&&(i||!!t||!!r)}}function it(e){let{clientProfile:t,clientUserEmail:n,clientUserId:r,isSavingProfileEdit:i,loadClientAppointments:a,normalizeRpcRow:o,profileEditEmail:c,profileEditName:l,profileEditPassword:u,profileEditPasswordConfirm:d,profileEditPhone:f,setClientName:p,setClientPhone:m,setClientProfile:h,setClientUserEmail:g,setIsSavingProfileEdit:_,setProfileEditEmail:v,setProfileEditError:y,setProfileEditName:b,setProfileEditPassword:x,setProfileEditPasswordConfirm:S,setProfileEditPhone:C,setProfileEditSuccess:w,setShowClientProfileEditor:T,setShowProfileEditPassword:E}=e;return{closeClientProfileEditor:function(){i||(T(!1),x(``),S(``),y(``),w(``))},openClientProfileEditor:function(){t&&(b(t.full_name),C(s(t.phone)),v(t.email||n),x(``),S(``),E(!1),y(``),w(``),T(!0))},saveClientProfileChanges:async function(e){if(e.preventDefault(),!t||!r)return;y(``),w(``);let i=l.trim().replace(/\s+/g,` `),v=s(f),b=v.replace(/\D/g,``),C=c.trim().toLowerCase(),T=u;if(i.length<3)y(`Informe seu nome completo.`);else if(b.length<10||b.length>11)y(`Informe um telefone válido com DDD.`);else if(!C||!C.includes(`@`))y(`Informe um e-mail válido.`);else if(T&&T.length<8)y(`A nova senha precisa ter pelo menos 8 caracteres.`);else if(T!==d)y(`A confirmação da nova senha não confere.`);else{_(!0);try{let{data:e,error:t}=await R.rpc(`update_my_client_profile`,{p_full_name:i,p_phone:v,p_email:C});if(t)throw t;let r=o(e);if(!r)throw Error(`O perfil atualizado não foi retornado.`);let c={data:{full_name:i,phone:v}};C!==n.trim().toLowerCase()&&(c.email=C),T&&(c.password=T);let{data:l,error:u}=await R.auth.updateUser(c);if(u)throw u;h(r),p(r.full_name),m(s(r.phone)),g(l.user?.email??r.email??C),await a(r.id),x(``),S(``);let d=C!==n.trim().toLowerCase();w(d?`Perfil atualizado. Se o Supabase solicitar confirmação do novo e-mail, confirme pelo link recebido.`:`Perfil atualizado com sucesso.`)}catch(e){console.error(`Erro ao atualizar perfil da cliente:`,e);let t=e instanceof Error?e.message:`Não foi possível atualizar o perfil.`;t.toLowerCase().includes(`duplicate`)||t.toLowerCase().includes(`already`)||t.toLowerCase().includes(`unique`)?y(`Este telefone ou e-mail já está vinculado a outra conta.`):y(`Não foi possível atualizar o perfil. Confira os dados e tente novamente.`)}finally{_(!1)}}}}}function at(e){let{bookingStep:t,claimClientOpportunity:r,clientAccountSection:i,clientHomeActive:a,clientName:l,clientOpportunity:u,clientPhone:f,clientProfile:p,clientUserEmail:m,closeClientAccountModal:h,closeClientProfileEditor:g,editingClientAppointment:_,loadClientAppointments:v,loadReferralSummary:y,scheduleTimeOverrides:x,selectedDate:w,selectedServiceInformation:T,selectedTime:E,setAppointments:D,setAuthError:O,setAuthSuccess:k,setBookingError:A,setBookingStep:j,setClientAccountSection:M,setClientName:N,setClientPhone:F,setEditingClientAppointment:I,setIsConfirmingBooking:L,setRecoveryConfirmPassword:z,setRecoveryNewPassword:ee,setRecoveryRequestError:B,setRecoveryRequestSuccess:V,setRecoveryResetError:H,setRecoveryResetSuccess:U,setRecoverySessionUserId:te,setScheduleBlocks:ne,setScheduleTimeOverrides:re,setSelectedDate:W,setSelectedService:ie,setSelectedTime:G,setShowClientAccount:ae,setShowClientAuth:oe,setShowMonthCalendar:le,setShowPasswordRecoveryRequest:K,setShowPasswordRecoveryReset:q,setWeekReferenceDate:J,showClientAccount:Y,showClientAuth:X,showClientProfileEditor:Z,showPasswordRecoveryRequest:Q,showPasswordRecoveryReset:ue}=e;function de(){_&&(M(`appointments`),ae(!0)),j(1),N(p?.full_name??``),F(p?s(p.phone):``),ie(``),W(``),G(``),J(d(new Date)),le(!0),I(null),A(``)}let et=a||i!==`profile`&&!Y&&t===1,tt=!!p&&(!et||Y),nt=t!==1||X||Q||ue||Z;return P(Number(tt)+Number(nt),()=>{Z?g():ue?(q(!1),te(null),ee(``),z(``),H(``),U(``)):Q?(K(!1),B(``),V(``)):X?(oe(!1),O(``),k(``)):t===1?tt&&h():(de(),_&&a&&h())}),{closeBooking:de,confirmBooking:async function(){if(u)await r();else if(A(``),!T||!w||!E||b(w))A(`Revise o serviço, a data e o horário selecionados.`);else{L(!0);try{let[{data:e,error:t},{data:r,error:i},{data:a,error:s}]=await Promise.all([R.from(`occupied_appointments`).select(`id, appointment_date, start_time, duration_minutes, status`).eq(`appointment_date`,w).neq(`status`,`cancelled`),R.from(`client_schedule_blocks`).select(`id, block_date, start_time, end_time`).eq(`block_date`,w),R.from(`schedule_time_overrides`).select(`id, override_date, start_time, is_available, created_at, updated_at`).eq(`override_date`,w)]);if(s&&console.warn(`Não foi possível revalidar exceções de horário:`,s),t||i)throw t||i;let u=(e??[]).map(e=>({id:e.id,clientName:``,clientPhone:``,clientEmail:``,serviceName:``,date:e.appointment_date,startTime:String(e.start_time).slice(0,5),durationMinutes:e.duration_minutes,status:e.status})),d=(r??[]).map(e=>({id:e.id,date:e.block_date,startTime:String(e.start_time).slice(0,5),endTime:String(e.end_time).slice(0,5),reason:``})),h=(a??[]).map(e=>({id:e.id,override_date:e.override_date,start_time:String(e.start_time).slice(0,5),is_available:!!e.is_available,created_at:e.created_at,updated_at:e.updated_at}));s||re(e=>[...e.filter(e=>e.override_date!==w),...h]);let g=c(E),b=g+n(T.durationMinutes),O=S(w,u,s?x:h,_?.id);if(!O.allStarts.includes(g)||!C(g,T.durationMinutes,O)){G(``),j(2),A(`Este horário não comporta o serviço selecionado sem ultrapassar o próximo horário fixo. Escolha outro horário.`);return}let k=u.some(e=>{if(e.id===_?.id)return!1;let t=c(e.startTime),r=t+n(e.durationMinutes);return o(g,b,t,r)}),M=d.some(e=>o(g,b,c(e.startTime),c(e.endTime)));if(k||M){D(e=>[...e.filter(e=>e.date!==w),...u]),ne(e=>[...e.filter(e=>e.date!==w),...d]),G(``),j(2),A(`Este horário acabou de ficar indisponível. Escolha outro horário.`);return}if(_){let{error:e}=await R.rpc(`reschedule_my_appointment`,{p_appointment_id:_.id,p_new_date:w,p_new_time:E});if(e)throw e}else{let{error:e}=await R.rpc(`create_my_appointment`,{p_service_name:T.name,p_appointment_date:w,p_start_time:E});if(e)throw e}if(!_){let e={id:`${Date.now()}-${Math.random().toString(16).slice(2)}`,clientName:l.trim(),clientPhone:f.trim(),clientEmail:p?.email??m,serviceName:T.name,date:w,startTime:E,durationMinutes:T.durationMinutes,status:`confirmed`};D(t=>[...t,e])}p&&await Promise.all([v(p.id),y()]),de()}catch(e){console.error(`Erro ao confirmar agendamento:`,e),ce(e)?(G(``),j(2),A(se)):A(`Não foi possível salvar o agendamento online. Tente novamente em instantes.`)}finally{L(!1)}}},isClientHomeVisible:et,startNewClientBooking:function(e,t=d(new Date),n=``){ae(!1),I(null),function(e){ie(e),W(``),G(``),A(``)}(e),W(t),G(n),J(t),le(!0),N(p?.full_name??``),F(p?s(p.phone):``),j(2)}}}var ot=`Você já possui uma conta cadastrada com esse e-mail. Caso não lembre a senha, você pode recuperá-la na aba Entrar, digitando seu e-mail e clicando em "Esqueci a senha" logo abaixo.`;function st(e){if(!e||typeof e!=`object`)return!1;let t=e,n=typeof t.code==`string`?t.code.trim().toLowerCase():``;return[`user_already_exists`,`email_exists`,`user_already_registered`].includes(n)?!0:t.status!==422||typeof t.message!=`string`?!1:/already\s+(registered|exists)|email\s+(is\s+)?already\s+(registered|exists)/i.test(t.message)}function ct(e){let{adminLoginEmail:t,adminLoginPassword:n,authEmail:i,authFullName:a,authPassword:o,authPhone:c,clientAuthMode:l,loadAuthenticatedClient:u,setAdminLoginError:d,setAuthError:f,setAuthPassword:p,setAuthSuccess:m,setClientAuthMode:h,setIsSubmittingAdminLogin:g,setIsSubmittingAuth:_,setShowAuthPassword:v,setShowClientAccount:y,setShowClientAuth:b}=e;function x(){f(``),m(``)}return{openClientAuth:function(e){h(e),v(!1),x(),b(!0)},resetAuthMessages:x,submitAdminLogin:async function(e){e.preventDefault(),d(``),g(!0);let r=t.trim().toLowerCase();if(r!==`adm@exemplo.com`){d(`Esta conta não possui acesso ao painel administrativo.`),g(!1);return}let{data:i,error:a}=await R.auth.signInWithPassword({email:r,password:n});a||i.user?.email?.trim().toLowerCase()!==`adm@exemplo.com`?(i.session&&await R.auth.signOut({scope:`local`}),d(`E-mail ou senha incorretos.`),g(!1)):window.location.replace(`/admin`)},submitClientAuth:async function(e){e.preventDefault(),x();let t=i.trim().toLowerCase(),n=o,d=c.replace(/\D/g,``),h=a.trim().replace(/\s+/g,` `);if(!t||!n){f(`Informe e-mail e senha.`);return}let g=l===`signup`?8:6;if(n.length<g)f(`A senha precisa ter pelo menos ${g} caracteres.`);else{if(l===`signup`){if(h.length<3){f(`Informe seu nome completo.`);return}if(d.length<10||d.length>11){f(`Informe um telefone válido com DDD.`);return}}_(!0);try{if(l===`signup`){let e=s(d);if(t===`adm@exemplo.com`){let{data:i,error:a}=await R.auth.signInWithPassword({email:t,password:n});if(a||!i.user){f(`Para cadastrar a Mirian como cliente, informe a mesma senha usada no acesso ADM.`);return}let{error:o}=await R.rpc(`claim_client_profile`,{p_full_name:h,p_phone:e,p_email:t});if(o)throw console.error(`Erro ao criar/vincular o perfil de cliente da Mirian:`,o),o;r(`client`),await u(i.user),b(!1),y(!1),v(!1),p(``);return}let{data:i,error:a}=await R.auth.signUp({email:t,password:n,options:{data:{full_name:h,phone:e}}});if(a)throw a;i.session?.user?(await u(i.session.user),b(!1),y(!1),v(!1),p(``)):(m(`Conta criada. Confira seu e-mail para confirmar o cadastro e depois faça login.`),p(``))}else{let{data:e,error:i}=await R.auth.signInWithPassword({email:t,password:n});if(i)throw i;e.user?.email?.trim().toLowerCase()===`adm@exemplo.com`&&r(`client`),e.user&&await u(e.user),b(!1),y(!1),v(!1),p(``)}}catch(e){console.error(`Erro na autenticação da cliente:`,e),f(l===`signup`&&st(e)?ot:l===`signup`?`Não foi possível criar a conta. Verifique os dados ou tente outro e-mail.`:`E-mail ou senha inválidos.`)}finally{_(!1)}}}}}function lt(e){let{clientNotifications:t,clientProfile:n,clientPushState:r,setClientNotifications:i,setClientPushError:a,setClientPushState:o,setShowIosPushGuide:s}=e,c=t.filter(e=>!e.read_at).length;return z.useEffect(()=>{n?(o(`loading`),(async()=>{try{let e=await Q();o(e===`active`&&!await Z()?`inactive`:e),a(e===`configuration-error`?`As notificações estão disponíveis, mas a configuração Web Push não está publicada.`:e===`ios-home-screen`?`Para receber notificações no iPhone, adicione este site à Tela de Início e abra pelo ícone criado.`:e===`blocked`?`A permissão de notificações está bloqueada nas configurações do navegador.`:e===`unsupported`?`Este navegador não oferece suporte a notificações Web Push.`:``)}catch(e){o(`error`),a(e instanceof Error?e.message:`Não foi possível verificar as notificações. Tente novamente.`)}})()):o(`inactive`)},[n,a,o]),z.useEffect(()=>{if(!n){i([]);return}let e=!0,t=async()=>{let{data:t,error:n}=await R.from(`client_notifications`).select(`id, type, title, message, data, entity_type, entity_id, created_at, read_at`).order(`created_at`,{ascending:!1}).limit(20);e&&!n&&i(t??[])};t();let r=R.channel(`client-notifications-${n.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`client_notifications`,filter:`client_id=eq.${n.id}`},()=>void t()).subscribe();return()=>{e=!1,R.removeChannel(r)}},[n,i]),{markClientNotificationRead:async function(e){e.read_at||(await R.rpc(`mark_client_notification_read`,{p_notification_id:e.id}),i(t=>t.map(t=>t.id===e.id?{...t,read_at:new Date().toISOString()}:t)))},toggleClientPush:async function(){if(r!==`loading`){if(a(``),r!==`active`&&K()&&!q())s(!0);else{o(`loading`);try{r===`active`?(await de(),o(`inactive`)):(await ue(),o(await Z()?`active`:`inactive`))}catch(e){o(await Q().catch(()=>`error`)),a(e instanceof Error?e.message:`Não foi possível ativar os lembretes.`)}}}},unreadClientNotificationCount:c}}function ut(e){let{clientAccountSection:t,clientAuthRequestIdRef:n,clientAuthUserIdRef:r,clientProfileId:i,loadAuthenticatedClient:a,loadAuthenticatedClientRef:o,loadClientAppointments:s,pendingReferralCodeRef:c,setActiveReferrals:l,setClientAppointments:u,setClientAuthMode:d,setClientName:p,setClientPhone:m,setClientProfile:h,setClientUserEmail:g,setClientUserId:_,setIsCheckingClientSession:v,setIsLoadingClientAccount:y,setRecoveryConfirmPassword:b,setRecoveryNewPassword:x,setRecoveryResetError:S,setRecoveryResetSuccess:C,setRecoverySessionUserId:w,setReferralSummary:T,setShowClientAccount:E,setShowClientAuth:D,setShowClientProfileEditor:O,setShowPasswordRecoveryRequest:k,setShowPasswordRecoveryReset:A,setShowRecoveryPassword:j}=e;return z.useEffect(()=>{if(!i||t!==`appointments`&&t!==`notifications`)return;let e=!0,n=0,r=()=>{if(document.visibilityState!==`visible`)return;let t=++n;s(i,()=>e&&t===n)};r();let a=window.setInterval(r,15e3);return window.addEventListener(`focus`,r),document.addEventListener(`visibilitychange`,r),()=>{e=!1,window.clearInterval(a),window.removeEventListener(`focus`,r),document.removeEventListener(`visibilitychange`,r)}},[i,t]),z.useEffect(()=>{o.current=a}),z.useEffect(()=>{let e=!0;(async function(){let t=++n.current,{data:{session:i}}=await R.auth.getSession();if(!e||t!==n.current)return;let a=i?.user?.email?.trim().toLowerCase()??``;i?.user&&a===`adm@exemplo.com`&&f()===`admin`?window.location.replace(`/admin`):(i?.user?await o.current(i.user,t):(r.current=null,_(null),g(``),h(null),u([]),T(null),p(``),m(``),l([]),c.current&&(d(`signup`),D(!0))),e&&v(!1))})();let{data:t}=R.auth.onAuthStateChange((t,i)=>{if(t===`TOKEN_REFRESHED`)return;let a=++n.current;t===`PASSWORD_RECOVERY`&&(w(i?.user?.id??null),D(!1),E(!1),k(!1),x(``),b(``),j(!1),S(``),C(``),A(!0)),window.setTimeout(()=>{if(e&&a===n.current){if(i?.user){let e=i.user.email?.trim().toLowerCase()??``;if(t===`INITIAL_SESSION`&&e===`adm@exemplo.com`&&f()===`admin`){window.location.replace(`/admin`);return}o.current(i.user,a)}else r.current=null,_(null),g(``),h(null),u([]),T(null),p(``),m(``),l([]),E(!1),y(!1);v(!1)}},0)});return()=>{e=!1,t.subscription.unsubscribe()}},[n,r,o,c,l,u,d,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,k,A,j]),{logoutClient:async function(){F(),await R.auth.signOut({scope:`local`}),E(!1),O(!1),h(null),u([]),T(null),l([]),_(null),r.current=null,g(``),p(``),m(``)}}}function dt(e){let{clientAccountSection:t,clientProfile:n,clientWaitlistDate:r,clientWaitlistServiceId:i,clientWaitlistTimes:a,loadClientWaitlistRequests:o,setClientWaitlistError:s,setClientWaitlistMessage:c,setClientWaitlistSaving:l,setClientWaitlistTimes:u}=e;return z.useEffect(()=>{if(!n||t!==`waitlist`&&t!==`notifications`)return;o();let e=()=>{document.visibilityState===`visible`&&o()},r=window.setInterval(e,3e4);return window.addEventListener(`focus`,e),document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(r),window.removeEventListener(`focus`,e),document.removeEventListener(`visibilitychange`,e)}},[n,t]),{cancelClientWaitlistRequest:async function(e){if(!window.confirm(`Deseja sair desta lista de espera?`))return;let{error:t}=await R.rpc(`cancel_my_waitlist_request`,{p_request_id:e.id});t?s(`Não foi possível cancelar a solicitação.`):await o()},createClientWaitlistRequest:async function(){if(!i||!r||!a.length)s(`Escolha o serviço, a semana e pelo menos um horário.`);else{l(!0),s(``),c(``);try{let{error:e}=await R.rpc(`create_my_waitlist_request`,{p_service_id:Number(i),p_selected_date:r,p_preferred_times:a});if(e)throw e.code===`23505`?Error(`Você já está na lista de espera para esse serviço nesta semana.`):e;c(`Você entrou na lista de espera.`),u([]),await o()}catch(e){let t=e;console.error(`Erro ao criar solicitação de lista de espera:`,t.code??`unknown`,t.message??e),t.code===`23505`||(t.message??``).includes(`solicitação ativa`)||(t.message??``).startsWith(`Você já está`)?s(`Você já está na lista de espera para este serviço nesta semana.`):t.code===`42501`?s(`Sua sessão expirou. Entre novamente para entrar na lista de espera.`):t.code===`22023`?s(t.message??`Escolha um serviço e uma data válidos.`):s(`Não foi possível entrar na lista de espera.`)}finally{l(!1)}}},getWaitlistWeek:function(e){let t=new Date(`${e}T12:00:00`),n=new Date(t);n.setDate(t.getDate()-t.getDay());let r=new Date(n);return r.setDate(n.getDate()+6),{start:n.toLocaleDateString(`pt-BR`),end:r.toLocaleDateString(`pt-BR`)}}}}function en(e){let{authEmail:t,isSendingRecoveryEmail:n,isUpdatingRecoveryPassword:r,recoveryConfirmPassword:i,recoveryEmail:a,recoveryNewPassword:o,recoverySessionUserId:s,setIsSendingRecoveryEmail:c,setIsUpdatingRecoveryPassword:l,setRecoveryConfirmPassword:u,setRecoveryEmail:d,setRecoveryNewPassword:f,setRecoveryRequestError:p,setRecoveryRequestSuccess:m,setRecoveryResetError:h,setRecoveryResetSuccess:g,setRecoverySessionUserId:_,setShowClientAuth:v,setShowPasswordRecoveryRequest:y,setShowPasswordRecoveryReset:b,setShowRecoveryPassword:x}=e;async function S(){let{data:{session:e},error:t}=await R.auth.getSession();return t?(console.error(`Erro ao verificar sessão de recuperação:`,t),null):e?.user?s&&e.user.id!==s?(console.error(`A sessão atual não corresponde ao usuário que abriu o link de recuperação.`),null):(_(e.user.id),e):null}return{closePasswordRecoveryRequest:function(){n||(y(!1),p(``),m(``))},closePasswordRecoveryReset:function(){if(r)return;b(!1),_(null),f(``),u(``),x(!1),h(``),g(``);let e=`${window.location.pathname}${window.location.search.replace(/[?&]password-recovery=1(&|$)/,`$1`).replace(/[?&]$/,``)}`;window.history.replaceState({},document.title,e||`/`)},openPasswordRecoveryRequest:function(){d(t.trim().toLowerCase()),p(``),m(``),v(!1),y(!0)},submitPasswordRecoveryRequest:async function(e){e.preventDefault();let t=a.trim().toLowerCase();if(p(``),m(``),!t)p(`Informe o e-mail usado no cadastro.`);else{c(!0);try{let e=`${window.location.origin}/?password-recovery=1`,{error:n}=await R.auth.resetPasswordForEmail(t,{redirectTo:e});if(n)throw console.error(`Erro ao solicitar recuperação de senha:`,n),n;m(`Se existir uma conta com esse e-mail, você receberá um link para criar uma nova senha. Confira também a pasta de spam.`)}catch(e){console.error(`Erro na recuperação de senha:`,e),p(`Não foi possível enviar o e-mail de recuperação agora. Tente novamente em alguns minutos.`)}finally{c(!1)}}},submitPasswordRecoveryReset:async function(e){if(e.preventDefault(),h(``),g(``),o.length<8)h(`A nova senha precisa ter pelo menos 8 caracteres.`);else if(o!==i)h(`As duas senhas precisam ser iguais.`);else{l(!0);try{let e=await S();if(!e?.user){h(`O link de recuperação não criou uma sessão válida. Solicite um novo link, abra o e-mail mais recente e faça a troca nesse mesmo navegador.`);return}let{error:t}=await R.auth.updateUser({password:o});if(t)throw console.error(`Erro ao atualizar senha:`,t),t;_(e.user.id),f(``),u(``),g(`Senha alterada com sucesso. Sua conta já está pronta para usar.`),window.history.replaceState({},document.title,window.location.pathname||`/`)}catch(e){console.error(`Erro ao salvar nova senha:`,e);let t=e instanceof Error?e.message:`Não foi possível alterar a senha.`,n=t.toLowerCase();n.includes(`different from the old password`)||n.includes(`same password`)||n.includes(`new password should be different`)?h(`A nova senha precisa ser diferente da senha anterior.`):n.includes(`session`)||n.includes(`jwt`)||n.includes(`token`)||n.includes(`auth session missing`)?h(`A sessão de recuperação não está válida. Solicite um novo link e abra somente o e-mail mais recente.`):n.includes(`password`)&&n.includes(`characters`)?h(`A senha não atende aos requisitos do Supabase. Escolha outra senha com pelo menos 8 caracteres.`):h(`Não foi possível alterar a senha: ${t}`)}finally{l(!1)}}}}}function tn(){let e=ne(),t=le(),n=et(),r=G(),i=ie(),a=tt({...e,...t,...r,...i}),o=lt({...e,...n}),s=rt({...e,...n,...i,...a}),c=ut({...e,...t,...i,...a,...s}),l=re(e),u=ct({...e,...t,...a}),d=en(t),f=it({...e,...t,...i,...a}),p=nt({...e,...i,...a}),m=dt({...e,...r,...a}),h=ae({...r,...i}),g=oe({...e,...i,...h}),_=at({...e,...t,...n,...i,...a,...s,...f,...p,...g});return{...e,...t,...n,...r,...i,...a,...o,...s,...c,...l,...u,...d,...f,...p,...m,...h,...g,..._}}var nn=`
.client-navbar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}
.client-auth-button,
.client-account-button {
    border: 1px solid rgba(255,255,255,.55);
    border-radius: 999px;
    padding: 10px 15px;
    background: rgba(255,255,255,.12);
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
    backdrop-filter: blur(8px);
}
.client-account-button {
    background: #fff;
    color: #6d3445;
}
.client-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    place-items: center;
    padding: 18px;
    background: rgba(31,19,23,.58);
    backdrop-filter: blur(7px);
}
.client-modal {
    position: relative;
    width: min(100%, 520px);
    max-height: calc(100vh - 36px);
    overflow: auto;
    box-sizing: border-box;
    border-radius: 24px;
    padding: 28px;
    background: #fff;
    color: #35272c;
    box-shadow: 0 24px 80px rgba(33,17,22,.28);
}
.client-modal--account {
    width: min(100%, 760px);
}
.client-modal__close {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 38px;
    height: 38px;
    border: 0;
    border-radius: 50%;
    background: #ecd2d9;
    color: #6d3445;
    font-size: 1.35rem;
    cursor: pointer;
}
.client-modal__eyebrow {
    display: block;
    margin-bottom: 6px;
    color: #a05b70;
    font-size: .75rem;
    font-weight: 900;
    letter-spacing: .12em;
    text-transform: uppercase;
}
.client-modal h2 {
    margin: 0;
    color: #392a2f;
}
.client-modal > p {
    margin: 8px 0 22px;
    color: #80666e;
    line-height: 1.5;
}
.client-auth-tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    margin-bottom: 20px;
    padding: 5px;
    border-radius: 14px;
    background: #f3e7ea;
}
.client-auth-tabs button {
    border: 0;
    border-radius: 10px;
    padding: 11px;
    background: transparent;
    color: #755961;
    font: inherit;
    font-weight: 850;
    cursor: pointer;
}
.client-auth-tabs button.is-active {
    background: #fff;
    color: #6d3445;
    box-shadow: 0 5px 16px rgba(83,48,58,.1);
}
.client-auth-form {
    display: grid;
    gap: 14px;
}
.client-auth-form label {
    display: grid;
    gap: 7px;
    color: #5f454d;
    font-size: .85rem;
    font-weight: 800;
}
.client-auth-form input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #dbc5cc;
    border-radius: 12px;
    padding: 12px 13px;
    background: #fff;
    color: #35272c;
    font: inherit;
}
.client-password-field {
    position: relative;
}
.client-password-field input {
    padding-right: 88px;
}


.client-week-picker {
    display: grid;
    gap: 14px;
    margin-top: 14px;
}
.client-week-picker__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}
.client-week-picker__month {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #4d363e;
    font-weight: 900;
    text-transform: capitalize;
}
.client-week-picker__calendar-button,
.client-week-picker__nav {
    border: 1px solid #d1b5be;
    border-radius: 11px;
    background: #fff;
    color: #6d3445;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.client-week-picker__calendar-button {
    padding: 9px 12px;
}
.client-week-picker__nav {
    width: 40px;
    height: 40px;
    padding: 0;
    font-size: 1.15rem;
}
.client-week-picker__navs {
    display: flex;
    gap: 7px;
}
.client-week-days {
    display: grid;
    gap: 6px;
    width: 100%;
    padding: 2px 1px 5px;
    overflow: visible;
}
.client-week-days__row {
    display: grid;
    gap: 6px;
    width: 100%;
}
.client-week-days__row--four {
    grid-template-columns: repeat(4, minmax(0, 1fr));
}
.client-week-days__row--three {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}
.client-week-day {
    width: 100%;
    min-width: 0;
    border: 1px solid #e0d0d5;
    border-radius: 12px;
    padding: 8px 5px;
    background: #fff;
    color: #5d464d;
    text-align: center;
    font: inherit;
    cursor: pointer;
}
.client-week-day strong,
.client-week-day span {
    display: block;
}
.client-week-day span {
    font-size: .66rem;
    font-weight: 850;
    text-transform: capitalize;
    color: #8a7078;
}
.client-week-day strong {
    margin-top: 3px;
    font-size: .88rem;
}
.client-week-day.is-selected {
    border-color: #9a5368;
    background: #f7e9ed;
    color: #6d3445;
    box-shadow: 0 0 0 2px rgba(154,83,104,.12);
}
.client-week-day.is-selected span {
    color: #9a5368;
}
.client-week-day.is-past {
    opacity: .42;
    cursor: not-allowed;
}
.client-week-times {
    display: grid;
    gap: 8px;
}
.client-week-times__title {
    margin: 0;
    color: #4d363e;
    font-size: .84rem;
    font-weight: 900;
}
.client-week-times .booking-times {
    gap: 6px;
    grid-template-columns: repeat(auto-fit, minmax(62px, 1fr));
}
.client-week-times .booking-time {
    min-height: 36px;
    padding: 9px 8px;
    border-radius: 10px;
    font-size: .82rem;
}
.client-month-calendar {
    border: 1px solid #eadde1;
    border-radius: 18px;
    padding: 14px;
    background: #fff;
}
.client-month-calendar__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
}
.client-month-calendar__header strong {
    color: #4d363e;
    text-transform: capitalize;
}
.client-month-calendar__grid,
.client-month-calendar__weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 5px;
}
.client-month-calendar__weekdays span {
    padding: 4px 0;
    color: #9a7a84;
    font-size: .68rem;
    font-weight: 900;
    text-align: center;
    text-transform: uppercase;
}
.client-month-calendar__day {
    aspect-ratio: 1;
    border: 0;
    border-radius: 10px;
    background: #faf5f7;
    color: #5d464d;
    font: inherit;
    font-size: .78rem;
    cursor: pointer;
}
.client-month-calendar__day.is-selected {
    background: #8f3f58;
    color: #fff;
    font-weight: 900;
}
.client-month-calendar__day.is-past {
    opacity: .3;
    cursor: not-allowed;
}
.client-week-day.is-blocked,
.client-month-calendar__day.is-blocked {
    position: relative;
    background: #fff1f2;
    color: #79565e;
    cursor: not-allowed;
    opacity: 1;
}
.client-week-day.is-blocked::after,
.client-month-calendar__day.is-blocked::after {
    content: "X";
    position: absolute;
    top: 2px;
    right: 4px;
    color: #dc2626;
    font-size: 12px;
    font-weight: 900;
    line-height: 1;
}
.client-month-calendar__day.is-empty {
    visibility: hidden;
}
@media (max-width: 700px) {
    .client-week-picker__top {
        align-items: flex-start;
        flex-wrap: wrap;
    }
    .client-week-days {
        width: 100%;
        overflow: visible;
    }
    .client-week-day {
        width: 100%;
        min-width: 0;
    }
}


.client-password-toggle {
    position: absolute;
    top: 50%;
    right: 10px;
    transform: translateY(-50%);
    border: 0;
    border-radius: 9px;
    padding: 7px 9px;
    background: #ecd4da;
    color: #6d3445;
    font: inherit;
    font-size: .76rem;
    font-weight: 900;
    cursor: pointer;
}
.client-auth-submit,
.client-account__primary,
.client-account__logout {
    border: 0;
    border-radius: 12px;
    padding: 13px 16px;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.client-auth-submit,
.client-account__primary {
    background: var(--color-primary-action);
    color: #fff;
}
.client-auth-submit:disabled {
    opacity: .6;
    cursor: wait;
}
.client-auth-message {
    margin: 0;
    border-radius: 12px;
    padding: 11px 12px;
    font-size: .86rem;
}
.client-auth-message.is-error {
    background: #fff0f1;
    color: #a02f3d;
}
.client-auth-message.is-success {
    background: #edf8f1;
    color: #287044;
}

.client-forgot-password {
    justify-self: end;
    margin-top: -4px;
    border: 0;
    padding: 2px 0;
    background: transparent;
    color: #8b485d;
    font: inherit;
    font-size: .82rem;
    font-weight: 850;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
}

.client-recovery-actions {
    display: grid;
    gap: 9px;
}

.client-recovery-secondary {
    border: 1px solid #d1b5be;
    border-radius: 12px;
    padding: 12px 15px;
    background: #fcf0f2;
    color: #6d3445;
    font: inherit;
    font-weight: 850;
    cursor: pointer;
}

.client-recovery-secondary:disabled {
    opacity: .55;
    cursor: wait;
}

.client-recovery-success-actions {
    display: grid;
    gap: 9px;
    margin-top: 4px;
}

.client-account__profile {
    display: grid;
    grid-template-columns: repeat(3, minmax(0,1fr));
    gap: 10px;
    margin: 20px 0;
}
.admin-booking-card__client-heading{display:flex;align-items:center;gap:8px}
.client-account__profile div {
    padding: 13px;
    border-radius: 14px;
    background: #faf5f7;
}
.client-account__profile span,
.client-account__profile strong {
    display: block;
}
.client-account__profile span {
    margin-bottom: 5px;
    color: #8a7078;
    font-size: .72rem;
    font-weight: 850;
    text-transform: uppercase;
}
.client-account__profile strong {
    overflow-wrap: anywhere;
    color: #4d363e;
    font-size: .9rem;
}
.client-account__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 24px;
}
.client-account__logout {
    background: var(--color-primary-action);
    color: #fff;
}
.client-account__referral-button {
    flex: 1 1 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    width: 100%;
    border: 1px solid var(--color-primary-action);
    border-radius: 13px;
    padding: 13px 15px;
    background: var(--color-primary-action);
    color: #fff;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
    box-shadow: 0 7px 18px rgba(83, 48, 58, .05);
}
.client-account__referral-button:hover {
    border-color: #b9798e;
    background: linear-gradient(135deg, #f9e4e8, #eccbd6);
}
.client-account__referral-button:disabled {
    opacity: .6;
    cursor: wait;
}
.client-waitlist-submit-button,
.client-waitlist-submit-button:hover,
.client-waitlist-submit-button:focus-visible,
.client-waitlist-submit-button:disabled {
    background: var(--color-primary-action);
    background-color: var(--color-primary-action);
    color: #fff;
    opacity: 1;
    filter: none;
}
.client-waitlist-submit-button:disabled {
    cursor: not-allowed;
}
.client-account__referral-summary {
    display: grid;
    gap: 9px;
    margin: 18px 0 22px;
    border: 1px solid #ead9de;
    border-radius: 16px;
    padding: 15px;
    background: linear-gradient(145deg, #fffafb, #fbf1f4);
}
.client-account__referral-summary strong {
    color: #633b49;
    font-size: .94rem;
}
.client-account__referral-summary p {
    margin: 0;
    color: #80666e;
    font-size: .82rem;
    line-height: 1.45;
}
.client-account__referral-summary.is-ready {
    border-color: #d6b0bd;
    background: linear-gradient(145deg, #fff7fa, #f8e6ec);
}
.client-account__referral-summary.is-reserved {
    border-color: #d9c5a5;
    background: linear-gradient(145deg, #fffaf0, #f8efe0);
}
.client-referral-invite {
    border-radius: 12px;
    padding: 11px 12px;
    background: #f8e7ec;
    color: #fff;
    font-size: .84rem;
    line-height: 1.45;
}
.client-account__appointment-discount {
    margin-top: 7px !important;
    color: #287044 !important;
    font-weight: 850;
}
.booking-modal__discount {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
}
.booking-modal__discount span {
    color: #287044;
    font-weight: 850;
}
.booking-modal__discount strong {
    color: #287044;
}
.booking-modal__discount s {
    margin-right: 7px;
    color: #9a7d86;
    font-weight: 500;
}
.client-account__edit-profile {
    flex: 1 1 100%;
    display: grid;
    grid-template-columns: 42px minmax(0, 1fr) 28px;
    align-items: center;
    gap: 11px;
    width: 100%;
    border: 1px solid #eacdd5;
    border-radius: 16px;
    padding: 12px 14px;
    background: var(--color-primary-action);
    color: #fff;
    text-align: left;
    font: inherit;
    cursor: pointer;
    box-shadow: 0 7px 18px rgba(83, 48, 58, .05);
}
.client-account__edit-profile-icon {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: rgba(255,255,255,.18);
    color: #fff;
    font-size: 1.1rem;
    font-weight: 900;
}
.client-account__edit-profile > span:nth-child(2) {
    min-width: 0;
    display: grid;
    gap: 2px;
}
.client-account__edit-profile strong {
    color: #fff;
    font-size: .91rem;
}
.client-account__edit-profile small {
    color: rgba(255,255,255,.82);
    font-size: .71rem;
}
.client-account__edit-profile-arrow {
    color: #fff;
    font-size: 1.35rem;
    font-weight: 900;
}

.client-profile-editor {
    width: min(540px, calc(100% - 28px));
}
.client-profile-editor__form {
    display: grid;
    gap: 14px;
}
.client-profile-editor__form label {
    display: grid;
    gap: 7px;
    color: #5f454d;
    font-size: .85rem;
    font-weight: 800;
}
.client-profile-editor__form input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #dbc5cc;
    border-radius: 12px;
    padding: 12px 13px;
    background: #fff;
    color: #35272c;
    font: inherit;
}
.client-profile-editor__form input:focus {
    outline: none;
    border-color: #a86175;
    box-shadow: 0 0 0 3px rgba(168, 97, 117, .1);
}
.client-profile-editor__hint {
    color: #9a7d86;
    font-weight: 500;
    font-size: .72rem;
}
.client-profile-editor__actions {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 9px;
    margin-top: 4px;
}
.client-profile-editor__save,
.client-profile-editor__cancel {
    border: 0;
    border-radius: 13px;
    padding: 13px 15px;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.client-profile-editor__save {
    background: linear-gradient(135deg, #8d4960, #6e3447);
    color: #fff;
}
.client-profile-editor__cancel {
    background: #eacdd6;
    color: #6d4853;
}
.client-profile-editor__save:disabled,
.client-profile-editor__cancel:disabled {
    opacity: .6;
    cursor: wait;
}
.client-account__section {
    margin-top: 22px;
}
.client-account__section h3 {
    margin: 0 0 12px;
    color: #4a343b;
}
.client-account__appointments {
    display: grid;
    gap: 10px;
}
.client-account__appointment {
    display: grid;
    grid-template-columns: minmax(0,1fr) auto;
    gap: 14px;
    align-items: center;
    width: 100%;
    box-sizing: border-box;
    padding: 14px;
    border: 1px solid #eadde1;
    border-radius: 14px;
    background: #fff;
    color: inherit;
    text-align: left;
    font: inherit;
}
.client-account__appointment.is-editable {
    cursor: pointer;
    transition: transform .16s ease, box-shadow .16s ease, border-color .16s ease;
}
.client-account__appointment.is-editable:hover {
    transform: translateY(-1px);
    border-color: #c995a5;
    box-shadow: 0 8px 22px rgba(83,48,58,.08);
}
.client-account__appointment-hint {
    margin-top: 7px !important;
    color: #9a5368 !important;
    font-weight: 800;
}
.client-account__appointment strong,
.client-account__appointment span {
    display: block;
}
.client-account__appointment span {
    margin-top: 4px;
    color: #80666e;
    font-size: .82rem;
}
.client-account__status {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    border-radius: 999px;
    padding: 7px 10px;
    background: #f3e7ea;
    color: #6d3445;
    font-size: .72rem;
    font-weight: 900;
    white-space: nowrap;
}
.client-edit-actions {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
    margin-top: 16px;
}
.client-edit-cancel {
    width: 100%;
    border: 1px solid #d8a6b3;
    border-radius: 13px;
    padding: 13px 16px;
    background: #f7dde1;
    color: #a23f4d;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.client-edit-cancel:disabled {
    opacity: .6;
    cursor: wait;
}
.client-edit-current {
    margin: 14px 0 4px;
    padding: 13px 14px;
    border-radius: 13px;
    background: #faf5f7;
    color: #6d4a55;
}
.client-edit-current strong,
.client-edit-current span {
    display: block;
}
.client-edit-current span {
    margin-bottom: 4px;
    font-size: .72rem;
    font-weight: 850;
    text-transform: uppercase;
    color: #9a6c79;
}

.client-account__empty {
    padding: 18px;
    border-radius: 14px;
    background: #faf5f7;
    color: #80666e;
    text-align: center;
}

.client-booking-gate {
    position: relative;
    overflow: hidden;
    padding: clamp(28px, 5vw, 46px);
    border: 1px solid rgba(125, 78, 91, 0.13);
    border-radius: 26px;
    background:
        radial-gradient(circle at top right, rgba(188, 112, 136, .18), transparent 20rem),
        linear-gradient(145deg, #fff, #fbf4f6);
    box-shadow: 0 20px 55px rgba(83, 48, 58, .09);
}
.client-booking-gate__badge {
    display: inline-flex;
    margin-bottom: 14px;
    border-radius: 999px;
    padding: 7px 11px;
    background: #f2e0e6;
    color: #8a465b;
    font-size: .72rem;
    font-weight: 900;
    letter-spacing: .09em;
    text-transform: uppercase;
}
.client-booking-gate h3 {
    max-width: 660px;
    margin: 0;
    color: #35272c;
    font-size: clamp(1.75rem, 4vw, 2.65rem);
    line-height: 1.08;
}
.client-booking-gate > p {
    max-width: 650px;
    margin: 15px 0 0;
    color: #755961;
    font-size: 1rem;
    line-height: 1.65;
}
.client-booking-gate__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 11px;
    margin-top: 24px;
}
.client-booking-gate__primary,
.client-booking-gate__secondary {
    border-radius: 13px;
    padding: 13px 18px;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.client-booking-gate__primary {
    border: 0;
    background: var(--color-primary-action);
    color: #fff;
    box-shadow: 0 10px 24px rgba(109, 52, 69, .2);
}
.client-booking-gate__secondary {
    border: 1px solid #d7c0c7;
    background: #fff;
    color: #6d3445;
}
.client-booking-gate__benefits {
    display: grid;
    grid-template-columns: repeat(3, minmax(0,1fr));
    gap: 10px;
    margin-top: 28px;
}
.client-booking-gate__benefits div {
    padding: 14px;
    border-radius: 14px;
    background: rgba(255,255,255,.8);
    border: 1px solid rgba(125, 78, 91, .09);
}
.client-booking-gate__benefits strong,
.client-booking-gate__benefits span {
    display: block;
}
.client-booking-gate__benefits strong {
    color: #5a3e47;
    font-size: .86rem;
}
.client-booking-gate__benefits span {
    margin-top: 4px;
    color: #8a7078;
    font-size: .75rem;
    line-height: 1.4;
}
.client-booking-panel {
    padding: clamp(22px, 4vw, 34px);
    border: 1px solid rgba(125, 78, 91, .13);
    border-radius: 24px;
    background: #fff;
    box-shadow: 0 18px 50px rgba(83,48,58,.08);
}
.client-booking-panel__welcome {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 18px;
    margin-bottom: 22px;
}
.client-booking-panel__welcome h3 {
    margin: 4px 0 0;
    color: #35272c;
    font-size: clamp(1.5rem, 3vw, 2rem);
}
.client-booking-panel__welcome p {
    margin: 8px 0 0;
    color: #80666e;
}
.client-booking-panel__account {
    border: 1px solid #dbc5cc;
    border-radius: 12px;
    padding: 10px 13px;
    background: #faf5f7;
    color: #6d3445;
    font: inherit;
    font-weight: 850;
    cursor: pointer;
    white-space: nowrap;
}
.client-booking-panel__identity {
    display: grid;
    grid-template-columns: repeat(2, minmax(0,1fr));
    gap: 10px;
    margin-bottom: 20px;
}
.client-booking-panel__identity div {
    padding: 12px 13px;
    border-radius: 13px;
    background: #faf5f7;
}
.client-booking-panel__identity span,
.client-booking-panel__identity strong {
    display: block;
}
.client-booking-panel__identity span {
    margin-bottom: 4px;
    color: #8a7078;
    font-size: .7rem;
    font-weight: 850;
    text-transform: uppercase;
}
.client-booking-panel__identity strong {
    color: #4d363e;
    font-size: .87rem;
    overflow-wrap: anywhere;
}
.client-booking-panel__service {
    display: grid;
    gap: 8px;
}
.client-booking-panel__service label {
    color: #5f454d;
    font-size: .86rem;
    font-weight: 900;
}
.client-booking-panel__service select {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #dbc5cc;
    border-radius: 13px;
    padding: 13px 14px;
    background: #fff;
    color: #35272c;
    font: inherit;
}
.client-booking-panel__continue {
    width: 100%;
    margin-top: 17px;
    border: 0;
    border-radius: 13px;
    padding: 14px 18px;
    background: var(--color-primary-action);
    color: #fff;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.client-booking-panel__continue:disabled {
    opacity: .55;
    cursor: not-allowed;
}

.client-session-loading {
    padding: 32px;
    border-radius: 22px;
    background: #fff;
    color: #80666e;
    text-align: center;
    box-shadow: 0 16px 42px rgba(83,48,58,.06);
}
@media (max-width: 760px) {
    .client-booking-gate__benefits {
        grid-template-columns: 1fr;
    }
    .client-booking-panel__welcome {
        flex-direction: column;
    }
    .client-booking-panel__account {
        width: 100%;
    }
    .client-booking-panel__identity {
        grid-template-columns: 1fr;
    }
    .client-navbar-actions {
        gap: 5px;
    }
    .client-auth-button,
    .client-account-button {
        padding: 8px 10px;
        font-size: .78rem;
    }
    .client-account__profile {
        grid-template-columns: 1fr;
    }
    .client-account__appointment {
        grid-template-columns: 1fr;
    }
    .client-profile-editor__actions {
        grid-template-columns: 1fr;
    }
}
`,rn=`
.client-week-days, .admin-manual-week-days, .admin-agenda-date-picker__week-days { display: none !important; }
.client-month-calendar, .admin-manual-month-calendar { display: block !important; }
.client-week-picker__calendar-button, .admin-manual-week-picker__month button { display: none !important; }
.client-week-picker__top > .client-week-picker__navs, .admin-manual-week-picker__top > .admin-manual-week-picker__navs { display: none !important; }
`,an=`
                .client-logged-page {
                    min-height: 100vh;
                    background: #fff8fa;
                    padding: 24px 0 64px;
                }
                .client-logged-page--account-section {
                    min-height: 0 !important;
                    padding-bottom: 0 !important;
                }
                .client-logged-header {
                    width: min(1160px, calc(100% - 32px));
                    margin: 0 auto 22px;
                    display: flex;
                    flex-direction: column;
                    align-items: stretch;
                    gap: 16px;
                    padding: 14px 16px;
                    border: 1px solid rgba(125, 78, 91, .12);
                    border-radius: 18px;
                    background: #fff;
                    box-shadow: 0 10px 28px rgba(83, 48, 58, .06);
                }
                .client-logged-header__brand {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    min-width: 0;
                    flex: 1 1 auto;
                }
                .client-logged-header__brand img {
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                    object-fit: cover;
                }
                .client-logged-header__brand strong,
                .client-logged-header__brand span {
                    display: block;
                }
                .client-logged-header__brand strong {
                    color: #4d363e;
                    font-size: .98rem;
                }
                .client-logged-header__brand span {
                    margin-top: 2px;
                    color: #8a7078;
                    font-size: .76rem;
                }
                .client-logged-header__top { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
                .client-logged-header__brand > div { min-width: 0; }
                .client-logged-header__brand strong,
                .client-logged-header__brand span { overflow: visible; white-space: normal; }
                .client-logged-header__actions {
                    display: flex;
                    width: auto;
                    flex: 0 0 auto;
                    margin-left: auto;
                    align-items: center;
                }
                .client-logged-header__actions button {
                    border: 0;
                    border-radius: 14px;
                    padding: 16px 18px;
                    font: inherit;
                    font-size: 1.02rem;
                    font-weight: 850;
                    cursor: pointer;
                }
                .client-logged-header__appointments {
                    background: #6d3445;
                    color: #fff;
                    width: min(440px, 100%);
                    margin-top: 14px;
                }
                .client-account-nav {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 10px;
                    margin-top: 14px;
                }
                .client-account-nav button {
                    min-height: 54px;
                    border: 1px solid #eacdd7;
                    border-radius: 14px;
                    background: #f8e3e9;
                    color: #6d3445;
                    font: inherit;
                    font-weight: 800;
                    cursor: pointer;
                }
                .client-account-nav button:hover,
                .client-account-nav button.is-active { background: #6d3445; color: #fff; }
                .client-account__section-title { margin: 22px 0 12px; color: #5f3c47; }
                .client-account__appointment { cursor: default; }
                .client-account__appointment.is-editable { cursor: pointer; }
                .client-account__appointment.is-history { opacity: .92; }
                .client-account__status.status-confirmed { background: #e7f7eb; color: #397348; }
                .client-account__status.status-pending { background: #fff5d9; color: #8a6500; }
                .client-account__status.status-completed { background: #e8f0ff; color: #315c9b; }
                .client-account__status.status-cancelled { background: #fff0f0; color: #a85454; }
                .client-account__status.status-no-show { background: #f2edf4; color: #725d78; }
                .client-waitlist-field { display: grid; gap: 6px; margin: 12px 0; color: #6d3445; font-weight: 700; }
                .client-waitlist-field select { border: 1px solid #ead9df; border-radius: 10px; padding: 10px; font: inherit; }
                .client-waitlist-services { margin: 14px 0 18px; }
                .client-waitlist-services .service-card { padding: 22px 20px; }
                .client-waitlist-services .service-card.is-selected { border-color: #9a5368; box-shadow: 0 0 0 2px rgba(154,83,104,.12); }
                .client-waitlist-services .service-card__button[aria-pressed="true"] { background: var(--color-primary-action); color: #fff; }
                .client-waitlist-calendar { margin: 12px 0; }
                .client-waitlist-request { display: grid; gap: 4px; border: 1px solid #ead9df; border-radius: 12px; padding: 12px; margin-top: 8px; color: #6d5961; }
                .client-waitlist-request strong { color: #5f3c47; }
                .client-waitlist-request button { justify-self: start; border: 0; background: transparent; color: #a85454; font-weight: 700; cursor: pointer; padding: 4px 0; }
                .client-logged-header__actions {
                    gap: 9px;
                }
                .client-push-bell {
                    position: relative;
                    flex: 0 0 auto !important;
                    width: 48px !important;
                    padding: 10px !important;
                    border: 1px solid #eacdd7 !important;
                    background: #fcf0f2 !important;
                    color: #6d3445;
                    font-size: 1.3rem !important;
                }
                .client-push-bell.is-enabled { background: #f0faf2 !important; border-color: #9bcaa3 !important; color: #397348; }
                .client-push-bell.is-loading { background: #f3e2e8 !important; border-color: #eacdd7 !important; color: #a58d96; cursor: wait; opacity: .8; }
                .client-push-hint { margin: 6px 0 0; color: #8a7078; font-size: .75rem; text-align: right; }
                .client-notification-badge { position: absolute; top: -5px; right: -5px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 999px; background: #b94b70; color: #fff; font-size: .68rem; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; }
                .client-notifications-modal { max-height: min(78vh, 680px); overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; touch-action: pan-y; }
                .client-notifications-modal__header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
                .client-notifications-modal__header button { border: 0; background: transparent; color: #a54870; font: inherit; font-size: .78rem; cursor: pointer; }
                .client-notifications-list { display: grid; gap: 8px; margin-top: 14px; }
                .client-notification-push-control { display: flex; align-items: center; justify-content: space-between; gap: 12px; border: 1px solid #cdb57a; border-radius: 12px; padding: 12px 14px; margin-top: 14px; background: #fffdf9; }
                .client-notification-push-control__copy { display: grid; gap: 3px; }
                .client-notification-push-control__copy strong { font-size: .9rem; }
                .client-notification-push-control__copy span { color: #806c74; font-size: .76rem; }
                .client-notification-push-toggle { position: relative; flex: 0 0 auto; width: 54px; height: 30px; border: 0; border-radius: 999px; padding: 0; background: #bd5364; cursor: pointer; transition: background .2s ease; }
                .client-notification-push-toggle.is-active { background: #4d9b68; }
                .client-notification-push-toggle:disabled { cursor: wait; opacity: .65; }
                .client-notification-push-toggle::after { content: ""; position: absolute; top: 4px; left: 4px; width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.2); transition: transform .2s ease; }
                .client-notification-push-toggle.is-active::after { transform: translateX(24px); }
                .client-notification-item { display: grid; gap: 4px; width: 100%; text-align: left; border: 1px solid #eacdd7; border-radius: 12px; padding: 12px; background: #fcf0f2; color: #382d31; font: inherit; cursor: pointer; }
                .client-notification-item.is-unread { background: #f8e3e9; border-color: #cdb57a; }
                .client-notification-item strong { font-size: .92rem; }
                .client-notification-item p, .client-notification-item small { margin: 0; color: #806c74; }
                .client-notification-item small { font-size: .72rem; }
                .client-push-settings { display: grid; gap: 5px; border-top: 1px solid #ead9df; padding-top: 12px; }
                .client-push-settings button { justify-self: start; border: 0; border-radius: 999px; padding: 7px 12px; background: #ca3d84; color: #fff; font: inherit; cursor: pointer; }
                .client-logged-page .services {
                    padding-top: 4px;
                }
                .client-next-appointment {
                    width: min(1160px, calc(100% - 32px));
                    margin: 0 auto 18px;
                    padding: 13px 16px;
                    border: 1px solid #cdb57a;
                    border-radius: 14px;
                    background: #fffdf8;
                    color: #5f3c47;
                    text-align: center;
                    box-sizing: border-box;
                }
                .client-next-appointment p { margin: 0 0 8px; font-size: .86rem; line-height: 1.45; }
                .client-next-appointment > strong { display: block; font-size: .95rem; }
                .client-next-appointment__status { display: block; margin: 9px auto 0; padding: 6px 10px; border-radius: 999px; font-size: .78rem; font-weight: 800; }
                .client-next-appointment__status.is-scheduled { background: #fff5d9; color: #8a6500; }
                .client-next-appointment__status.is-confirmed { background: #e7f7eb; color: #397348; }
                .client-logged-page .services__grid {
                    gap: 18px;
                }
                .client-logged-page .service-card {
                    padding: 28px 24px;
                    min-height: unset;
                }
                .client-logged-page .service-card__button {
                    width: 100%;
                    box-sizing: border-box;
                    cursor: pointer;
                    font: inherit;
                }
                @media (max-width: 700px) {
                    .client-logged-header {
                        align-items: stretch;
                    }
                    .client-logged-header__actions {
                        width: auto;
                    }
                }
            `,on=`.client-reminder-overlay{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:20px;background:rgba(42,30,31,.42);backdrop-filter:blur(3px)}.client-reminder-modal{width:min(560px,100%);max-height:min(760px,calc(100vh - 40px));overflow:auto;background:#fffdfc;color:#2b2423;border:1px solid #dca997;border-radius:28px;box-shadow:0 24px 70px rgba(53,30,24,.28)}.client-reminder-modal__header{display:flex;align-items:center;gap:14px;padding:20px 24px;border-bottom:1px solid #f0d9d1}.client-reminder-modal__header img{width:58px;height:58px;object-fit:contain}.client-reminder-modal__header div{display:flex;flex-direction:column;gap:2px}.client-reminder-modal__header strong{font:600 1.2rem/1.2 Georgia,serif}.client-reminder-modal__header span{color:#a56f61;font-size:.92rem;letter-spacing:.06em}.client-reminder-modal__close{margin-left:auto;border:0;background:transparent;color:#9b6d61;font-size:2rem;line-height:1;cursor:pointer;padding:4px 8px}.client-reminder-modal__body{padding:28px 30px 30px}.client-reminder-modal__body h1{margin:0 0 24px;color:#754c43;font:600 clamp(1.45rem,4vw,2rem)/1.2 Georgia,serif}.client-reminder-modal__body p{margin:0 0 16px;font-size:1.08rem;line-height:1.55}.client-reminder-modal__body p:first-of-type{font-weight:700;font-size:1.18rem}.client-reminder-modal__body dl{margin:24px 0}.client-reminder-modal__body dl div{display:flex;justify-content:space-between;gap:18px;padding:14px 0;border-bottom:1px solid #f1e1dc}.client-reminder-modal__body dt{color:#8f6459}.client-reminder-modal__body dd{margin:0;text-align:right;font-weight:700}.client-reminder-modal__action{border:1px solid #c98e7b;border-radius:999px;background:#f7dde1;color:#754c43;padding:12px 18px;font:inherit;font-weight:700;cursor:pointer}.client-reminder-modal__action:disabled{opacity:.5;cursor:default}@media(max-width:600px){.client-reminder-overlay{padding:12px}.client-reminder-modal{max-height:calc(100vh - 24px);border-radius:22px}.client-reminder-modal__header{padding:16px 18px}.client-reminder-modal__body{padding:22px 20px 24px}.client-reminder-modal__body p{font-size:1rem}.client-reminder-modal__body dl div{align-items:flex-start;flex-direction:column;gap:5px}.client-reminder-modal__body dd{text-align:left}}`,sn=`
                @media (max-width: 700px) {
                    .home {
                        min-height: 100%;
                        width: 100%;
                        max-width: 100%;
                        overflow-x: hidden;
                    }

                    @supports (height: 100svh) {
                        .home {
                            min-height: 100svh;
                        }
                    }

                    @media (display-mode: standalone), (display-mode: fullscreen) {
                        .home {
                            min-height: 100%;
                        }
                    }

                    html,
                    body,
                    #root {
                        width: 100%;
                        max-width: 100%;
                        overflow-x: hidden;
                    }

                    .home,
                    .home > * {
                        max-width: 100%;
                        box-sizing: border-box;
                    }

                    .home > .hero,
                    .home > .hero *,
                    .home > .hero *::before,
                    .home > .hero *::after {
                        animation: none !important;
                        animation-delay: 0s !important;
                    }

                    .home > .hero {
                        min-height: 100vh !important;
                        min-height: 100svh !important;
                        height: 100vh !important;
                        height: 100svh !important;
                        padding-bottom: 0 !important;
                        margin-bottom: 0 !important;
                        box-sizing: border-box;
                    }

                    .home > .hero .hero__content {
                        padding-bottom: 0 !important;
                        margin-bottom: 0 !important;
                    }

                    .home > .hero .hero__content > div:last-of-type {
                        margin-bottom: 0 !important;
                    }
                }
            `,$=t();function cn({site:e}){let{adminLoginEmail:t,adminLoginError:n,adminLoginPassword:r,isSubmittingAdminLogin:i,setAdminLoginEmail:a,setAdminLoginPassword:o,setShowAdminLogin:s,showAdminLogin:c,submitAdminLogin:l}=e;return c&&$.jsx(`div`,{className:`client-modal-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&!i&&s(!1)},children:$.jsxs(`section`,{className:`client-modal client-modal--auth`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`admin-login-modal-title`,children:[$.jsx(`button`,{className:`client-modal__close`,type:`button`,"aria-label":`Fechar login ADM`,onClick:()=>s(!1),disabled:i,children:`×`}),$.jsx(`span`,{className:`client-modal__eyebrow`,children:`Área administrativa`}),$.jsx(`h2`,{id:`admin-login-modal-title`,children:`Acesso da Mirian`}),$.jsx(`p`,{children:`Entre com o e-mail e a senha cadastrados no painel.`}),$.jsxs(`form`,{className:`client-auth-form`,onSubmit:e=>void l(e),children:[$.jsxs(`label`,{children:[`E-mail`,$.jsx(`input`,{type:`email`,autoComplete:`username`,value:t,onChange:e=>a(e.target.value),required:!0})]}),$.jsxs(`label`,{children:[`Senha`,$.jsx(`input`,{type:`password`,autoComplete:`current-password`,value:r,onChange:e=>o(e.target.value),required:!0})]}),n&&$.jsx(`p`,{className:`client-auth-message is-error`,role:`alert`,children:n}),$.jsx(`button`,{className:`client-auth-submit`,type:`submit`,disabled:i,children:i?`Entrando...`:`Entrar no painel`})]})]})})}function ln({site:e}){let{availableTimes:t,bookingError:n,bookingStep:r,calendarMonth:i,cancelEditingClientAppointment:a,closeBooking:o,confirmBooking:s,editingClientAppointment:c,getMonthCalendarCells:u,isCancellingClientAppointment:d,isConfirmingBooking:f,isLoadingAppointments:p,moveBookingWeek:m,moveCalendarMonth:h,openMonthCalendar:g,referralDiscountAppliesToCurrentBooking:_,selectBookingDate:v,selectedDate:y,selectedServiceDiscountedPriceCents:x,selectedTime:S,setBookingError:C,setSelectedTime:w,showMonthCalendar:T,today:E,visibleWeekDates:D,weekReferenceDate:O}=e;return z.useEffect(()=>{r===2&&document.querySelector(`.home--client-panel`)?.scrollTo({top:0})},[r]),r===2&&$.jsx(`div`,{className:`booking-modal`,children:$.jsxs(`div`,{className:`booking-modal__content`,children:[$.jsx(`button`,{className:`booking-modal__close`,type:`button`,onClick:o,"aria-label":`Fechar agenda`,children:`×`}),$.jsx(`span`,{className:`section-label`,children:c?`Editar agendamento`:`Escolha data e horário`}),$.jsx(`h3`,{children:c?`Escolha o novo dia e horário`:`Quando fica melhor para você?`}),c&&$.jsxs(`div`,{className:`client-edit-current`,children:[$.jsx(`span`,{children:`Agendamento atual`}),$.jsxs(`strong`,{children:[new Date(`${c.appointment_date}T12:00:00`).toLocaleDateString(`pt-BR`),` às `,String(c.start_time).slice(0,5)]})]}),$.jsxs(`div`,{className:`client-week-picker`,children:[$.jsxs(`div`,{className:`client-week-picker__top`,children:[$.jsxs(`div`,{className:`client-week-picker__month`,children:[$.jsx(`strong`,{children:N(y||O).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{className:`client-week-picker__calendar-button`,type:`button`,onClick:g,"aria-label":`Abrir calendário do mês`,children:`📅`})]}),$.jsxs(`div`,{className:`client-week-picker__navs`,children:[$.jsx(`button`,{className:`client-week-picker__nav`,type:`button`,onClick:()=>m(-1),"aria-label":`Semana anterior`,children:`‹`}),$.jsx(`button`,{className:`client-week-picker__nav`,type:`button`,onClick:()=>m(1),"aria-label":`Próxima semana`,children:`›`})]})]}),T&&$.jsxs(`div`,{className:`client-month-calendar`,children:[$.jsxs(`div`,{className:`client-month-calendar__header`,children:[$.jsx(`button`,{className:`client-week-picker__nav`,type:`button`,onClick:()=>h(-1),"aria-label":`Mês anterior`,children:`‹`}),$.jsx(`strong`,{children:i.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{className:`client-week-picker__nav`,type:`button`,onClick:()=>h(1),"aria-label":`Próximo mês`,children:`›`})]}),$.jsx(`div`,{className:`client-month-calendar__weekdays`,children:[`Dom`,`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsx(`div`,{className:`client-month-calendar__grid`,children:u().map((e,t)=>{if(!e)return $.jsx(`span`,{className:`client-month-calendar__day is-empty`},`empty-${t}`);let n=e<E,r=b(e);return $.jsx(`button`,{type:`button`,disabled:n||r,"aria-label":r?`${N(e).toLocaleDateString(`pt-BR`)}: indisponível para agendamento`:void 0,className:[`client-month-calendar__day`,e===y?`is-selected`:``,n?`is-past`:``,r?`is-blocked`:``].filter(Boolean).join(` `),onClick:()=>v(e),children:N(e).getDate()},e)})})]}),$.jsx(`div`,{className:`client-week-days`,children:[{dates:D.slice(0,4),rowClass:`client-week-days__row--four`},{dates:D.slice(4,7),rowClass:`client-week-days__row--three`}].map((e,t)=>$.jsx(`div`,{className:`client-week-days__row ${e.rowClass}`,children:e.dates.map(e=>{let t=N(e),n=e<E,r=b(e);return $.jsxs(`button`,{type:`button`,disabled:n||r,"aria-label":r?`${N(e).toLocaleDateString(`pt-BR`)}: indisponível para agendamento`:void 0,className:[`client-week-day`,e===y?`is-selected`:``,n?`is-past`:``,r?`is-blocked`:``].filter(Boolean).join(` `),onClick:()=>v(e),children:[$.jsx(`span`,{children:t.toLocaleDateString(`pt-BR`,{weekday:`short`}).replace(`.`,``)}),$.jsx(`strong`,{children:t.toLocaleDateString(`pt-BR`,{day:`2-digit`,month:`2-digit`})})]},e)})},`week-row-${t}`))}),$.jsxs(`div`,{className:`client-week-times`,children:[$.jsx(`p`,{className:`client-week-times__title`,children:y?`Horários disponíveis em ${N(y).toLocaleDateString(`pt-BR`)}`:`Escolha um dia`}),n&&$.jsx(`p`,{className:`booking-modal__error`,children:n}),p?$.jsx(`p`,{children:`Carregando horários disponíveis...`}):y&&t.length>0?$.jsx(`div`,{className:`booking-times`,children:t.map(e=>$.jsx(`button`,{className:S===e?`booking-time booking-time--selected`:`booking-time`,type:`button`,onClick:()=>{w(e),C(``)},children:e},e))}):y?$.jsxs(`div`,{className:`booking-times__empty`,children:[$.jsx(`strong`,{children:`Nenhum horário disponível neste dia.`}),$.jsx(`span`,{children:`Toque em outro dia da semana para consultar os horários.`})]}):null]}),$.jsxs(`div`,{className:`client-edit-actions`,children:[S&&_&&x!==null&&$.jsxs(`p`,{className:`booking-modal__discount`,children:[`30% de desconto por indicação: `,l(x)]}),$.jsx(`button`,{className:`booking-modal__button primary-action`,type:`button`,disabled:!y||!S||f,onClick:()=>void s(),children:f?`Salvando...`:c?`Salvar novo dia e horário`:`Confirmar agendamento`}),c&&$.jsx(`button`,{className:`client-edit-cancel`,type:`button`,disabled:d,onClick:()=>void a(),children:d?`Cancelando...`:`Cancelar agendamento`})]})]})]})})}function un({date:e,className:t=``}){let n=new Date(`${e}T12:00:00`).toLocaleDateString(`pt-BR`,{month:`long`});return $.jsxs(`span`,{className:`nail-date ${t}`,"aria-hidden":`true`,children:[$.jsx(`b`,{children:e.slice(8,10)}),$.jsx(`span`,{children:n})]})}function dn(e){return new Date(`${e}T12:00:00`).toLocaleDateString(`pt-BR`,{weekday:`long`,day:`2-digit`,month:`2-digit`,year:`numeric`})}function er(){let[e,t]=z.useState(void 0),[n,r]=z.useState(``),[i,a]=z.useState(!1),[o,s]=z.useState(``);if(z.useEffect(()=>{let e=!0;return j().then(n=>{e&&t(n)}),()=>{e=!1}},[]),e===void 0)return null;async function c(){let e=x(n);e?(a(!0),s(``),await g(e)?t(e):s(`Não foi possível salvar. Se a data já estiver cadastrada, fale com a Mirian.`),a(!1)):s(`Digite a data completa, por exemplo 05/03/1970.`)}return e?$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Data de nascimento`}),$.jsx(`strong`,{children:E(e)}),$.jsx(`small`,{children:`Para corrigir, fale com a Mirian.`})]}):$.jsxs(`div`,{className:`client-push-settings`,children:[$.jsx(`strong`,{children:`Data de nascimento`}),$.jsx(`input`,{type:`text`,inputMode:`numeric`,autoComplete:`bday`,placeholder:`dd/mm/aaaa`,"aria-label":`Data de nascimento`,value:n,onChange:e=>{r(k(e.target.value)),s(``)},style:{font:`inherit`,padding:`10px 12px`,borderRadius:12,border:`1px solid #dca997`,width:`100%`,boxSizing:`border-box`}}),$.jsx(`span`,{children:`Confira antes de salvar: depois, só a Mirian pode mudar.`}),o&&$.jsx(`p`,{className:`client-auth-message is-error`,children:o}),$.jsx(`button`,{type:`button`,disabled:i,onClick:()=>void c(),children:i?`Salvando...`:`Salvar data`})]})}function tr({site:e}){let{cancelClientWaitlistRequest:t,clientAccountSection:n,clientAppointments:r,clientProfile:i,clientPushState:a,clientUserEmail:o,clientUserId:c,clientWaitlistDate:l,clientWaitlistError:u,clientWaitlistLoading:f,clientWaitlistMessage:p,clientWaitlistMonth:m,clientWaitlistRequests:h,clientWaitlistSaving:g,clientWaitlistServiceId:_,clientWaitlistServices:y,clientWaitlistTimes:x,createClientWaitlistRequest:S,setClientWaitlistTimes:C,getClientAppointmentDisplayStatus:T,getWaitlistWeek:E,hasOpportunityDeepLink:k,isClientAppointmentEditable:j,isLoadingClientAccount:N,isLoadingReferralSummary:P,logoutClient:F,openClientProfileEditor:I,openEditClientAppointment:L,referralSummary:R,setClientProfile:z,setClientWaitlistDate:ee,setClientWaitlistError:B,setClientWaitlistMonth:V,setClientWaitlistServiceId:H,shareReferralOnWhatsApp:U,showClientAccount:te,toggleClientPush:ne}=e;return te&&c&&!k&&n!==`notifications`&&$.jsx(`div`,{className:`client-account-page-shell`,children:$.jsxs(`section`,{className:`client-modal client-modal--account client-account-page-card${n===`referral`?` client-modal--referral`:n===`appointments`?` client-modal--appointments`:n===`profile`?` client-modal--profile`:` client-modal--waitlist`}`,children:[$.jsx(`span`,{className:`client-modal__eyebrow`,children:n===`referral`?`Programa de indicação`:n===`appointments`?`Área da cliente`:n===`profile`?`Minha conta`:`Meus horários`}),$.jsx(`h2`,{children:n===`referral`?`Indicar uma amiga`:n===`appointments`?`Meus horários`:n===`profile`?`Meu perfil`:n===`waitlist`?`Lista de espera`:i?`Olá, ${i.full_name.split(/\s+/)[0]}!`:`Sua conta`}),N?$.jsx(`div`,{className:`client-account__empty`,children:`Carregando sua conta...`}):i?$.jsxs($.Fragment,{children:[n===`profile`&&$.jsxs(`div`,{className:`client-account__profile`,children:[$.jsx(O,{profileId:i.id,name:i.full_name,path:i.profile_photo_path,editable:!0,onSaved:e=>z(t=>t&&{...t,profile_photo_path:e}),size:84}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Nome`}),$.jsx(`strong`,{children:i.full_name})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Telefone`}),$.jsx(`strong`,{children:s(i.phone)})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`E-mail`}),$.jsx(`strong`,{children:i.email||o})]}),$.jsx(er,{},i.id),$.jsxs(`div`,{className:`client-push-settings`,children:[$.jsx(`strong`,{children:`Notificações push`}),$.jsx(`span`,{children:a===`active`?`Ativadas`:a===`ios-home-screen`?`Adicione à Tela de Início para ativar`:a===`unsupported`?`Indisponíveis neste navegador`:a===`blocked`?`Bloqueadas no navegador`:`Desativadas`}),$.jsx(`button`,{type:`button`,onClick:()=>{a!==`loading`&&ne()},children:a===`active`?`Desativar`:`Ativar`})]})]}),n===`referral`&&P&&!R&&$.jsx(`div`,{className:`client-account__referral-summary`,children:`Carregando suas indicações...`}),n===`referral`&&R&&$.jsxs(`div`,{className:`client-account__referral-summary${R.reward_status===`available`?` is-ready`:R.reward_status===`reserved`?` is-reserved`:``}`,children:[$.jsx(`strong`,{children:`Indique uma amiga e ganhe 30% de desconto na sua próxima manutenção.`}),R.reward_status===`available`?$.jsx(`p`,{children:`Seu desconto de 30% está disponível e será aplicado automaticamente na sua próxima manutenção. Depois de usar, você poderá conquistar outro indicando uma nova amiga.`}):R.reward_status===`reserved`?$.jsx(`p`,{children:`Seu desconto de 30% já está reservado para o próximo agendamento. Ele será consumido somente quando esse atendimento for realizado.`}):R.pending_referrals>0?$.jsxs(`p`,{children:[`Você tem `,R.pending_referrals===1?`uma amiga`:`${R.pending_referrals} amigas`,` indicada`,R.pending_referrals===1?``:`s`,`. O desconto será liberado quando ela realizar o atendimento.`]}):$.jsx(`p`,{children:`Compartilhe seu link pelo WhatsApp. Quando a nova cliente agendar e realizar o serviço, você recebe 30% na próxima manutenção.`})]}),n===`referral`&&$.jsx(`button`,{className:`client-account__referral-button`,type:`button`,disabled:P,onClick:()=>void U(),children:`Compartilhar no WhatsApp`}),n===`profile`&&$.jsx(`div`,{className:`client-account__actions`,children:$.jsxs(`button`,{className:`client-account__edit-profile`,type:`button`,onClick:I,children:[$.jsx(`span`,{className:`client-account__edit-profile-icon`,children:`✎`}),$.jsxs(`span`,{children:[$.jsx(`strong`,{children:`Editar perfil`}),$.jsx(`small`,{children:`Nome, telefone, e-mail e senha`})]}),$.jsx(`span`,{className:`client-account__edit-profile-arrow`,children:`›`})]})}),n===`appointments`&&$.jsxs(`section`,{className:`client-account__section`,id:`client-account-appointments`,children:[$.jsx(`h3`,{className:`client-account__section-title`,children:`Agendamentos`}),r.length>0?$.jsx(`div`,{className:`client-account__appointments`,children:r.map(e=>$.jsxs(`button`,{className:j(e)?`client-account__appointment is-editable`:`client-account__appointment is-history`,type:`button`,disabled:!j(e),onClick:()=>L(e),children:[$.jsx(un,{date:e.appointment_date}),$.jsxs(`div`,{children:[$.jsx(`strong`,{children:e.service_name}),$.jsxs(`span`,{children:[dn(e.appointment_date),!e.completion_recorded_without_time&&$.jsxs($.Fragment,{children:[` às `,String(e.start_time).slice(0,5)]})]}),R?.discounted_appointment_id===e.id&&$.jsx(`span`,{className:`client-account__appointment-discount is-${T(e).className}`,children:`30% de desconto de indicação aplicado`}),j(e)&&$.jsx(`span`,{className:`client-account__appointment-hint`,children:`Toque para alterar dia, horário ou cancelar`})]}),$.jsx(`span`,{className:`client-account__status status-${T(e).className}`,children:T(e).label})]},e.id))}):$.jsx(`div`,{className:`client-account__empty`,children:`Você ainda não possui agendamentos vinculados a esta conta.`})]}),n===`waitlist`&&$.jsxs(`section`,{className:`client-account__section`,children:[$.jsx(`h3`,{className:`client-account__section-title`,children:`Lista de espera`}),$.jsx(M,{services:y,value:_,onChange:e=>{H(e),B(``)}}),$.jsx(`h4`,{children:`Escolha a semana`}),$.jsxs(`div`,{className:`client-month-calendar client-waitlist-calendar`,children:[$.jsxs(`div`,{className:`client-month-calendar__header`,children:[$.jsx(`button`,{className:`client-week-picker__nav`,type:`button`,onClick:()=>V(e=>new Date(e.getFullYear(),e.getMonth()-1,1)),"aria-label":`Mês anterior`,children:`‹`}),$.jsx(`strong`,{children:m.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{className:`client-week-picker__nav`,type:`button`,onClick:()=>V(e=>new Date(e.getFullYear(),e.getMonth()+1,1)),"aria-label":`Próximo mês`,children:`›`})]}),$.jsx(`div`,{className:`client-month-calendar__weekdays`,children:[`Dom`,`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsxs(`div`,{className:`client-month-calendar__grid`,children:[Array.from({length:m.getDay()},(e,t)=>$.jsx(`span`,{},`empty-${t}`)),Array.from({length:new Date(m.getFullYear(),m.getMonth()+1,0).getDate()},(e,t)=>{let n=d(new Date(m.getFullYear(),m.getMonth(),t+1)),r=n<d(new Date),i=b(n);return $.jsx(`button`,{type:`button`,disabled:r||i,className:[`client-month-calendar__day`,l===n?`is-selected`:``,!r&&!i&&v(l).includes(n)?`is-week`:``,r?`is-past`:``,i?`is-blocked`:``].filter(Boolean).join(` `),onClick:()=>{ee(n),C(e=>w(e,n,d(new Date))),B(``)},children:t+1},n)})]})]}),l&&$.jsxs(`p`,{children:[`Semana de `,E(l).start,` a `,E(l).end,`, em qualquer dia.`]}),$.jsx(D,{date:l,today:d(new Date),value:x,onChange:e=>{C(e),B(``)}}),u&&$.jsx(`p`,{className:`client-auth-message is-error`,children:u}),p&&$.jsx(`p`,{className:`client-auth-message is-success`,children:p}),$.jsx(`button`,{type:`button`,className:`client-account__referral-button client-waitlist-submit-button`,disabled:g||!_||!l||!x.length,onClick:()=>void S(),children:g?`Entrando...`:`Entrar na lista de espera`}),$.jsx(`h4`,{children:`Minhas solicitações`}),f?$.jsx(`p`,{children:`Carregando...`}):h.filter(e=>e.status===`active`).length===0?$.jsx(`div`,{className:`client-account__empty`,children:`Nenhuma solicitação encontrada.`}):h.filter(e=>e.status===`active`).map(e=>$.jsxs(`article`,{className:`client-waitlist-request`,children:[$.jsx(`strong`,{children:e.service_name_snapshot}),$.jsxs(`span`,{children:[`Semana: `,new Date(`${e.week_start}T12:00:00`).toLocaleDateString(`pt-BR`),` a `,new Date(`${e.week_end}T12:00:00`).toLocaleDateString(`pt-BR`)]}),e.preferred_times?.length?$.jsxs(`span`,{children:[`Horários: `,A(e.preferred_times)]}):null,$.jsx(`span`,{children:`Na lista de espera`}),$.jsx(`button`,{type:`button`,onClick:()=>void t(e),children:`Sair da lista`})]},e.id))]}),n===`profile`&&$.jsx(`button`,{className:`client-account__logout`,type:`button`,onClick:()=>void F(),children:`Sair da conta`})]}):$.jsx(`div`,{className:`client-account__empty`,children:`Sua conta está autenticada, mas o perfil ainda não foi vinculado. Saia e entre novamente; se continuar, fale com a Mirian.`})]})})}function nr({site:e}){let{authEmail:t,authError:n,authFullName:r,authPassword:i,authPhone:a,authSuccess:o,clientAuthMode:c,isSubmittingAuth:l,openPasswordRecoveryRequest:u,pendingReferralCode:d,resetAuthMessages:f,setAuthEmail:p,setAuthFullName:m,setAuthPassword:h,setAuthPhone:g,setClientAuthMode:_,setShowAuthPassword:v,setShowClientAuth:y,showAuthPassword:b,showClientAuth:x,submitClientAuth:S}=e;return x&&$.jsx(`div`,{className:`client-modal-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&y(!1)},children:$.jsxs(`section`,{className:`client-modal client-modal--auth`,children:[$.jsx(`button`,{className:`client-modal__close`,type:`button`,onClick:()=>y(!1),children:`×`}),$.jsx(`span`,{className:`client-modal__eyebrow`,children:`Área da cliente`}),$.jsx(`h2`,{children:c===`login`?`Entrar na sua conta`:`Criar sua conta`}),$.jsx(`p`,{children:c===`login`?`Acesse seus agendamentos usando seu e-mail e senha.`:`Crie sua conta para manter seus agendamentos vinculados ao seu perfil.`}),d&&c===`signup`&&$.jsx(`p`,{className:`client-referral-invite`,children:`Você recebeu uma indicação. Crie sua conta por aqui para que a Mirian registre a indicação corretamente.`}),$.jsxs(`div`,{className:`client-auth-tabs`,children:[$.jsx(`button`,{className:c===`login`?`is-active`:``,type:`button`,onClick:()=>{_(`login`),v(!1),f()},children:`Entrar`}),$.jsx(`button`,{className:c===`signup`?`is-active`:``,type:`button`,onClick:()=>{_(`signup`),v(!1),f()},children:`Criar conta`})]}),$.jsxs(`form`,{className:`client-auth-form`,onSubmit:S,children:[c===`signup`&&$.jsxs($.Fragment,{children:[$.jsxs(`label`,{children:[`Nome completo`,$.jsx(`input`,{value:r,onChange:e=>m(e.target.value),autoComplete:`name`,maxLength:80,required:!0})]}),$.jsxs(`label`,{children:[`Telefone / WhatsApp`,$.jsx(`input`,{type:`tel`,inputMode:`numeric`,value:a,onChange:e=>g(s(e.target.value)),placeholder:`(00) 00000-0000`,maxLength:15,autoComplete:`tel`,required:!0})]})]}),$.jsxs(`label`,{children:[`E-mail`,$.jsx(`input`,{type:`email`,value:t,onChange:e=>p(e.target.value),autoComplete:`email`,required:!0})]}),$.jsxs(`label`,{children:[`Senha`,$.jsxs(`div`,{className:`client-password-field`,children:[$.jsx(`input`,{type:b?`text`:`password`,value:i,onChange:e=>h(e.target.value),autoComplete:c===`login`?`current-password`:`new-password`,minLength:c===`login`?6:8,required:!0}),$.jsx(`button`,{className:`client-password-toggle`,type:`button`,onClick:()=>v(e=>!e),"aria-label":b?`Ocultar senha`:`Mostrar senha`,children:b?`Ocultar`:`Mostrar`})]})]}),c===`login`&&$.jsx(`button`,{className:`client-forgot-password`,type:`button`,onClick:u,children:`Esqueci minha senha`}),n&&$.jsx(`p`,{className:`client-auth-message is-error`,children:n}),o&&$.jsx(`p`,{className:`client-auth-message is-success`,children:o}),$.jsx(`button`,{className:`client-auth-submit`,type:`submit`,disabled:l,children:l?`Aguarde...`:c===`login`?`Entrar`:`Criar minha conta`})]})]})})}var rr={home:`M3 11l9-7 9 7M5 10v10h14V10`,appointments:`M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2zM4 10h16M9 3v4M15 3v4`,profile:`M16 8a4 4 0 11-8 0 4 4 0 018 0zM4 20c1-4 4-6 8-6s7 2 8 6`,waitlist:`M20 12a8 8 0 11-16 0 8 8 0 0116 0zM12 8v4l3 2`,referral:`M12 20s-8-5-8-11a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z`,bell:`M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4`};function ir({name:e}){return $.jsx(`svg`,{width:`23`,height:`23`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:$.jsx(`path`,{d:rr[e]})})}var ar=[{section:`appointments`,label:`Agenda`,fullName:`Meus agendamentos`},{section:`profile`,label:`Perfil`,fullName:`Meu perfil`},{section:`waitlist`,label:`Espera`,fullName:`Lista de espera`},{section:`referral`,label:`Indicar`,fullName:`Indicar`}];function or({site:e}){let{clientAccountSection:t,clientProfile:n,clientPushError:r,closeClientAccountModal:i,isClientHomeVisible:a,bookingStep:o,closeBooking:s,closeClientProfileEditor:c,loadReferralSummary:l,openClientAppointments:u,setClientAccountSection:d,setClientHomeActive:f,setShowClientAccount:p,setShowIosPushGuide:m,showClientProfileEditor:h,showIosPushGuide:g,unreadClientNotificationCount:_}=e;function v(){o!==1&&s(),h&&c()}return $.jsxs(`header`,{className:`client-logged-header`,children:[$.jsxs(`div`,{className:`client-logged-header__top`,children:[$.jsxs(`div`,{className:`client-logged-header__brand`,children:[$.jsx(`img`,{src:`/demo/logo-mirian.png?v=3`,alt:`Mirian Silva Nail Design`}),$.jsxs(`div`,{children:[$.jsx(`strong`,{children:`Mirian Silva Nail Design`}),$.jsxs(`span`,{children:[`Olá, `,n?.full_name.split(/\s+/)[0]]})]})]}),$.jsx(`div`,{className:`client-logged-header__actions`,onClickCapture:v,children:$.jsxs(`button`,{className:`client-push-bell`,type:`button`,onClick:()=>{f(!1),d(`notifications`),p(!0),l()},"aria-label":`Notificações`,title:`Notificações`,children:[$.jsx(ir,{name:`bell`}),_>0&&$.jsx(`span`,{className:`client-notification-badge`,children:_>9?`9+`:_})]})})]}),$.jsxs(`nav`,{className:`client-account-nav`,"aria-label":`Área da cliente`,onClickCapture:v,children:[$.jsxs(`button`,{className:a?`is-active`:``,"aria-current":a?`page`:void 0,type:`button`,onClick:()=>{i()},children:[$.jsx(ir,{name:`home`}),`Início`]}),ar.map(({section:e,label:n,fullName:r})=>{let i=!a&&t===e;return $.jsxs(`button`,{className:i?`is-active`:``,"aria-current":i?`page`:void 0,"aria-label":r,type:`button`,onClick:()=>{f(!1),e===`appointments`?u():(d(e),e===`profile`?p(!1):(p(!0),e===`referral`&&l()))},children:[$.jsx(ir,{name:e}),n]},e)})]}),r&&$.jsx(`p`,{className:`client-push-hint`,children:r}),g&&$.jsx(`div`,{className:`client-modal-backdrop`,children:$.jsxs(`section`,{className:`client-modal`,role:`dialog`,"aria-modal":`true`,children:[$.jsx(`button`,{className:`client-modal__close`,type:`button`,onClick:()=>m(!1),children:`×`}),$.jsx(`span`,{className:`client-modal__eyebrow`,children:`Ative as notificações no iPhone`}),$.jsx(`h2`,{children:`Adicione este site à Tela de Início`}),$.jsx(`p`,{children:`Toque em Compartilhar → Adicionar à Tela de Início. Depois abra pelo novo ícone e toque novamente no sino.`}),$.jsx(`button`,{type:`button`,className:`booking-modal__button primary-action`,onClick:()=>m(!1),children:`Entendi`})]})})]})}var sr=(e,t)=>{let n=new Date(`${e}T12:00:00`).toLocaleDateString(`pt-BR`,{weekday:`long`});return`${n[0].toUpperCase()}${n.slice(1)} às ${t.slice(0,5)}`};function cr({site:e}){let{clientAccountSection:t,clientProfile:n,clientUserEmail:r,isClientHomeVisible:i,logoutClient:a,nextClientAppointment:o,openClientAppointments:c,openClientProfileEditor:l,services:u,setClientProfile:d,startNewClientBooking:f}=e;return n?i?$.jsxs($.Fragment,{children:[o&&$.jsx(`section`,{className:`client-next-appointment`,"aria-live":`polite`,children:o?$.jsxs($.Fragment,{children:[$.jsx(un,{date:o.appointment_date,className:`client-next-appointment__nail`}),$.jsx(`p`,{children:`Seu próximo horário`}),$.jsx(`strong`,{children:sr(o.appointment_date,o.start_time)}),$.jsx(`b`,{children:o.service_name}),o.confirmation_sent_at&&$.jsx(`span`,{className:`client-next-appointment__details`,children:`Confirmado`}),$.jsx(`button`,{type:`button`,onClick:c,children:`Ver meus horários`})]}):null}),$.jsx(`section`,{className:`services`,id:`servicos`,children:$.jsx(`div`,{className:`services__grid`,children:u.map(e=>$.jsxs(`article`,{className:`service-card`,children:[$.jsx(`div`,{className:`service-card__content`,children:$.jsx(`h3`,{children:e.name})}),$.jsxs(`div`,{className:`service-card__footer`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Duração`}),$.jsx(`strong`,{children:e.duration})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Valor`}),$.jsx(`strong`,{children:e.price})]})]}),$.jsx(`button`,{type:`button`,className:`service-card__button`,onClick:()=>{f(e.name)},children:`Agendar`})]},e.name))})})]}):t===`profile`?$.jsxs(`section`,{className:`client-profile-dashboard`,"aria-labelledby":`client-profile-title`,children:[$.jsxs(`div`,{className:`client-profile-dashboard__summary`,children:[$.jsx(O,{profileId:n.id,name:n.full_name,path:n.profile_photo_path,editable:!0,onSaved:e=>d(t=>t&&{...t,profile_photo_path:e}),size:96}),$.jsx(`h2`,{id:`client-profile-title`,children:n.full_name}),$.jsx(`p`,{children:s(n.phone)}),$.jsx(`button`,{className:`client-profile-dashboard__edit`,type:`button`,onClick:l,children:`Editar dados`}),$.jsx(`button`,{className:`client-profile-dashboard__logout`,type:`button`,onClick:()=>void a(),children:`Sair`})]}),$.jsxs(`section`,{className:`client-profile-dashboard__details`,"aria-label":`Dados pessoais`,children:[$.jsx(`header`,{children:$.jsx(`h3`,{children:`Dados pessoais`})}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Nome completo`}),$.jsx(`strong`,{children:n.full_name})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Telefone`}),$.jsx(`strong`,{children:s(n.phone)})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`E-mail`}),$.jsx(`strong`,{children:n.email||r})]})]})]}):null:null}var lr=e=>new Date(`${e}T12:00:00`).toLocaleDateString(`pt-BR`);function ur({site:e}){let{activeReferrals:t,cancelClientWaitlistRequest:n,clientAccountSection:r,clientAppointments:i,clientNotifications:a,clientPushError:o,clientPushState:s,clientUserId:c,clientWaitlistError:l,clientWaitlistLoading:u,clientWaitlistRequests:d,getClientAppointmentDisplayStatus:f,hasOpportunityDeepLink:p,markClientNotificationRead:m,showClientAccount:h,toggleClientPush:g}=e;if(!h||!c||p||r!==`notifications`)return null;let _=a.filter(e=>e.type.startsWith(`referral-`)),v=a.filter(e=>e.type.startsWith(`waitlist-`)),b=a.filter(e=>!_.includes(e)&&!v.includes(e)),x=d.filter(e=>e.status===`active`),S=(e,t,n,r=!0)=>$.jsxs(y,{title:e,hasUnread:t.some(e=>!e.read_at),onOpen:()=>t.forEach(e=>void m(e)),children:[n,r&&t.length>0&&$.jsxs($.Fragment,{children:[$.jsx(`h4`,{children:`Avisos`}),t.map(e=>$.jsxs(`article`,{className:`notification-card__notice`,children:[$.jsx(`strong`,{children:e.title}),$.jsx(`p`,{children:e.message}),$.jsx(`small`,{children:new Date(e.created_at).toLocaleString(`pt-BR`,{timeZone:`America/Sao_Paulo`})})]},e.id))]})]});return $.jsx(`div`,{className:`client-account-page-shell`,children:$.jsxs(`section`,{className:`client-modal client-modal--account client-account-page-card`,children:[$.jsx(`span`,{className:`client-modal__eyebrow`,children:`Central de notificações`}),$.jsx(`h2`,{children:`Notificações`}),$.jsxs(`div`,{className:`client-notification-push-control`,children:[$.jsxs(`div`,{className:`client-notification-push-control__copy`,children:[$.jsx(`strong`,{children:`Ativar notificações`}),$.jsx(`span`,{children:s===`active`?`Notificações ativadas`:s===`loading`?`Verificando status...`:s===`ios-home-screen`?`Adicione à Tela de Início para ativar`:`Notificações desativadas`})]}),$.jsx(`button`,{type:`button`,role:`switch`,"aria-checked":s===`active`,"aria-label":s===`active`?`Desativar notificações`:`Ativar notificações`,className:`client-notification-push-toggle${s===`active`?` is-active`:``}`,disabled:s===`loading`,onClick:()=>void g()})]}),o&&$.jsx(`p`,{className:`client-push-hint`,role:`status`,children:o}),S(`Indicações`,_,t.length?t.map(e=>$.jsxs(`article`,{className:`referral-state-card__item`,children:[$.jsx(`strong`,{children:e.referred_name}),$.jsx(`span`,{className:`referral-state-badge referral-state-badge--${e.referral_status.toLowerCase()}`,children:e.referral_status}),e.referral_status===`REALIZADA`&&(e.reward_id?$.jsxs(`small`,{children:[`Desconto de `,e.discount_percent??30,`% `,e.reward_status===`reserved`?`reservado`:`disponível`]}):$.jsx(`small`,{children:`Atendimento concluído; desconto pendente de regularização.`}))]},e.referral_id)):$.jsx(`p`,{children:`Você não possui indicações ativas para resgatar desconto no momento. Compartilhe seu link de indicação e acompanhe por aqui o status das suas amigas indicadas.`})),S(`Agendamentos`,b,i.length?i.slice(0,10).map(e=>$.jsxs(`article`,{className:`referral-state-card__item`,children:[$.jsx(`strong`,{children:e.service_name}),$.jsxs(`span`,{children:[dn(e.appointment_date),!e.completion_recorded_without_time&&$.jsxs($.Fragment,{children:[` às `,String(e.start_time).slice(0,5)]})]}),$.jsx(`span`,{className:`client-account__status status-${f(e).className}`,children:f(e).label})]},e.id)):$.jsx(`p`,{children:`Você ainda não possui agendamentos.`}),!1),S(`Lista de espera`,v,$.jsxs($.Fragment,{children:[l&&$.jsx(`p`,{className:`client-auth-message is-error`,children:l}),u&&!x.length?$.jsx(`p`,{children:`Carregando...`}):x.length?x.map(e=>$.jsxs(`article`,{className:`client-waitlist-request`,children:[$.jsx(`strong`,{children:e.service_name_snapshot}),$.jsxs(`span`,{children:[`Semana: `,lr(e.week_start),` a `,lr(e.week_end)]}),e.preferred_times?.length?$.jsxs(`span`,{children:[`Horários: `,A(e.preferred_times)]}):null,$.jsx(`button`,{type:`button`,onClick:()=>void n(e),children:`Sair da lista`})]},e.id)):$.jsx(`p`,{children:`Você não está na lista de espera.`})]}))]})})}function dr({site:e}){let{clientProfile:t,closeClientProfileEditor:n,isSavingProfileEdit:r,profileEditEmail:i,profileEditError:a,profileEditName:o,profileEditPassword:c,profileEditPasswordConfirm:l,profileEditPhone:u,profileEditSuccess:d,saveClientProfileChanges:f,setProfileEditEmail:p,setProfileEditName:m,setProfileEditPassword:h,setProfileEditPasswordConfirm:g,setProfileEditPhone:_,setShowProfileEditPassword:v,showClientProfileEditor:y,showProfileEditPassword:b}=e;return z.useEffect(()=>{y&&document.querySelector(`.home--client-panel`)?.scrollTo({top:0})},[y]),y&&t&&$.jsx(`div`,{className:`client-modal-backdrop client-profile-editor-page`,children:$.jsxs(`section`,{className:`client-modal client-profile-editor`,children:[$.jsx(`button`,{className:`client-modal__close`,type:`button`,onClick:n,"aria-label":`Fechar edição do perfil`,children:`×`}),$.jsx(`span`,{className:`client-modal__eyebrow`,children:`Meu perfil`}),$.jsx(`h2`,{children:`Editar perfil`}),$.jsxs(`form`,{className:`client-profile-editor__form`,onSubmit:f,children:[$.jsxs(`label`,{children:[`Nome completo`,$.jsx(`input`,{value:o,onChange:e=>m(e.target.value),autoComplete:`name`,maxLength:80,required:!0})]}),$.jsxs(`label`,{children:[`Telefone / WhatsApp`,$.jsx(`input`,{type:`tel`,inputMode:`numeric`,value:u,onChange:e=>_(s(e.target.value)),placeholder:`(00) 00000-0000`,maxLength:15,autoComplete:`tel`,required:!0})]}),$.jsxs(`label`,{children:[`E-mail`,$.jsx(`input`,{type:`email`,value:i,onChange:e=>p(e.target.value),autoComplete:`email`,required:!0})]}),$.jsxs(`label`,{children:[`Nova senha`,$.jsx(`small`,{className:`client-profile-editor__hint`,children:`Deixe em branco para manter a senha atual.`}),$.jsxs(`div`,{className:`client-password-field`,children:[$.jsx(`input`,{type:b?`text`:`password`,value:c,onChange:e=>h(e.target.value),autoComplete:`new-password`,minLength:8,placeholder:`Nova senha`}),$.jsx(`button`,{className:`client-password-toggle`,type:`button`,onClick:()=>v(e=>!e),children:b?`Ocultar`:`Mostrar`})]})]}),$.jsxs(`label`,{children:[`Confirmar nova senha`,$.jsx(`input`,{type:b?`text`:`password`,value:l,onChange:e=>g(e.target.value),autoComplete:`new-password`,minLength:8,placeholder:`Repita a nova senha`})]}),a&&$.jsx(`p`,{className:`client-auth-message is-error`,children:a}),d&&$.jsx(`p`,{className:`client-auth-message is-success`,children:d}),$.jsxs(`div`,{className:`client-profile-editor__actions`,children:[$.jsx(`button`,{type:`submit`,className:`client-profile-editor__save`,disabled:r,children:r?`Salvando...`:`Salvar alterações`}),$.jsx(`button`,{type:`button`,className:`client-profile-editor__cancel`,onClick:n,disabled:r,children:`Cancelar`})]})]})]})})}function ei({site:e}){let{openClientAuth:t,setAdminLoginError:n,setShowAdminLogin:r}=e;return $.jsxs(`section`,{className:`hero`,id:`inicio`,children:[$.jsx(`div`,{className:`hero__overlay`}),$.jsxs(`header`,{className:`navbar`,children:[$.jsxs(`a`,{className:`brand`,href:`#inicio`,children:[$.jsx(`span`,{className:`brand__symbol`,children:$.jsx(`img`,{src:`/demo/logo-mirian-topo.webp`,alt:`Logo Mirian Silva Nail Design`,style:{width:`100%`,height:`100%`,objectFit:`cover`,borderRadius:`50%`,display:`block`}})}),$.jsxs(`span`,{className:`brand__text`,children:[$.jsx(`strong`,{children:`Mirian Silva`}),$.jsx(`small`,{children:`Nail Design`})]})]}),$.jsx(`div`,{className:`navbar__access`,children:$.jsx(`button`,{className:`navbar__button`,type:`button`,onClick:()=>{n(``),r(!0)},children:`Login ADM`})})]}),$.jsxs(`div`,{className:`hero__content`,children:[$.jsxs(`div`,{className:`hero__main-content`,children:[$.jsxs(`h1`,{children:[`Mirian Silva`,$.jsx(`span`,{children:`Nail Design`})]}),$.jsx(`p`,{className:`hero__tagline`,children:`Sua beleza merece um cuidado extraordinário.`}),$.jsxs(`div`,{className:`hero__actions`,children:[$.jsx(`button`,{className:`button button--social button--entrar`,type:`button`,onClick:()=>t(`login`),children:`Entrar / Cadastrar`}),$.jsx(`a`,{className:`button button--social`,href:`https://www.instagram.com/nails.mirian.silva/`,target:`_blank`,rel:`noopener noreferrer`,children:`Instagram`}),$.jsx(`a`,{className:`button button--social`,href:`https://wa.me/5548998074518?text=Olá%2C%20Mirian!%20Gostaria%20de%20mais%20informações%20sobre%20os%20serviços.`,target:`_blank`,rel:`noopener noreferrer`,children:`WhatsApp`})]})]}),$.jsxs(`div`,{className:`hero__credit`,style:{marginTop:`34px`,paddingTop:`18px`,textAlign:`center`,color:`#000000`,fontSize:`clamp(0.95rem, 3.2vw, 1.08rem)`,fontWeight:700,letterSpacing:`0.02em`,lineHeight:1.3},children:[`Desenvolvido por`,` `,$.jsx(`a`,{href:`https://www.instagram.com/moises.048/`,target:`_blank`,rel:`noopener noreferrer`,style:{color:`inherit`,textDecoration:`none`,fontWeight:`inherit`},children:`@moises.048`})]})]}),$.jsx(`div`,{className:`hero__decoration hero__decoration--one`}),$.jsx(`div`,{className:`hero__decoration hero__decoration--two`})]})}function ti({site:e}){let{claimClientOpportunity:t,clientOpportunity:n,clientOpportunityClaiming:r,clientOpportunityError:i,clientOpportunityLoading:a,dismissClientOpportunity:o,shouldShowOpportunityModal:s}=e;return s&&$.jsx(`div`,{className:`client-reminder-overlay`,role:`presentation`,children:$.jsxs(`section`,{className:`client-reminder-modal waitlist-opportunity-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`waitlist-opportunity-title`,children:[$.jsxs(`header`,{className:`client-reminder-modal__header`,children:[$.jsx(`img`,{src:`/demo/logo-mirian.png?v=3`,alt:``}),$.jsxs(`div`,{children:[$.jsx(`strong`,{children:`Mirian Silva`}),$.jsx(`span`,{children:`Nail Design`})]})]}),$.jsxs(`div`,{className:`client-reminder-modal__body`,children:[$.jsx(`h1`,{id:`waitlist-opportunity-title`,children:`Vaga disponível na sua semana 💅`}),a?$.jsx(`p`,{children:`Verificando uma vaga compatível com a sua lista de espera...`}):n?.available?$.jsxs($.Fragment,{children:[$.jsx(`p`,{children:`Surgiu uma vaga compatível com a sua lista de espera. Se desejar, confirme abaixo para reservar este horário.`}),$.jsxs(`dl`,{children:[$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`Serviço`}),$.jsx(`dd`,{children:n.service_name})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`Dia`}),$.jsx(`dd`,{children:new Date(`${n.appointment_date}T12:00:00`).toLocaleDateString(`pt-BR`)})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`Horário`}),$.jsx(`dd`,{children:String(n.start_time).slice(0,5)})]})]}),i&&$.jsx(`p`,{className:`booking-modal__error`,children:i}),$.jsxs(`div`,{className:`waitlist-opportunity-modal__actions`,children:[$.jsx(`button`,{type:`button`,className:`booking-modal__button primary-action`,disabled:r,onClick:()=>void t(),children:r?`Confirmando...`:`Confirmar agendamento`}),$.jsx(`button`,{type:`button`,className:`client-reminder-modal__action waitlist-opportunity-modal__decline`,disabled:r,onClick:()=>void o(),children:`Recusar agendamento`})]})]}):$.jsxs($.Fragment,{children:[$.jsx(`p`,{children:i||`Esta vaga não está mais disponível.`}),$.jsx(`button`,{type:`button`,className:`client-reminder-modal__action waitlist-opportunity-modal__decline`,onClick:()=>void o(),children:`Recusar agendamento`})]})]})]})})}function ni({site:e}){let{closePasswordRecoveryRequest:t,isSendingRecoveryEmail:n,openClientAuth:r,recoveryEmail:i,recoveryRequestError:a,recoveryRequestSuccess:o,setRecoveryEmail:s,showPasswordRecoveryRequest:c,submitPasswordRecoveryRequest:l}=e;return c&&$.jsx(`div`,{className:`client-modal-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&t()},children:$.jsxs(`section`,{className:`client-modal`,children:[$.jsx(`button`,{className:`client-modal__close`,type:`button`,onClick:t,disabled:n,children:`×`}),$.jsx(`span`,{className:`client-modal__eyebrow`,children:`Recuperar senha`}),$.jsx(`h2`,{children:`Esqueceu sua senha?`}),$.jsx(`p`,{children:`Informe o mesmo e-mail usado no cadastro. Enviaremos um link para você criar uma nova senha.`}),$.jsxs(`form`,{className:`client-auth-form`,onSubmit:l,children:[$.jsxs(`label`,{children:[`E-mail`,$.jsx(`input`,{type:`email`,value:i,onChange:e=>s(e.target.value),autoComplete:`email`,required:!0,autoFocus:!0})]}),a&&$.jsx(`p`,{className:`client-auth-message is-error`,children:a}),o&&$.jsx(`p`,{className:`client-auth-message is-success`,children:o}),$.jsxs(`div`,{className:`client-recovery-actions`,children:[$.jsx(`button`,{className:`client-auth-submit`,type:`submit`,disabled:n,children:n?`Enviando...`:`Enviar link de recuperação`}),$.jsx(`button`,{className:`client-recovery-secondary`,type:`button`,disabled:n,onClick:()=>{t(),r(`login`)},children:`Voltar para o login`})]})]})]})})}function ri({site:e}){let{closePasswordRecoveryReset:t,isUpdatingRecoveryPassword:n,recoveryConfirmPassword:r,recoveryNewPassword:i,recoveryResetError:a,recoveryResetSuccess:o,setRecoveryConfirmPassword:s,setRecoveryNewPassword:c,setShowClientAccount:l,setShowRecoveryPassword:u,showPasswordRecoveryReset:d,showRecoveryPassword:f,submitPasswordRecoveryReset:p}=e;return d&&$.jsx(`div`,{className:`client-modal-backdrop`,children:$.jsxs(`section`,{className:`client-modal`,children:[$.jsx(`span`,{className:`client-modal__eyebrow`,children:`Nova senha`}),$.jsx(`h2`,{children:`Crie sua nova senha`}),$.jsx(`p`,{children:`Escolha uma nova senha com pelo menos 8 caracteres.`}),$.jsxs(`form`,{className:`client-auth-form`,onSubmit:p,children:[$.jsxs(`label`,{children:[`Nova senha`,$.jsxs(`div`,{className:`client-password-field`,children:[$.jsx(`input`,{type:f?`text`:`password`,value:i,onChange:e=>c(e.target.value),autoComplete:`new-password`,minLength:8,required:!0}),$.jsx(`button`,{className:`client-password-toggle`,type:`button`,onClick:()=>u(e=>!e),children:f?`Ocultar`:`Mostrar`})]})]}),$.jsxs(`label`,{children:[`Confirmar nova senha`,$.jsx(`input`,{type:f?`text`:`password`,value:r,onChange:e=>s(e.target.value),autoComplete:`new-password`,minLength:8,required:!0})]}),a&&$.jsx(`p`,{className:`client-auth-message is-error`,children:a}),o&&$.jsx(`p`,{className:`client-auth-message is-success`,children:o}),o?$.jsx(`div`,{className:`client-recovery-success-actions`,children:$.jsx(`button`,{className:`client-auth-submit`,type:`button`,onClick:()=>{t(),l(!0)},children:`Ir para minha conta`})}):$.jsx(`button`,{className:`client-auth-submit`,type:`submit`,disabled:n,children:n?`Salvando...`:`Salvar nova senha`})]})]})})}function ii({site:e}){let{clientProfile:t,closeReminderModal:n,mockReminder:r,reminderAppointment:i,shouldShowReminderModal:a}=e;return a&&$.jsx(`div`,{className:`client-reminder-overlay`,role:`presentation`,onClick:e=>{e.target===e.currentTarget&&n()},children:$.jsxs(`section`,{className:`client-reminder-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`client-reminder-title`,children:[$.jsxs(`header`,{className:`client-reminder-modal__header`,children:[$.jsx(`img`,{src:`/demo/logo-mirian.png?v=3`,alt:``}),$.jsxs(`div`,{children:[$.jsx(`strong`,{children:`Mirian Silva`}),$.jsx(`span`,{children:`Nail Design`})]}),$.jsx(`button`,{type:`button`,className:`client-reminder-modal__close`,"aria-label":`Fechar lembrete`,onClick:n,children:`×`})]}),$.jsxs(`div`,{className:`client-reminder-modal__body`,children:[$.jsx(`h1`,{id:`client-reminder-title`,children:`Lembrete de horário`}),r?$.jsxs($.Fragment,{children:[$.jsx(`p`,{children:`Olá, MOISÉS! ✨`}),$.jsxs(`p`,{children:[`Passando para te lembrar do `,$.jsx(`strong`,{children:`agendamento`}),` comigo daqui a pouco.`]}),$.jsxs(`dl`,{children:[$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`💅 Serviço`}),$.jsx(`dd`,{children:`Esmaltação em Gel com Blindagem`})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`🗓️ Data`}),$.jsx(`dd`,{children:`25/12/2026`})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`🕐 Horário`}),$.jsx(`dd`,{children:`12:00`})]})]}),$.jsx(`p`,{children:`Te aguardo!`})]}):$.jsxs($.Fragment,{children:[$.jsxs(`p`,{children:[`Olá, `,t?.full_name.split(/\s+/)[0].toUpperCase(),`! ✨`]}),$.jsxs(`p`,{children:[`Passando para te lembrar do `,$.jsx(`strong`,{children:`agendamento`}),` comigo daqui a pouco.`]}),$.jsxs(`dl`,{children:[$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`💅 Serviço`}),$.jsx(`dd`,{children:i?.service_name})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`🗓️ Data`}),$.jsx(`dd`,{children:i&&new Date(`${i.appointment_date}T12:00:00`).toLocaleDateString(`pt-BR`)})]}),$.jsxs(`div`,{children:[$.jsx(`dt`,{children:`🕐 Horário`}),$.jsx(`dd`,{children:i&&String(i.start_time).slice(0,5)})]})]}),$.jsx(`p`,{children:`Te aguardo!`})]}),$.jsx(`button`,{type:`button`,className:`client-reminder-modal__action`,onClick:n,children:`Voltar para meus agendamentos`})]})]})})}function ai({userId:e}){let[t,n]=z.useState(null),[r,i]=z.useState(``),[a,o]=z.useState(!1),[s,c]=z.useState(``);if(z.useEffect(()=>{let t=!0;return Promise.all([R.rpc(`should_ask_whatsapp_opt_in`),j()]).then(([r,i])=>{if(!t||i===void 0)return;let a=!r.error&&r.data===!0,o=i===null;(a||o)&&n({userId:e,consent:a,birthDate:o})}),()=>{t=!1}},[e]),!t||t.userId!==e)return null;let{consent:l,birthDate:u}=t;async function d(){let e=u?x(r):null;if(u&&!e){c(`Digite a data completa, por exemplo 05/03/1970.`);return}o(!0),c(``);let t=!e||await g(e);if(t&&l){let{data:e,error:n}=await R.rpc(`accept_whatsapp_reminders`);t=!n&&e===!0}o(!1),t?n(null):c(`Não foi possível salvar agora. Tente novamente.`)}return $.jsx(`div`,{className:`client-reminder-overlay`,style:{zIndex:3e4},role:`presentation`,children:$.jsxs(`section`,{className:`client-reminder-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`whatsapp-consent-title`,children:[$.jsxs(`header`,{className:`client-reminder-modal__header`,children:[$.jsx(`img`,{src:`/demo/logo-mirian.png?v=3`,alt:``}),$.jsxs(`div`,{children:[$.jsx(`strong`,{children:`Mirian Silva`}),$.jsx(`span`,{children:`Nail Design`})]})]}),$.jsxs(`div`,{className:`client-reminder-modal__body`,children:[$.jsx(`h1`,{id:`whatsapp-consent-title`,children:l?`Seus horários pelo WhatsApp`:`Quando é o seu aniversário?`}),l&&$.jsxs($.Fragment,{children:[$.jsx(`p`,{children:`Quer receber no WhatsApp as confirmações, os avisos dos seus agendamentos e uma mensagem no seu aniversário?`}),$.jsx(`p`,{children:`Se quiser parar de receber, é só avisar a Mirian.`})]}),u&&$.jsxs($.Fragment,{children:[$.jsx(`p`,{children:$.jsx(`label`,{htmlFor:`consent-birth-date`,children:`Sua data de nascimento`})}),$.jsx(`input`,{id:`consent-birth-date`,type:`text`,inputMode:`numeric`,autoComplete:`bday`,placeholder:`dd/mm/aaaa`,value:r,onChange:e=>{i(k(e.target.value)),c(``)},style:{font:`inherit`,fontSize:`1.1rem`,padding:`12px 14px`,borderRadius:14,border:`1px solid #dca997`,width:`100%`,boxSizing:`border-box`,marginBottom:8}}),$.jsx(`p`,{children:$.jsx(`small`,{children:`Confira antes de salvar: depois, só a Mirian pode mudar.`})})]}),s&&$.jsx(`p`,{className:`client-auth-message is-error`,children:s}),$.jsx(`button`,{type:`button`,className:`client-reminder-modal__action`,disabled:a||u&&!x(r),onClick:()=>void d(),children:a?`Salvando...`:l?`Quero receber`:`Salvar`})]})]})})}function oi(){let e=tn(),{clientAccountSection:t,clientOpportunityError:n,clientOpportunityLoading:r,clientProfile:i,clientUserId:a,isClientHomeVisible:o,opportunityDeepLinkId:s}=e;return $.jsxs(`main`,{className:`home${a&&i?` home--client-panel`:``}`,children:[$.jsx(ti,{site:e}),$.jsx(ii,{site:e}),$.jsx(`style`,{children:on}),$.jsx(`style`,{children:nn}),$.jsx(`style`,{children:rn}),$.jsx(`style`,{children:sn}),a&&i?$.jsxs(`div`,{className:`client-logged-page${!o&&t!==`profile`?` client-logged-page--account-section`:``}`,children:[$.jsx(`style`,{children:an}),$.jsx(or,{site:e}),n&&!r&&s&&$.jsx(`p`,{className:`client-auth-message is-error`,children:n}),$.jsx(cr,{site:e}),$.jsx(ln,{site:e}),$.jsx(ai,{userId:a})]}):$.jsx($.Fragment,{children:$.jsx(ei,{site:e})}),$.jsx(nr,{site:e}),$.jsx(cn,{site:e}),$.jsx(ni,{site:e}),$.jsx(ri,{site:e}),$.jsx(tr,{site:e}),$.jsx(ur,{site:e}),$.jsx(dr,{site:e})]})}export{oi as PublicSite};