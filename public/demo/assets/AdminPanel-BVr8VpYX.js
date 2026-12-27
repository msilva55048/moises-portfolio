import{n as e,r as t,t as n}from"./jsx-runtime-DM8jjn2R.js";import{A as r,B as i,C as a,E as o,F as s,G as c,H as l,I as u,K as d,L as f,M as p,N as m,O as h,P as g,R as _,T as v,U as y,V as b,W as x,b as S,c as C,d as w,f as T,g as E,h as D,j as O,l as k,o as A,p as j,r as M,s as N,u as ee,v as te,w as P,x as F,z as I}from"./birthDate-Br319fnH.js";import{t as L}from"./supabase-C4MhMhMq.js";var R=t();function ne(){let[e,t]=R.useState(_(new Date)),[n,r]=R.useState(()=>_(new Date).slice(0,7)),[i,a]=R.useState(_(new Date)),[o,s]=R.useState(!1),[c,l]=R.useState(!0),[u,d]=R.useState(()=>{let e=new Date;return new Date(e.getFullYear(),e.getMonth(),1)}),[f,p]=R.useState(()=>_(new Date).slice(0,7)),m=R.useRef(!1),[h,g]=R.useState(!1);return{agendaCalendarMonth:u,agendaDate:e,agendaWeekReferenceDate:i,financeMonth:f,financeMonthPickerOpen:h,hasInitializedFinanceMonthRef:m,monthlyAgendaMonth:n,setAgendaCalendarMonth:d,setAgendaDate:t,setAgendaWeekReferenceDate:a,setFinanceMonth:p,setFinanceMonthPickerOpen:g,setMonthlyAgendaMonth:r,setShowAgendaDatePicker:s,setShowAgendaMonthCalendar:l,showAgendaDatePicker:o,showAgendaMonthCalendar:c}}function z(e,t,n=!0){let r=e.map(e=>({kind:`appointment`,id:e.id,date:e.appointment_date,startTime:e.start_time,appointment:e})),i=n?t.map(e=>({kind:`block`,id:e.id,date:e.block_date,startTime:e.start_time,block:e})):[];return[...r,...i].sort((e,t)=>`${e.date}${e.startTime.slice(0,5)}`.localeCompare(`${t.date}${t.startTime.slice(0,5)}`))}function B(e,t){return Date.parse(`${e}T${t.length===5?`${t}:00`:t}Z`)}function re(e,t,n,r){let i=B(t,n),a=i+Math.max(1,Number(r)||1)*6e4;return e.some(e=>{let t=B(e.block_date,e.start_time),n=B(e.block_date,e.end_time);return n<t&&(n+=864e5),n>t&&i<n&&a>t})}async function V(e=!1){let t=await navigator.serviceWorker.getRegistration(`/`);if(!t&&e&&(t=await navigator.serviceWorker.register(`/push-sw.js`,{scope:`/`})),!t)return null;await navigator.serviceWorker.ready;let n=await navigator.serviceWorker.getRegistration(`/`);if(!n?.active)throw Error(`O Service Worker de notificações ainda não está ativo.`);return n}async function H(e,t){let{data:n,error:r}=await L.functions.invoke(`admin-web-push`,{body:{action:e,subscription:t.toJSON()}});if(r){let e=r.context;if(e instanceof Response){let t=await e.clone().json().catch(()=>null),n=(typeof t?.error==`string`?t.error:typeof t?.message==`string`?t.message:``).replace(/[\r\n\t]+/g,` `).replace(/Bearer\s+\S+/gi,`Bearer [redigido]`).replace(/https?:\/\/\S+/gi,`[URL redigida]`).slice(0,180);throw Error(`Falha ao consultar o backend Web Push (HTTP ${e.status})${n?`: ${n}`:`.`}`)}throw r}return n}async function U(e){return(await H(`status`,e))?.registered===!0}async function W(){if(!o())return`unsupported`;if(!v())return`configuration-error`;if(Notification.permission===`denied`)return`blocked`;if(Notification.permission!==`granted`)return`disabled`;let e=await V();if(!e)return`disabled`;let t=await e.pushManager.getSubscription();return t&&await U(t)?`enabled`:`disabled`}async function G(){if(!o())throw Error(`Este navegador não oferece suporte a notificações Web Push.`);if(!v())throw Error(h);if(await Notification.requestPermission()!==`granted`)throw Error(`A permissão de notificações não foi concedida.`);let e=await V(!0);if(!e)throw Error(`Não foi possível ativar o Service Worker de notificações.`);let t=await e.pushManager.getSubscription(),n=t??await e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:function(e){let t=(e+`=`.repeat(1)).replace(/-/g,`+`).replace(/_/g,`/`),n=window.atob(t);return Uint8Array.from(n,e=>e.charCodeAt(0))}(`BBFNxPaHMgrUzL-8xR5d5-RG-bpBRvWliFSbchuHCLoPiaYXarUV0Wt0m-en_HOAb1ip83WJ4To_ljGDb7N13rc`)});try{if(await H(`subscribe`,n),!await U(n))throw Error(`O backend não confirmou a ativação das notificações ADM neste aparelho.`)}catch(e){throw t||await n.unsubscribe(),e}}async function ie(){if(!o())return;let e=await V();if(!e)return;let t=await e.pushManager.getSubscription();if(t&&(await H(`unsubscribe`,t),await U(t)))throw Error(`O backend ainda reconhece as notificações ADM como ativas.`)}var ae={profession:``,workSchedule:``,birthDate:``,referral:``,diabetes:``,bariatric:``,chemotherapy:``,thyroid:``,nailBiting:``,allergies:``,continuousMedication:``,cleaningProducts:``};function oe(){let[e,t]=R.useState(!0),[n,r]=R.useState(()=>new Date),[i,a]=R.useState(!1),[o,s]=R.useState(!1),[c,l]=R.useState(``),[u,d]=R.useState(``),[f,p]=R.useState(``),[m,h]=R.useState(!1),[g,_]=R.useState(`loading`),[v,y]=R.useState(!1),[b,x]=R.useState(``),S=R.useRef({sessionRead:!1,initialEventSeen:!1}),C=R.useRef(null),[w,T]=R.useState([]),[E,D]=R.useState([]),[O,k]=R.useState([]),[A,j]=R.useState(!1),[M,N]=R.useState(``),[ee,te]=R.useState(``),[P,F]=R.useState(()=>Date.now()),[I,L]=R.useState([]),[ne,z]=R.useState(``),[B,re]=R.useState(!1),V=R.useRef(!1),[H,U]=R.useState(`agenda`),[W,G]=R.useState([]),[ie,ae]=R.useState([]);return{adminBlocks:E,adminClientProfiles:W,adminNotificationsTriggerRef:C,adminNow:n,adminPushMessage:b,adminPushState:g,adminReferrals:I,adminReferralsError:ne,adminServices:O,adminTimeOverrides:ie,adminView:H,appointments:w,authBootstrapRef:S,email:c,hasLoadedAdminReferralsRef:V,isAuthenticated:i,isCheckingSession:e,isLoading:A,isLoadingAdminReferrals:B,isLoggingIn:m,isUpdatingAdminPush:v,loginError:f,notificationClock:P,panelError:M,panelSuccess:ee,password:u,setAdminBlocks:D,setAdminClientProfiles:G,setAdminNow:r,setAdminPushMessage:x,setAdminPushState:_,setAdminReferrals:L,setAdminReferralsError:z,setAdminServices:k,setAdminTimeOverrides:ae,setAdminView:U,setAppointments:T,setEmail:l,setIsAuthenticated:a,setIsCheckingSession:t,setIsLoading:j,setIsLoadingAdminReferrals:re,setIsLoggingIn:h,setIsUpdatingAdminPush:y,setLoginError:p,setNotificationClock:F,setPanelError:N,setPanelSuccess:te,setPassword:d,setShowAdminBackToTop:s,showAdminBackToTop:o}}function se(){let[e,t]=R.useState(null),[n,r]=R.useState(null),[i,a]=R.useState(!1),[o,s]=R.useState(null),[,c]=R.useState(``),[l,u]=R.useState(null),[d,f]=R.useState([]),[p,m]=R.useState(``),[h,g]=R.useState(``),[v,y]=R.useState(``),[b,x]=R.useState(``),[S,C]=R.useState(``),[w,T]=R.useState(``),[E,D]=R.useState(``),[O,k]=R.useState(!1),[A,j]=R.useState(_(new Date)),[M,N]=R.useState(!0),[ee,te]=R.useState(()=>{let e=new Date;return new Date(e.getFullYear(),e.getMonth(),1)}),[P,F]=R.useState(``),[I,L]=R.useState(!1),[ne,z]=R.useState(null),[B,re]=R.useState(null),[V,H]=R.useState(null),[U,W]=R.useState(null),[G,ie]=R.useState(null),[ae,oe]=R.useState(``),[se,K]=R.useState(``),[ce,le]=R.useState(!1),[q,J]=R.useState(null),[Y,X]=R.useState(null),[ue,Z]=R.useState(null),[Q,de]=R.useState(!1);return{appointmentConfirmation:n,appointmentEditError:P,appointmentToRestore:ue,clearingCancelledAppointmentId:q,deletingConfirmedAppointmentId:Y,editAppointmentDate:w,editAppointmentEmail:v,editAppointmentMusicTaste:b,editAppointmentName:p,editAppointmentPhone:h,editAppointmentService:S,editAppointmentTime:E,editCalendarMonth:ee,editWeekReferenceDate:A,expandedAppointmentCardId:o,isCancellingAdminAppointment:i,isRestoringAppointment:Q,isSavingAppointment:I,isSwapping:ce,pendingAppointmentNavigationId:l,selectedAdminAppointment:e,setAppointmentConfirmation:r,setAppointmentEditError:F,setAppointmentSearch:c,setAppointmentToRestore:Z,setClearingCancelledAppointmentId:J,setDeletingConfirmedAppointmentId:X,setEditAppointmentDate:T,setEditAppointmentEmail:y,setEditAppointmentMusicTaste:x,setEditAppointmentName:m,setEditAppointmentPhone:g,setEditAppointmentService:C,setEditAppointmentTime:D,setEditCalendarMonth:te,setEditWeekReferenceDate:j,setExpandedAppointmentCardId:s,setIsCancellingAdminAppointment:a,setIsRestoringAppointment:de,setIsSavingAppointment:L,setIsSwapping:le,setPendingAppointmentNavigationId:u,setSelectedAdminAppointment:t,setShowEditDateTimePicker:k,setShowEditMonthCalendar:N,setSwapClientSearch:oe,setSwapError:K,setSwapFirstAppointment:W,setSwapFirstClient:re,setSwapSecondAppointment:ie,setSwapSecondClient:H,setSwapStep:z,setUpdatingPaymentAppointmentIds:f,showEditDateTimePicker:O,showEditMonthCalendar:M,swapClientSearch:ae,swapError:se,swapFirstAppointment:U,swapFirstClient:B,swapSecondAppointment:G,swapSecondClient:V,swapStep:ne,updatingPaymentAppointmentIds:d}}function K(e){return new Date(`${e}T12:00:00`).toLocaleDateString(`pt-BR`,{weekday:`short`,day:`2-digit`,month:`2-digit`,year:`numeric`})}function ce(e){let t=e.replace(/\D/g,``);return t.startsWith(`55`)?t:`55${t}`}function le(e,t){let n=new Date(`${e}T12:00:00`);return n.setDate(n.getDate()+t),_(n)}function q(e){let[t,n]=String(e).slice(0,5).split(`:`).map(Number);return t*60+n}function J(e){return new Date(`${e.appointment_date}T${String(e.start_time).slice(0,5)}:00`)}function Y(e){let t=J(e);return new Date(t.getTime()+e.duration_minutes*6e4)}function X(e,t,n,r){let i=t.trim().toLocaleLowerCase(`pt-BR`),a=t.replace(/\D/g,``);return e.filter(e=>{let t=e.appointments.some(e=>(e.status===`pending`||e.status===`confirmed`)&&Y(e).getTime()>r.getTime());return n===`with`&&!t||n===`without`&&t?!1:!i||e.name.trim().toLocaleLowerCase(`pt-BR`).includes(i)||!!a&&e.phone.replace(/\D/g,``).includes(a)}).sort((e,t)=>e.name.localeCompare(t.name,`pt-BR`))}function ue(){let[e,t]=R.useState(null),[n,r]=R.useState(``),[i,a]=R.useState(!1),[o,s]=R.useState(``),[c,l]=R.useState(``),[u,d]=R.useState(``),[f,p]=R.useState(``),[m,h]=R.useState(``),[g,_]=R.useState(!1),[v,y]=R.useState(`all`),[b,x]=R.useState(null),[S,C]=R.useState(null),[w,T]=R.useState(null),[E,D]=R.useState(``),[O,k]=R.useState(``),[A,j]=R.useState(``),[M,N]=R.useState(``),[ee,te]=R.useState(ae),[P,F]=R.useState(!1),[I,L]=R.useState(``),[ne,z]=R.useState(!1),[B,re]=R.useState(null),[V,H]=R.useState(``),[U,W]=R.useState(``),[G,ie]=R.useState(!1),[oe,se]=R.useState(!1),[K,ce]=R.useState(``),[le,q]=R.useState(``),[J,Y]=R.useState(!1),[X,ue]=R.useState(``),[Z,Q]=R.useState(null),[de,et]=R.useState([]),[tt,nt]=R.useState(!1),rt=R.useRef(0),[it,at]=R.useState(!1),[ot,st]=R.useState(``),[ct,lt]=R.useState([]),[ut,dt]=R.useState(``),[en,tn]=R.useState(``),[$,nn]=R.useState(!1),[rn,an]=R.useState(null);return{clientAnamnesis:ee,clientAppointmentFilter:v,clientEditError:I,clientPendingRemoval:Z,clientSearch:n,deletingClientKey:X,deletingNailRecordId:rn,editClientEmail:A,editClientMusicTaste:M,editClientName:E,editClientPhone:O,editingClient:w,expandedClientCardKey:e,isCreatingClient:g,isLoadingClientAnamnesis:P,isLoadingNailRecords:tt,isSavingClient:ne,isSavingNailRecord:$,isSavingPasswordReset:J,nailRecordError:ut,nailRecordFiles:ct,nailRecordLoadVersionRef:rt,nailRecordNotes:ot,nailRecords:de,nailRecordSuccess:en,newClientEmail:u,newClientError:f,newClientName:o,newClientPhone:c,newClientSuccess:m,passwordResetAuthorized:oe,passwordResetClient:B,passwordResetConfirmation:U,passwordResetError:K,passwordResetPassword:V,passwordResetSuccess:le,passwordResetVisible:G,pendingClientNavigationKey:b,selectedClient:S,setClientAnamnesis:te,setClientAppointmentFilter:y,setClientEditError:L,setClientPendingRemoval:Q,setClientSearch:r,setDeletingClientKey:ue,setDeletingNailRecordId:an,setEditClientEmail:j,setEditClientMusicTaste:N,setEditClientName:D,setEditClientPhone:k,setEditingClient:T,setExpandedClientCardKey:t,setIsCreatingClient:_,setIsLoadingClientAnamnesis:F,setIsLoadingNailRecords:nt,setIsSavingClient:z,setIsSavingNailRecord:nn,setIsSavingPasswordReset:Y,setNailRecordError:dt,setNailRecordFiles:lt,setNailRecordNotes:st,setNailRecords:et,setNailRecordSuccess:tn,setNewClientEmail:d,setNewClientError:p,setNewClientName:s,setNewClientPhone:l,setNewClientSuccess:h,setPasswordResetAuthorized:se,setPasswordResetClient:re,setPasswordResetConfirmation:W,setPasswordResetError:ce,setPasswordResetPassword:H,setPasswordResetSuccess:q,setPasswordResetVisible:ie,setPendingClientNavigationKey:x,setSelectedClient:C,setShowClientCreateForm:a,setShowNailRecordForm:at,showClientCreateForm:i,showNailRecordForm:it}}function Z(e){let{adminBlocks:t,adminNow:n,adminServices:r,adminTimeOverrides:a,appointments:o,appointmentToRestore:s,editAppointmentDate:c,editAppointmentEmail:d,editAppointmentMusicTaste:f,editAppointmentName:p,editAppointmentPhone:m,editAppointmentService:h,editAppointmentTime:g,editCalendarMonth:v,editWeekReferenceDate:b,expandedAppointmentCardId:S,isRestoringAppointment:C,selectedAdminAppointment:w,setAgendaDate:T,setAppointmentConfirmation:E,setAppointmentEditError:D,setAppointments:O,setAppointmentToRestore:k,setClearingCancelledAppointmentId:A,setDeletingConfirmedAppointmentId:j,setEditAppointmentDate:M,setEditAppointmentEmail:N,setEditAppointmentMusicTaste:ee,setEditAppointmentName:te,setEditAppointmentPhone:P,setEditAppointmentService:F,setEditAppointmentTime:I,setEditCalendarMonth:ne,setEditWeekReferenceDate:z,setExpandedAppointmentCardId:B,setIsCancellingAdminAppointment:re,setIsRestoringAppointment:V,setIsSavingAppointment:H,setPanelError:U,setPanelSuccess:W,setSelectedAdminAppointment:G,setSelectedClient:ie,setShowEditDateTimePicker:ae,setShowEditMonthCalendar:oe}=e;function se(e,n,r,i){let a=q(r),s=a+i,c=o.some(t=>{if(t.id===e||t.status===`cancelled`||t.status===`no-show`||t.appointment_date!==n)return!1;let r=q(t.start_time);return l(a,s,r,r+t.duration_minutes)}),u=t.some(e=>e.block_date===n&&l(a,s,q(e.start_time),q(e.end_time)));return c||u}let K=R.useMemo(()=>ue(b),[b]),ce=r.find(e=>e.name===h)??(w&&w.service_name===h?{id:-1,name:w.service_name,description:``,duration_minutes:w.duration_minutes,price_cents:w.price_cents??0,display_order:0,is_active:!0}:void 0),Y=!!(w&&[`pending`,`confirmed`].includes(w.status)&&J(w).getTime()>Date.now());async function X(e,t){let n=await L.rpc(`admin_delete_appointment`,{p_appointment_id:e,p_expected_status:t}),r=n.data===!0||Array.isArray(n.data)&&n.data[0]===!0||n.data&&typeof n.data==`object`&&`admin_delete_appointment`in n.data&&n.data.admin_delete_appointment===!0;if(!n.error&&r)return;let i=await L.from(`appointments`).delete().eq(`id`,e).select(`id`);if(i.error)throw n.error??i.error;if(!i.data||i.data.length===0)throw n.error??Error(`O agendamento não foi removido do banco.`)}function ue(e){let t=new Date(`${e}T12:00:00`),n=t.getDay(),r=n===0?-6:1-n;return t.setDate(t.getDate()+r),Array.from({length:7},(e,n)=>{let r=new Date(t);return r.setDate(t.getDate()+n),_(r)})}return{cancelAppointment:function(e){E({kind:`cancel`,appointment:e})},canRestoreCancelledAppointment:function(e){return e.status===`cancelled`&&J(e).getTime()<n.getTime()},clearCancelledAppointmentFromHistory:async function(e){e.status===`cancelled`&&E({kind:`clear-cancelled`,appointment:e})},confirmCancelAppointment:async function(e){re(!0);try{let{error:t}=await L.from(`appointments`).update({status:`cancelled`}).eq(`id`,e.id);if(t)throw t;O(t=>t.map(t=>t.id===e.id?{...t,status:`cancelled`}:t)),E(null),G(null)}catch{U(`Não foi possível cancelar o agendamento.`)}finally{re(!1)}},confirmClearCancelledAppointment:async function(e){A(e.id),U(``);try{await X(e.id,`cancelled`),O(t=>t.filter(t=>t.id!==e.id)),E(null),ie(t=>t&&{...t,appointments:t.appointments.filter(t=>t.id!==e.id)})}catch(t){console.error(`Erro ao limpar agendamento cancelado do histórico:`,t);let n=t instanceof Error?t.message:String(t&&typeof t==`object`?t.message??JSON.stringify(t):t??`Erro desconhecido`);U(`Não foi possível limpar o agendamento cancelado (ID: ${e.id}): ${n}`)}finally{A(null)}},confirmDeleteAppointment:async function(e){j(e.id),U(``);try{await X(e.id,e.status),O(t=>t.filter(t=>t.id!==e.id)),E(null),ie(t=>t&&{...t,appointments:t.appointments.filter(t=>t.id!==e.id),nextAppointment:t.nextAppointment?.id===e.id?null:t.nextAppointment}),G(t=>t?.id===e.id?null:t)}catch(t){console.error(`Erro ao excluir agendamento confirmado pelo ADM:`,t);let n=t instanceof Error?t.message:String(t&&typeof t==`object`?t.message??JSON.stringify(t):t??`Erro desconhecido`);U(`Não foi possível excluir o agendamento confirmado (ID: ${e.id}): ${n}`)}finally{j(null)}},deleteConfirmedAppointmentFromHistory:async function(e){(e.status===`confirmed`||e.status===`pending`)&&E({kind:`delete`,appointment:e})},editAppointmentAvailableTimes:R.useMemo(()=>{if(!w||!c||!ce)return[];let e=i(c,a),n=[...o.filter(e=>e.id!==w.id&&e.appointment_date===c&&e.status!==`cancelled`&&e.status!==`no-show`).map(e=>{let t=q(e.start_time);return{start:t,end:t+e.duration_minutes}}),...t.filter(e=>e.block_date===c).map(e=>({start:q(e.start_time),end:q(e.end_time)}))],r=y(n),s=new Date,u=_(s),d=s.getHours()*60+s.getMinutes();return e.filter(e=>{let t=e+ce.duration_minutes,n=c===u&&e<=d,i=r.some(n=>l(e,t,n.start,n.end));return!n&&!i}).map(x)},[w,c,ce,o,t,a]),editCanAnticipatePastDate:Y,editSelectedService:ce,editVisibleWeekDates:K,getEditAppointmentMonthCells:function(){let e=v.getFullYear(),t=v.getMonth(),n=new Date(e,t,1),r=new Date(e,t+1,0).getDate(),i=n.getDay();return[...Array.from({length:i},()=>null),...Array.from({length:r},(n,r)=>_(new Date(e,t,r+1)))]},getManualWeekDates:ue,isSelectedAppointmentEditorInline:!!(w&&w.id===S),moveEditAppointmentWeek:function(e){let t=le(ue(b)[0],e*7),n=ue(t),r=_(new Date),i=w&&[`pending`,`confirmed`].includes(w.status)&&J(w).getTime()>Date.now()?n[0]:n.find(e=>e>=r);z(t),I(``),D(``),i&&M(i)},openAppointmentDetails:function(e){E(null),G(e),B(e.id),te(e.client_name),P(e.client_phone),N(e.client_email??``),ee(e.musical_taste??``),F(e.service_name),M(e.appointment_date),I(String(e.start_time).slice(0,5)),z(e.appointment_date);let t=new Date(`${e.appointment_date}T12:00:00`);ne(new Date(t.getFullYear(),t.getMonth(),1)),ae(!0),oe(!0),D(``)},openEditAppointmentMonthCalendar:function(){let e=new Date(`${c||b}T12:00:00`);ne(new Date(e.getFullYear(),e.getMonth(),1)),oe(e=>!e)},restoreCancelledAppointment:async function(){if(!s||C)return;V(!0),U(``),W(``);let{data:e,error:t}=await L.rpc(`admin_restore_cancelled_appointment_as_completed`,{p_appointment_id:s.id});if(t||e!==!0){U(t?.message||`Este atendimento não pode mais ser restaurado. Atualize a página.`),V(!1);return}let n={...s,status:`completed`};O(e=>e.map(e=>e.id===n.id?n:e)),ie(e=>e&&{...e,appointments:e.appointments.map(e=>e.id===n.id?n:e)}),G(e=>e?.id===n.id?n:e),k(null),V(!1),W(`Atendimento restaurado como realizado.`)},saveAppointmentChanges:async function(e=!1){if(!w)return;let t=ce;if(!t){D(`Escolha um serviço válido.`);return}let n=!!(c&&c<_(new Date));if(!c||!n&&!g){D(`Escolha a nova data e o horário.`);return}if(n){if(![`pending`,`confirmed`].includes(w.status)||J(w).getTime()<=Date.now()){D(`Somente um agendamento ativo futuro pode ser antecipado.`);return}H(!0);try{let{data:e,error:t}=await L.rpc(`admin_anticipate_appointment`,{p_appointment_id:w.id,p_expected_client_id:w.client_id,p_expected_status:w.status,p_expected_date:w.appointment_date,p_expected_time:w.start_time,p_completed_date:c});if(t)throw t;let n=Array.isArray(e)?e[0]:e;if(!n?.id)throw Error(`O banco não retornou o atendimento atualizado.`);let r={...n,completion_recorded_without_time:!0,anticipated_from_date:w.appointment_date,anticipated_from_time:w.start_time};O(e=>e.map(e=>e.id===r.id?r:e)),G(null),T(c),D(``)}catch(e){D(e instanceof Error?e.message:`Não foi possível registrar a manutenção antecipada.`)}finally{H(!1)}return}if(p.trim().length<3||m.replace(/\D/g,``).length<10){D(`Informe nome completo e telefone válido.`);return}if(se(w.id,c,g,t.duration_minutes)){D(`O novo período entra em conflito com outro agendamento ou bloqueio.`);return}let r=(w.appointment_date!==c||w.start_time.slice(0,5)!==g.slice(0,5))&&[`completed`,`cancelled`,`no-show`].includes(w.status);if(r&&!e)E({kind:`reopen`,appointment:w});else{H(!0);try{let e={client_name:p.trim(),client_phone:u(m),client_email:d.trim()||null,musical_taste:f.trim()||null,service_name:t.name,appointment_date:c,start_time:g,duration_minutes:t.duration_minutes,...r?{status:`confirmed`}:{}},{data:n,error:i}=await L.rpc(`admin_reschedule_appointment`,{p_appointment_id:w.id,p_expected_status:w.status,p_expected_date:w.appointment_date,p_expected_time:w.start_time,p_client_name:e.client_name,p_client_phone:e.client_phone,p_client_email:e.client_email,p_musical_taste:e.musical_taste,p_service_name:e.service_name,p_new_date:e.appointment_date,p_new_time:e.start_time,p_new_duration_minutes:e.duration_minutes,p_new_status:e.status??null});if(i){let e=`${i.message} ${i.details??``}`.toLowerCase(),t=i.code===`PGRST116`||i.code===`40001`?`Este agendamento foi atualizado por outra rotina. Reabra o atendimento e confira o status antes de salvar.`:e.includes(`reabertura`)||e.includes(`concluído`)?i.message:e.includes(`horário ocupado`)||e.includes(`conflito`)?`O horário escolhido está ocupado por outro atendimento.`:e.includes(`horário bloqueado`)||e.includes(`compromisso administrativo bloqueado`)?`O horário escolhido está bloqueado por um compromisso administrativo.`:e.includes(`já passou`)?`Não é possível mover para um horário que já passou.`:`Não foi possível salvar as alterações. Tente novamente.`;D(t+(i.code?` Código: ${i.code}`:``));return}let a=Array.isArray(n)?n[0]:n;if(!a){D(`O banco não retornou o atendimento atualizado.`);return}O(e=>e.map(e=>e.id===a.id?a:e)),G(a),E(null),T(c),D(``)}catch{D(`Não foi possível salvar as alterações. Tente novamente.`)}finally{H(!1)}}},selectEditAppointmentDate:function(e){let t=_(new Date),n=!!(w&&[`pending`,`confirmed`].includes(w.status)&&J(w).getTime()>Date.now());e<t&&!n||(M(e),z(e),I(``),D(``),oe(!0))}}}function Q(e){let{adminBlocks:t,adminNow:n,adminTimeOverrides:i,adminView:a,agendaCalendarMonth:o,agendaDate:s,agendaWeekReferenceDate:c,appointments:u,getManualWeekDates:d,monthlyAgendaMonth:f,pendingAppointmentNavigationId:p,setAgendaCalendarMonth:m,setAgendaDate:h,setAgendaWeekReferenceDate:g,setExpandedAppointmentCardId:v,setPendingAppointmentNavigationId:y,setShowAgendaDatePicker:b,setShowAgendaMonthCalendar:S}=e,C=R.useMemo(()=>{let e=new Date(`${s}T12:00:00`),t=e.getDay()===0?-6:1-e.getDay(),n=le(s,t);return Array.from({length:7},(e,t)=>le(n,t))},[s]),w=R.useMemo(()=>d(c),[c]),T=R.useMemo(()=>new Date(`${c}T12:00:00`).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`}),[c]);function E(e){return e.status===`cancelled`||e.status===`completed`||e.status===`no-show`?!1:J(e).getTime()>n.getTime()}function D(e){let t=_(new Date);return e.appointment_date<=t||e.status===`cancelled`||E(e)}function k(e,t){let n=e.status===`completed`||e.status===`cancelled`;return n===(t.status===`completed`||t.status===`cancelled`)?q(e.start_time)-q(t.start_time):n?1:-1}let A=R.useMemo(()=>u.filter(e=>e.appointment_date===s&&D(e)).sort(k),[u,s,n]),j=R.useMemo(()=>u.filter(e=>e.appointment_date===s&&![`cancelled`,`no-show`].includes(e.status)&&D(e)).length,[u,s,n]),M=R.useMemo(()=>z(A,t.filter(e=>e.block_date===s),!0).sort((e,t)=>{let n=e.kind===`appointment`&&[`completed`,`cancelled`,`no-show`].includes(e.appointment.status);return n===(t.kind===`appointment`&&[`completed`,`cancelled`,`no-show`].includes(t.appointment.status))?e.startTime.slice(0,5).localeCompare(t.startTime.slice(0,5)):n?1:-1}),[A,t,s]),N=R.useMemo(()=>{if(!s)return[];let e=_(n);if(s<e)return[];let a=O(s,u.map(e=>({id:e.id,clientName:e.client_name,clientPhone:e.client_phone,clientEmail:e.client_email??``,serviceName:e.service_name,date:e.appointment_date,startTime:String(e.start_time).slice(0,5),durationMinutes:e.duration_minutes,status:e.status})),i).allStarts,o=u.filter(e=>e.appointment_date===s&&e.status!==`cancelled`&&e.status!==`no-show`).map(e=>{let t=q(e.start_time);return{start:t,end:t+r(Math.max(1,Number(e.duration_minutes)||1))}}),c=n,d=c.getHours()*60+c.getMinutes();return a.filter(n=>{let r=s===e&&n<=d,i=o.some(e=>l(n,n+30,e.start,e.end)),a=re(t,s,x(n),30);return!r&&!i&&!a}).map(x)},[s,u,i,t,n]),ee=R.useMemo(()=>u.filter(e=>C.includes(e.appointment_date)&&E(e)).sort((e,t)=>`${e.appointment_date}${String(e.start_time).slice(0,5)}`.localeCompare(`${t.appointment_date}${String(t.start_time).slice(0,5)}`)),[u,C,n]),te=R.useMemo(()=>z(ee,t.filter(e=>e.is_personal_commitment&&C.includes(e.block_date))),[ee,t,C]),P=R.useMemo(()=>t.filter(e=>e.is_personal_commitment&&e.block_date.startsWith(f)),[t,f]);R.useEffect(()=>{if(a!==`agenda`||!p)return;let e=A.find(e=>e.id===p);if(!e)return;v(e.id);let t=window.requestAnimationFrame(()=>{document.getElementById(`admin-appointment-card-${e.id}`)?.scrollIntoView({behavior:`smooth`,block:`center`}),y(null)});return()=>window.cancelAnimationFrame(t)},[a,A,p,v,y]);let F=R.useMemo(()=>{let[e,t]=f.split(`-`).map(Number);return new Date(e,t-1,1,12,0,0).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})},[f]),I=R.useMemo(()=>u.filter(e=>e.appointment_date.startsWith(f)&&E(e)).sort((e,t)=>`${e.appointment_date}${String(e.start_time).slice(0,5)}`.localeCompare(`${t.appointment_date}${String(t.start_time).slice(0,5)}`)),[u,f,n]);return{addMonthsToAgendaMonth:function(e,t){let[n,r]=e.split(`-`).map(Number),i=new Date(n,r-1+t,1,12,0,0);return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,`0`)}`},agendaAvailableTimes:N,agendaDateAppointmentCount:j,agendaPickerMonthLabel:T,agendaVisibleWeekDates:w,dailyAgendaEntries:M,getAgendaMonthCalendarCells:function(){let e=o.getFullYear(),t=o.getMonth(),n=new Date(e,t,1),r=new Date(e,t+1,0).getDate(),i=n.getDay();return[...Array.from({length:i},()=>null),...Array.from({length:r},(n,r)=>_(new Date(e,t,r+1)))]},monthlyAgendaAppointments:I,monthlyAgendaDates:R.useMemo(()=>Array.from(new Set([...I.map(e=>e.appointment_date),...P.map(e=>e.block_date)])).sort(),[I,P]),monthlyAgendaMonthLabel:F,monthlyPersonalBlocksByDate:P,moveAgendaPickerWeek:function(e){let t=le(d(c)[0],e*7);g(t),S(!0)},openAgendaMonthCalendar:function(){let e=new Date(`${s||c}T12:00:00`);m(new Date(e.getFullYear(),e.getMonth(),1)),S(e=>!e)},selectAgendaPickerDate:function(e){h(e),g(e),S(!0),b(!1)},weekDates:C,weeklyAgendaEntries:te}}function de(){let[e,t]=R.useState(!1),[n,r]=R.useState(``),[i,a]=R.useState(null),[o,c]=R.useState(s[0].name),[l,u]=R.useState(_(new Date)),[d,f]=R.useState(_(new Date)),[p,m]=R.useState(``),[h,g]=R.useState(!0),[v,y]=R.useState(()=>{let e=new Date;return new Date(e.getFullYear(),e.getMonth(),1)}),[b,x]=R.useState(``),[S,C]=R.useState(``),[w,T]=R.useState(!1);return{isSavingManualAppointment:w,manualCalendarMonth:v,manualClientSearch:n,manualDate:l,manualError:b,manualServiceName:o,manualSuccess:S,manualTime:p,manualWeekReferenceDate:d,selectedManualClient:i,setIsSavingManualAppointment:T,setManualCalendarMonth:y,setManualClientSearch:r,setManualDate:u,setManualError:x,setManualServiceName:c,setManualSuccess:C,setManualTime:m,setManualWeekReferenceDate:f,setSelectedManualClient:a,setShowManualForm:t,setShowManualMonthCalendar:g,showManualForm:e,showManualMonthCalendar:h}}function et(e){let{isSavingManualAppointment:t,setAdminView:n,setAgendaDate:r,setAgendaWeekReferenceDate:i,setManualClientSearch:a,setManualError:o,setManualSuccess:s,setManualTime:c,setSelectedManualClient:l,setShowAgendaDatePicker:u,setShowAgendaMonthCalendar:d,setShowManualForm:f}=e;return{openAdminDashboardView:function(e){if(!t){if((e===`waiting`||e===`notifications`)&&(f(!1),l(null),a(``),c(``),o(``),s(``)),n(e),e===`agenda`){let e=_(new Date);r(e),i(e),u(!0),d(!0)}e===`new`&&(f(!0),o(``),s(``)),window.setTimeout(()=>{document.querySelector(`.admin-page`)?.scrollTo({top:0,behavior:`smooth`}),window.scrollTo({top:0,behavior:`smooth`})},40)}}}}function tt(e){let{authBootstrapRef:t,email:n,hasLoadedAdminReferralsRef:r,isAuthenticated:i,nailRecordLoadVersionRef:o,password:s,setAdminBlocks:c,setAdminClientProfiles:l,setAdminNow:u,setAdminPushMessage:d,setAdminPushState:f,setAdminReferrals:p,setAdminReferralsError:m,setAdminServices:h,setAdminTimeOverrides:_,setAppointments:v,setIsAuthenticated:y,setIsCheckingSession:b,setIsLoading:x,setIsLoadingAdminReferrals:C,setIsLoadingNailRecords:w,setIsLoggingIn:T,setLoginError:E,setManualServiceName:D,setNailRecords:O,setNotificationClock:k,setPanelError:A,setPassword:j,setShowAdminBackToTop:M}=e;R.useEffect(()=>{if(!i)return;let e=!0,t=async()=>{r.current||C(!0);let{data:t,error:n}=await L.rpc(`get_admin_referrals`);e&&(n?(r.current||m(`Não foi possível carregar as indicações agora.`),console.warn(`Visão administrativa de indicações indisponível:`,n),C(!1)):(m(``),p(t??[]),r.current=!0,C(!1)))};t();let n=window.setInterval(()=>{t()},15e3);return()=>{e=!1,window.clearInterval(n)}},[i,r,p,m,C]),R.useEffect(()=>{let e=window.setInterval(()=>k(Date.now()),6e4);return()=>window.clearInterval(e)},[k]),R.useEffect(()=>{let e=window.setInterval(()=>{u(new Date)},3e4);return()=>window.clearInterval(e)},[u]),R.useEffect(()=>{function e(){M(Math.max(window.scrollY,document.querySelector(`.admin-page`)?.scrollTop??0)>320)}return e(),window.addEventListener(`scroll`,e,{passive:!0,capture:!0}),()=>{window.removeEventListener(`scroll`,e,{capture:!0})}},[M]),R.useEffect(()=>{function e(e){return e?.user?.email?.trim().toLowerCase()===g}(async function(){let{data:{session:n}}=await L.auth.getSession();t.current.sessionRead=!0;let r=e(n);r?a(`admin`):N(),t.current.initialEventSeen&&(y(r),b(!1))})();let{data:{subscription:n}}=L.auth.onAuthStateChange((n,r)=>{if(n===`INITIAL_SESSION`&&(t.current.initialEventSeen=!0),n===`TOKEN_REFRESHED`||!t.current.sessionRead&&n===`SIGNED_OUT`||n===`INITIAL_SESSION`&&!t.current.sessionRead)return;let i=e(r);i&&a(`admin`),y(i),b(!1)});return()=>n.unsubscribe()},[t,y,b]),R.useEffect(()=>{if(!i){v([]),l([]);return}let e=!0;W().then(t=>{e&&(f(t),d(t===`configuration-error`?`Configuração Web Push indisponível.`:t===`blocked`?`Permissão de notificações bloqueada no navegador.`:t===`unsupported`?`Este navegador não oferece suporte a Web Push.`:``))}).catch(t=>{e&&(f(`error`),d(t instanceof Error?`${t.message} Toque no sino para tentar novamente.`:`Não foi possível confirmar o estado no backend. Toque no sino para tentar novamente.`))});let t=!1,n=0,r;async function a(){let e=++n;t||x(!0),A(``);let[{data:r,error:i},{data:a,error:o},{data:s,error:u},{data:d,error:f},{data:p,error:m}]=await Promise.all([(async()=>{let e=await S((e,t)=>L.from(`appointments`).select(`id, client_id, client_name, client_phone, client_email, musical_taste, service_name, appointment_date, start_time, duration_minutes, price_cents, original_price_cents, referral_discount_percent, referral_reward_id, is_referred_first_appointment, is_paid, client_hidden, status, confirmation_sent_at, anticipated_from_date, anticipated_from_time, completion_recorded_without_time, created_at`).order(`appointment_date`,{ascending:!0}).order(`start_time`,{ascending:!0}).order(`id`).range(e,t));return!e.error||![`42703`,`PGRST204`].includes(e.error.code??``)?e:S((e,t)=>L.from(`appointments`).select(`id, client_id, client_name, client_phone, client_email, musical_taste, service_name, appointment_date, start_time, duration_minutes, price_cents, original_price_cents, referral_discount_percent, referral_reward_id, is_referred_first_appointment, is_paid, client_hidden, status, confirmation_sent_at, created_at`).order(`appointment_date`,{ascending:!0}).order(`start_time`,{ascending:!0}).order(`id`).range(e,t))})(),S((e,t)=>L.rpc(`admin_list_schedule_blocks`,{p_block_date:null}).order(`block_date`).order(`start_time`).order(`id`).range(e,t)),L.from(`services`).select(`id, name, description, duration_minutes, price_cents, display_order, is_active`).order(`price_cents`,{ascending:!1}).order(`name`,{ascending:!0}),S((e,t)=>L.from(`client_profiles`).select(`id, full_name, phone, email, musical_taste, phone_digits, user_id, profile_photo_path, created_at, updated_at`).order(`full_name`,{ascending:!0}).order(`id`).range(e,t)),S((e,t)=>L.from(`schedule_time_overrides`).select(`id, override_date, start_time, is_available, created_at, updated_at`).order(`override_date`,{ascending:!0}).order(`start_time`,{ascending:!0}).order(`id`).range(e,t))]);e===n&&(m&&console.warn(`Exceções de horário ainda não disponíveis no ADM:`,m),i||o||u||f?(console.error(`Erro ao carregar painel:`,i||o||u||f),A(`Não foi possível carregar os dados do painel. Atualize a página.`),x(!1)):(v(r??[]),c(a??[]),h(s??[]),l(d??[]),_((p??[]).map(e=>({...e,start_time:String(e.start_time).slice(0,5)}))),!t&&s?.length&&D(s[0].name),t=!0,x(!1)))}(async function(){await a()})();let o=()=>{window.clearTimeout(r),r=window.setTimeout(()=>void a(),400)},s=L.channel(`admin-appointments-updates`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`appointments`},o).subscribe(),u=L.channel(`admin-client-profiles-updates`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`client_profiles`},o).subscribe(),p=L.channel(`admin-schedule-time-overrides-updates`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`schedule_time_overrides`},o).subscribe(),m=()=>{document.visibilityState===`visible`&&a()},g=window.setInterval(m,12e4);return window.addEventListener(`focus`,m),()=>{e=!1,L.removeChannel(s),L.removeChannel(u),L.removeChannel(p),n+=1,window.clearTimeout(r),window.clearInterval(g),window.removeEventListener(`focus`,m)}},[i,c,l,d,f,h,_,v,x,D,A]);function N(){o.current+=1,O([]),w(!1)}return{clearNailRecordsForSelectionChange:N,handleLogin:async function(e){e.preventDefault(),E(``),T(!0);let t=n.trim().toLowerCase();if(t!==`adm@exemplo.com`){E(`Esta conta não possui acesso ao painel administrativo.`),T(!1);return}let{data:r,error:i}=await L.auth.signInWithPassword({email:t,password:s});i||r.user?.email?.trim().toLowerCase()!==`adm@exemplo.com`?(r.session&&await L.auth.signOut({scope:`local`}),E(`E-mail ou senha incorretos.`),T(!1)):(a(`admin`),j(``),y(!0),T(!1))},handleLogout:async function(){F(),await L.auth.signOut({scope:`local`}),window.location.replace(`/`)},scrollAdminToTop:function(){document.querySelector(`.admin-page`)?.scrollTo({top:0,behavior:`smooth`}),window.scrollTo({top:0,behavior:`smooth`})}}}function nt(e){let{adminClientProfiles:t,clearNailRecordsForSelectionChange:n,editingClient:r,openAppointmentDetails:i,passwordResetAuthorized:a,passwordResetClient:o,passwordResetConfirmation:s,passwordResetPassword:c,selectedAdminAppointment:l,selectedClient:u,setAdminView:d,setAgendaDate:f,setAppointmentConfirmation:p,setAppointmentSearch:m,setIsSavingPasswordReset:h,setNailRecordError:g,setNailRecordFiles:_,setNailRecordNotes:v,setNailRecordSuccess:y,setPasswordResetAuthorized:b,setPasswordResetClient:x,setPasswordResetConfirmation:S,setPasswordResetError:C,setPasswordResetPassword:w,setPasswordResetSuccess:T,setPasswordResetVisible:E,setPendingAppointmentNavigationId:D,setSelectedClient:O,setShowNailRecordForm:k,swapFirstClient:A,swapStep:j}=e;function M(){k(!1),v(``),_([]),g(``),y(``)}R.useEffect(()=>{if(!u&&!r&&!o&&!l&&!j)return;let e=window.setTimeout(()=>{let e=l?`#admin-appointment-card-${l.id} .admin-appointment-edit-backdrop`:j&&A?`#admin-client-flow-${encodeURIComponent(A.key)} .admin-client-swap-flow`:`.admin-client-flow-backdrop`;document.querySelector(e)?.scrollIntoView({behavior:`smooth`,block:`nearest`})},60);return()=>window.clearTimeout(e)},[u,r,o,l,j,A]);function N(){M(),n(),O(null),p(null)}return{closeClientHistory:N,openAppointmentFromClientHistory:function(e){N(),m(``),f(e.appointment_date),D(e.id),d(`agenda`),i(e)},openClientHistory:function(e){M(),n(),O(e)},openNailRecordForClient:function(e){M(),n(),O(e),k(!0)},openPasswordReset:function(e){let n=e.key.startsWith(`profile:`)?e.key.slice(8):``,r=t.find(e=>e.id===n);C(``),r?.user_id?(x(r),w(``),S(``),E(!1),b(!1)):C(`Esta cliente não possui uma conta de acesso vinculada.`)},resetNailRecordForm:M,saveClientPasswordReset:async function(e){if(e.preventDefault(),C(``),!o?.user_id)return C(`Esta cliente não possui uma conta de acesso vinculada.`);if(c!==s)return C(`As senhas não coincidem.`);if(!a)return;h(!0);let{data:t,error:n}=await L.functions.invoke(`admin-reset-client-password`,{body:{clientProfileId:o.id,password:c,clientAuthorized:!0}});h(!1),n||!t?.ok?C(t?.error||`Não foi possível redefinir a senha.`):(T(`Senha redefinida com sucesso! A cliente já pode acessar sua conta utilizando a nova senha.`),x(null),w(``),S(``),window.setTimeout(()=>T(``),7e3))}}}var rt=`gel-service`,it=90,at=new Set([`esmaltação em gel básica`,`esmaltação em gel básica com blindagem`,`esmaltação em gel com blindagem`,`esmaltação em gel wcom blindagem`].map(ot));function ot(e){return e.trim().toLocaleLowerCase(`pt-BR`).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``)}function st(e,t){let n=function(e){let t=e.filter(e=>e.durationMinutes===it);return t.length===1?t[0]:null}(t),r=new Map;return e.forEach(e=>{let t=function(e,t){return at.has(ot(e.serviceName))||t&&e.durationMinutes===it&&ot(e.serviceName)===ot(t.name)?rt:e.serviceName}(e,n),i=r.get(t)??{serviceName:t===rt&&n?n.name:e.serviceName,completedCount:0,completedCents:0,scheduledCount:0,scheduledCents:0};e.isCompleted?(i.completedCount+=1,i.completedCents+=e.priceCents??0):(i.scheduledCount+=1,i.scheduledCents+=e.priceCents??0),r.set(t,i)}),Array.from(r.values()).sort((e,t)=>t.completedCents+t.scheduledCents-(e.completedCents+e.scheduledCents))}function ct(e){let{adminNow:t,adminServices:n,appointments:r,financeMonth:i,hasInitializedFinanceMonthRef:a,isAuthenticated:o,isLoading:s,setAppointments:c,setFinanceMonth:l,setPanelError:u,setSelectedAdminAppointment:d,setSelectedClient:f,setUpdatingPaymentAppointmentIds:p,updatingPaymentAppointmentIds:m}=e,h=R.useMemo(()=>{let[e,t]=i.split(`-`).map(Number);return new Date(e,t-1,1,12,0,0).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})},[i]),g=R.useMemo(()=>{let e=_(new Date).slice(0,7),t=r.filter(e=>![`cancelled`,`no-show`].includes(e.status)).map(e=>e.appointment_date.slice(0,7)).sort(),n=r.filter(t=>![`cancelled`,`no-show`].includes(t.status)&&t.appointment_date>=e+`-01`).map(e=>e.appointment_date.slice(0,7)).sort();return{first:t[0]??e,last:n.at(-1)??e}},[r]),v=R.useMemo(()=>{let[e,t]=g.first.split(`-`).map(Number),[n,r]=g.last.split(`-`).map(Number),i=Math.max(1,(n-e)*12+r-t+1);return Array.from({length:i},(e,t)=>{let n=function(e,t){let[n,r]=e.split(`-`).map(Number),i=new Date(n,r-1+t,1,12,0,0);return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,`0`)}`}(g.first,t),[r,i]=n.split(`-`).map(Number);return{value:n,label:new Date(r,i-1,1,12).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}})},[g]);R.useEffect(()=>{!o||s||a.current||(l(g.first),a.current=!0)},[o,s,g.first,a,l]);let y=R.useMemo(()=>r.filter(e=>e.appointment_date.startsWith(i)),[r,i]),b=R.useMemo(()=>y.filter(e=>e.status!==`cancelled`&&e.status!==`no-show`&&(e.status===`completed`||J(e).getTime()<=t.getTime())),[y,t]),x=R.useMemo(()=>y.filter(e=>e.status!==`cancelled`&&e.status!==`no-show`&&e.status!==`completed`&&J(e).getTime()>t.getTime()),[y,t]),S=R.useMemo(()=>st([...b,...x].map(e=>({serviceName:e.service_name,durationMinutes:e.duration_minutes,priceCents:e.price_cents,isCompleted:e.status===`completed`||J(e).getTime()<=t.getTime()})),n.map(e=>({name:e.name,durationMinutes:e.duration_minutes}))),[b,x,t,n]),C=S.reduce((e,t)=>e+t.completedCents,0),w=S.reduce((e,t)=>e+t.scheduledCents,0);return{financeAppointmentCount:S.reduce((e,t)=>e+t.completedCount+t.scheduledCount,0),financeMonthLabel:h,financeMonthOptions:v,financeReceivableCents:w,financeReceivedCents:C,financeServiceSummary:S,toggleAppointmentPayment:async function(e){if(m.includes(e.id))return;let t=!e.is_paid;u(``),p(t=>[...t,e.id]);try{let{data:n,error:r}=await L.from(`appointments`).update({is_paid:t}).eq(`id`,e.id).select(`id, is_paid`).single();if(r||!n)throw r??Error(`O agendamento não retornou o status do pagamento.`);let i=!!n.is_paid,a=t=>t.id===e.id?{...t,is_paid:i}:t;c(e=>e.map(a)),d(e=>e&&a(e)),f(e=>e&&{...e,appointments:e.appointments.map(a),lastAppointment:e.lastAppointment?a(e.lastAppointment):null,nextAppointment:e.nextAppointment?a(e.nextAppointment):null})}catch(e){console.error(`Erro ao atualizar pagamento do agendamento:`,e),u(`Não foi possível atualizar o pagamento deste agendamento.`)}finally{p(t=>t.filter(t=>t!==e.id))}}}}function lt(e){let{adminPushState:t,isAuthenticated:n,isUpdatingAdminPush:r,setAdminPushMessage:i,setAdminPushState:a,setAdminReferrals:o,setAdminReferralsError:s,setIsUpdatingAdminPush:c}=e;return{openAdminNotifications:function(){n&&L.rpc(`get_admin_referrals`).then(({data:e,error:t})=>{t?s(`Não foi possível carregar as indicações agora.`):(s(``),o(e??[]))}),a(`loading`),i(``),W().then(e=>{a(e),i(e===`configuration-error`?`Configuração Web Push indisponível.`:e===`blocked`?`Permissão de notificações bloqueada no navegador.`:e===`unsupported`?`Este navegador não oferece suporte a Web Push.`:``)}).catch(e=>{a(`error`),i(e instanceof Error?e.message:`Não foi possível confirmar o estado das notificações ADM.`)})},toggleAdminPush:async function(){if(!(r||t===`loading`||t===`unsupported`||t===`configuration-error`||t===`blocked`)){c(!0),i(``);try{if(t===`error`){a(`loading`);let e=await W();a(e),i(e===`enabled`?`Notificações confirmadas neste aparelho.`:``)}else if(t===`enabled`){a(`loading`),await ie();let e=await W();if(e===`enabled`)throw Error(`O backend ainda informa que este aparelho está inscrito no escopo ADM.`);a(e),i(`Notificações desativadas neste aparelho.`)}else{a(`loading`),await G();let e=await W();if(e!==`enabled`)throw Error(`O backend não confirmou a ativação neste aparelho.`);a(e),i(`Notificações ativadas neste aparelho.`)}}catch(e){console.error(`Erro ao configurar notificações push:`,e);let t=await W().catch(()=>`error`);a(t),i(t===`error`?e instanceof Error?e.message:`Não foi possível confirmar o estado no backend. Tente novamente.`:e instanceof Error?e.message:`Não foi possível configurar as notificações.`)}finally{c(!1)}}}}}function ut(){let[e,t]=R.useState(_(new Date)),[n,r]=R.useState(()=>{let e=new Date;return new Date(e.getFullYear(),e.getMonth(),1)}),[i,a]=R.useState(``),[o,s]=R.useState(``),[c,l]=R.useState(!1),[u,d]=R.useState(!1),[f,p]=R.useState(``),[m,h]=R.useState(``),[g,v]=R.useState(null),[y,b]=R.useState(``),[x,S]=R.useState(()=>D(new Date)),[C,w]=R.useState(()=>{let e=te(D(new Date));return new Date(e.getFullYear(),e.getMonth(),1)}),[T,E]=R.useState(``),[O,k]=R.useState(``),[A,j]=R.useState(``),[M,N]=R.useState(null),[ee,P]=R.useState(!1),[F,I]=R.useState(`agenda`),[L,ne]=R.useState(null),[z,B]=R.useState(!1),[re,V]=R.useState(!1),[H,U]=R.useState(``);return{blockCalendarMonth:C,blockDate:x,blockError:H,editingPersonalBlockId:M,isCreatingPersonalBlock:ee,isCreatingScheduleEntry:u,isDeletingScheduleBlock:z,isSavingPersonalBlock:re,isSavingScheduleConfig:c,personalBlockEditorReturnView:F,personalBlockEnd:O,personalBlockReason:A,personalBlockStart:T,scheduleBlockPendingDelete:L,scheduleConfigCalendarMonth:n,scheduleConfigDate:e,scheduleConfigError:i,scheduleConfigSuccess:o,scheduleEntryClient:g,scheduleEntryClientSearch:m,scheduleEntryServiceId:y,scheduleEntryTime:f,setBlockCalendarMonth:w,setBlockDate:S,setBlockError:U,setEditingPersonalBlockId:N,setIsCreatingPersonalBlock:P,setIsCreatingScheduleEntry:d,setIsDeletingScheduleBlock:B,setIsSavingPersonalBlock:V,setIsSavingScheduleConfig:l,setPersonalBlockEditorReturnView:I,setPersonalBlockEnd:k,setPersonalBlockReason:j,setPersonalBlockStart:E,setScheduleBlockPendingDelete:ne,setScheduleConfigCalendarMonth:r,setScheduleConfigDate:t,setScheduleConfigError:a,setScheduleConfigSuccess:s,setScheduleEntryClient:v,setScheduleEntryClientSearch:h,setScheduleEntryServiceId:b,setScheduleEntryTime:p}}function dt(){let[e,t]=R.useState(``),[n,r]=R.useState(``),[i,a]=R.useState(null),[o,s]=R.useState(``),[c,l]=R.useState(``),[u,d]=R.useState(``),[f,p]=R.useState(!1),[m,h]=R.useState(null),[g,_]=R.useState(null),[v,y]=R.useState(null),[b,x]=R.useState(null),[S,C]=R.useState(null);return{deletingServiceId:S,editingServiceId:v,expandedServiceId:b,savingServiceId:i,serviceAvailabilitySavingId:m,serviceFormDuration:u,serviceFormName:o,serviceFormPrice:c,servicePendingDeleteId:g,setDeletingServiceId:C,setEditingServiceId:y,setExpandedServiceId:x,setSavingServiceId:a,setServiceAvailabilitySavingId:h,setServiceFormDuration:d,setServiceFormName:s,setServiceFormPrice:l,setServicePendingDeleteId:_,setSettingsError:t,setSettingsSuccess:r,setShowServiceForm:p,settingsError:e,settingsSuccess:n,showServiceForm:f}}var en=new Set([11,12,13,14,15,16,17,18,19,21,22,24,27,28,31,32,33,34,35,37,38,41,42,43,44,45,46,47,48,49,51,53,54,55,61,62,63,64,65,66,67,68,69,71,73,74,75,77,79,81,82,83,84,85,86,87,88,89,91,92,93,94,95,96,97,98,99]);function tn(e){let t=e.replace(/\D/g,``);if(t.startsWith(`55`)&&(t=t.slice(2)),t.startsWith(`0`)&&(t=t.slice(1)),t.length!==10&&t.length!==11)return null;let n=Number(t.slice(0,2)),r=t.slice(2);return en.has(n)?r.length===8?/^[6-9]/.test(r)?`55${n}9${r}`:`55${t}`:r.length===9&&/^[6-9]/.test(r)?`55${t}`:null:null}var $=n();function nn({phone:e}){let t=tn(e);return t?$.jsx(`a`,{className:`admin-whatsapp-phone`,href:`https://wa.me/${t}`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Abrir o WhatsApp de ${e}`,onClick:e=>e.stopPropagation(),children:e}):$.jsx($.Fragment,{children:e})}function rn(e){return e.replace(/\D/g,``)}function an(e,t){if(e.client_id){let n=t.find(t=>t.key===`profile:${e.client_id}`);if(n)return n.key}let n=rn(e.client_phone);if(n){let e=t.find(e=>rn(e.phone)===n);if(e)return e.key}let r=e.client_email?.trim().toLocaleLowerCase(`pt-BR`);if(r){let e=t.find(e=>e.email.trim().toLocaleLowerCase(`pt-BR`)===r);if(e)return e.key}return null}function on(){function e(e){return c(e)}async function t(t){let{data:n,error:r}=await S((e,t)=>L.from(`client_profiles`).select(`id, full_name, phone, email, musical_taste, created_at, updated_at`).order(`id`).range(e,t));if(r)throw r;let i=e(t.phone);if(i){let t=(n??[]).find(t=>e(t.phone??``)===i)??null;if(t)return t}return null}return{ensureClientProfile:async function(e){let n=await t(e);if(n){let t={full_name:e.name.trim(),phone:e.phone.trim(),email:e.email.trim()||null,musical_taste:e.musicalTaste.trim()||null,updated_at:new Date().toISOString()},{data:r,error:i}=await L.from(`client_profiles`).update(t).eq(`id`,n.id).select(`id, full_name, phone, email, musical_taste, created_at, updated_at`).single();if(i)throw i;return r}let{data:r,error:i}=await L.from(`client_profiles`).insert({full_name:e.name.trim(),phone:e.phone.trim(),email:e.email.trim()||null,musical_taste:e.musicalTaste.trim()||null}).select(`id, full_name, phone, email, musical_taste, created_at, updated_at`).single();if(i)throw i;return r},findClientProfile:t,normalizeClientPhone:e}}function sn(e){let{adminClientProfiles:t,adminNow:n,adminView:r,appointments:i,clearNailRecordsForSelectionChange:a,clientAppointmentFilter:o,clientSearch:s,normalizeClientPhone:c,pendingClientNavigationKey:l,setAdminView:u,setAppointmentSearch:d,setClientAppointmentFilter:f,setClientSearch:p,setEditingClient:m,setExpandedClientCardKey:h,setPanelError:g,setPendingClientNavigationKey:_,setSelectedClient:v}=e,y=R.useMemo(()=>{let e=new Map,r=new Map,a=new Map;return t.forEach(t=>{let n=c(t.phone??``),i=`profile:${t.id}`;e.set(i,{key:i,profile:t,appointments:[]}),r.set(t.id,i),n&&a.set(n,i)}),i.forEach(t=>{let n=c(t.client_phone),i=t.client_id?r.get(t.client_id):void 0,o=n?a.get(n):void 0,s=i??o??`legacy:${n||t.id}`,l=e.get(s);l?l.appointments.push(t):(e.set(s,{key:s,profile:null,appointments:[t]}),n&&a.set(n,s))}),Array.from(e.values()).map(e=>{let t=e.appointments.filter(e=>!e.client_hidden);if(e.appointments.length>0&&t.length===0)return null;let r=[...t].sort((e,t)=>J(t).getTime()-J(e).getTime()),i=r[0]??null,a=r.filter(e=>e.status!==`cancelled`&&e.status!==`no-show`&&(e.status===`completed`||Y(e).getTime()<=n.getTime())),o=r.filter(e=>e.status!==`cancelled`&&e.status!==`no-show`&&e.status!==`completed`&&Y(e).getTime()>n.getTime()).sort((e,t)=>J(e).getTime()-J(t).getTime()),s=e.profile;return{key:e.key,name:s?.full_name??i?.client_name??`Cliente`,phone:s?.phone??i?.client_phone??``,email:s?.email??i?.client_email??``,musicalTaste:s?.musical_taste??i?.musical_taste??``,appointments:r,lastAppointment:a[0]??null,nextAppointment:o[0]??null}}).filter(e=>e!==null).sort((e,t)=>e.name.localeCompare(t.name,`pt-BR`))},[i,t,n]),b=R.useMemo(()=>X(y,``,o,n).length,[y,o,n]),x=R.useMemo(()=>X(y,s,o,n),[y,s,o,n]);return R.useEffect(()=>{if(r!==`clients`||!l)return;let e=x.find(e=>e.key===l);if(!e)return;h(e.key);let t=window.requestAnimationFrame(()=>{document.getElementById(`admin-client-card-${encodeURIComponent(e.key)}`)?.scrollIntoView({behavior:`smooth`,block:`center`}),_(null)});return()=>window.cancelAnimationFrame(t)},[r,x,l,h,_]),{clientCategoryCount:b,clients:y,filteredClients:x,goToClientFromAppointment:function(e){let t=an(e,y);t?(d(``),p(``),f(`all`),a(),v(null),m(null),u(`clients`),_(t)):g(`Não foi possível localizar o cadastro desta cliente.`)}}}function cn(e){let{adminBlocks:t,adminView:n,appointments:i,blockDate:a,editingPersonalBlockId:o,personalBlockEditorReturnView:s,personalBlockEnd:c,personalBlockReason:u,personalBlockStart:d,scheduleBlockPendingDelete:f,setAdminBlocks:p,setAdminView:m,setBlockCalendarMonth:h,setBlockDate:g,setBlockError:_,setEditingPersonalBlockId:v,setIsCreatingPersonalBlock:y,setIsDeletingScheduleBlock:b,setIsSavingPersonalBlock:S,setPersonalBlockEditorReturnView:C,setPersonalBlockEnd:w,setPersonalBlockReason:T,setPersonalBlockStart:E,setScheduleBlockPendingDelete:O}=e;async function k(e){let{error:n}=t.find(t=>t.id===e)?.is_personal_commitment?await L.rpc(`admin_delete_personal_schedule_block`,{p_block_id:e}):await L.from(`schedule_blocks`).delete().eq(`id`,e);return n?(_(`Não foi possível remover o bloqueio.`),!1):(p(t=>t.filter(t=>t.id!==e)),!0)}function A(){v(null),E(``),w(``),T(``),y(!1),_(``),m(s)}return{cancelPersonalBlockEdit:A,confirmAndDeleteScheduleBlock:async function(e){O(e)},openPersonalBlockEditor:function(e){C(n===`blocks`?`blocks`:`agenda`),g(e.block_date),h(new Date(`${e.block_date}T12:00:00`)),v(e.id),E(String(e.start_time).slice(0,5)),w(String(e.end_time).slice(0,5)),T(e.reason??``),y(!0),_(``),m(`blocks`),window.setTimeout(()=>document.getElementById(`admin-personal-block-form`)?.scrollIntoView({behavior:`smooth`,block:`center`}),40)},removePendingScheduleBlock:async function(){if(f){_(``),b(!0);try{await k(f.id)&&O(null)}finally{b(!1)}}},savePersonalScheduleBlock:async function(e){e.preventDefault();let n=!!o,s=u.trim();if(!a||!d||!c||!s){_(`Informe a data, os horários e a justificativa.`);return}let f=q(d),m=q(c);if(f>=m){_(`O horário final precisa ser posterior ao horário inicial no mesmo dia.`);return}let h=i.find(e=>{if(e.appointment_date!==a||[`cancelled`,`no-show`].includes(e.status))return!1;let t=q(e.start_time),n=t+r(Math.max(1,Number(e.duration_minutes)||1));return l(f,m,t,n)});if(h){let e=q(h.start_time),t=e+r(Math.max(1,Number(h.duration_minutes)||1));_(`O intervalo conflita com o atendimento de ${String(h.client_name).trim()} (${x(e)}–${x(t)}). Resolva o atendimento pelos controles administrativos; ele não foi alterado e o bloqueio não foi gravado.`)}else{S(!0),_(``);try{let e=t.some(e=>e.id===o&&!e.is_personal_commitment),{data:r,error:i}=e?await L.from(`schedule_blocks`).update({block_date:a,start_time:d,end_time:c,reason:s}).eq(`id`,o).select():await L.rpc(o?`admin_update_personal_schedule_block`:`admin_create_personal_schedule_block`,o?{p_block_id:o,p_block_date:a,p_start_time:d,p_end_time:c,p_reason:s}:{p_block_date:a,p_start_time:d,p_end_time:c,p_reason:s});if(i)throw i;let l=Array.isArray(r)?r[0]:r;if(!l)throw Error(`O servidor não retornou o bloqueio salvo.`);let u={...l,start_time:String(l.start_time).slice(0,5),end_time:String(l.end_time).slice(0,5),is_personal_commitment:!e};p(e=>o?e.map(e=>e.id===u.id?u:e):[...e,u]),n?A():(E(``),w(``),T(``),y(!1),_(``))}catch(e){let t=e instanceof Error?e.message:String(e?.message??e);_(t.toLowerCase().includes(`conflit`)||t.toLowerCase().includes(`agendamento`)?`${t} Nenhum atendimento foi alterado e o bloqueio não foi gravado.`:t)}finally{S(!1)}}},selectBlockDate:function(e){if(e<D(new Date))return;let t=new Date(e+`T12:00:00`);g(e),h(new Date(t.getFullYear(),t.getMonth(),1)),_(``)}}}function ln(){function e(e){return e.completion_recorded_without_time?`Antecipada`:e.status===`cancelled`?`Cancelado`:e.status===`completed`?`Realizado`:e.status===`no-show`?`Não compareceu`:e.confirmation_sent_at?`Confirmado`:`Agendado`}return{getAdminAppointmentDisplayStatusLabel:e,getAdminAppointmentStatusClassName:function(t){let n=e(t);return n===`Agendado`?`admin-status admin-status--scheduled`:n===`Realizado`?`admin-status admin-status--completed`:`admin-status admin-status--${t.status}`},getAppointmentStatusLabel:function(e){return e===`completed`?`Concluído`:e===`cancelled`?`Cancelado`:e===`no-show`?`Não compareceu`:e===`pending`?`Pendente`:`Confirmado`},isActiveReferralAppointment:function(e){return(e.status===`pending`||e.status===`confirmed`)&&!!(e.referral_reward_id||e.referral_discount_percent===30)},isActiveReferredFirstAppointment:function(e){return[`pending`,`confirmed`].includes(e.status)&&!!e.is_referred_first_appointment}}}function un(e){let{appointmentConfirmation:t,appointmentEditError:n,cancelAppointment:r,confirmCancelAppointment:i,confirmDeleteAppointment:a,deleteConfirmedAppointmentFromHistory:o,deletingConfirmedAppointmentId:s,editAppointmentAvailableTimes:c,editAppointmentDate:l,editAppointmentTime:u,editCalendarMonth:d,editCanAnticipatePastDate:f,editSelectedService:p,editVisibleWeekDates:m,editWeekReferenceDate:h,getEditAppointmentMonthCells:g,isCancellingAdminAppointment:v,isSavingAppointment:y,moveEditAppointmentWeek:b,openEditAppointmentMonthCalendar:x,saveAppointmentChanges:S,selectedAdminAppointment:C,selectEditAppointmentDate:w,setAppointmentConfirmation:T,setAppointmentEditError:E,setEditAppointmentTime:D,setEditCalendarMonth:O,setSelectedAdminAppointment:k,setShowEditDateTimePicker:A,showEditDateTimePicker:j,showEditMonthCalendar:M}=e;return{renderSelectedAppointmentEditor:()=>C?$.jsx(`div`,{className:`admin-appointment-edit-backdrop admin-client-flow-backdrop`,children:$.jsxs(`section`,{className:`admin-modal admin-appointment-edit-modal`,role:`region`,"aria-labelledby":`admin-appointment-edit-title`,children:[$.jsxs(`div`,{className:`admin-modal__header`,children:[$.jsx(`div`,{children:$.jsx(`h2`,{id:`admin-appointment-edit-title`,children:`Editar data e horário`})}),$.jsx(`button`,{className:`admin-modal__close`,type:`button`,"aria-label":`Fechar edição do agendamento`,onClick:()=>k(null),children:`×`})]}),$.jsx(`div`,{className:`admin-modal__body`,children:$.jsxs(`div`,{className:`admin-edit-form`,children:[$.jsxs(`div`,{className:`admin-edit-date-time admin-edit-form__full`,children:[$.jsx(`span`,{className:`admin-edit-date-time__label`,children:`Data e hora`}),$.jsxs(`button`,{type:`button`,className:`admin-edit-date-time__toggle${j?` is-open`:``}`,onClick:()=>{A(e=>!e),E(``)},children:[$.jsx(`span`,{className:`admin-edit-date-time__icon`,"aria-hidden":`true`,children:`📅`}),$.jsxs(`div`,{className:`admin-edit-date-time__selected`,children:[$.jsx(`small`,{children:`Data selecionada`}),$.jsx(`strong`,{children:l?K(l):`Escolha uma data`}),$.jsx(`span`,{className:`admin-edit-date-time__time`,children:l<_(new Date)?`Manutenção antecipada · sem horário`:u||`Escolha o horário`})]}),$.jsx(`span`,{className:`admin-edit-date-time__chevron`,"aria-hidden":`true`,children:j?`⌃`:`⌄`})]}),j&&$.jsxs(`div`,{className:`admin-edit-date-time__picker`,children:[$.jsxs(`div`,{className:`admin-manual-week-picker`,children:[$.jsxs(`div`,{className:`admin-manual-week-picker__top`,children:[$.jsxs(`div`,{className:`admin-manual-week-picker__month`,children:[$.jsx(`button`,{type:`button`,onClick:x,"aria-label":`Abrir calendário mensal`,children:`📅`}),$.jsx(`strong`,{children:new Date(`${h}T12:00:00`).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})})]}),$.jsxs(`div`,{className:`admin-manual-week-picker__navs`,children:[$.jsx(`button`,{type:`button`,onClick:()=>b(-1),"aria-label":`Semana anterior`,children:`‹`}),$.jsx(`button`,{type:`button`,onClick:()=>b(1),"aria-label":`Próxima semana`,children:`›`})]})]}),$.jsxs(`div`,{className:`admin-manual-week-days`,children:[$.jsx(`div`,{className:`admin-manual-week-days__row admin-manual-week-days__row--four`,children:m.slice(0,4).map(e=>{let t=new Date(`${e}T12:00:00`),n=e<_(new Date);return $.jsxs(`button`,{type:`button`,disabled:n&&!f,className:`admin-manual-week-day${l===e?` is-selected`:``}${n?` is-past`:``}`,onClick:()=>w(e),children:[$.jsx(`span`,{children:t.toLocaleDateString(`pt-BR`,{weekday:`short`}).replace(`.`,``)}),$.jsx(`strong`,{children:String(t.getDate()).padStart(2,`0`)})]},e)})}),$.jsx(`div`,{className:`admin-manual-week-days__row admin-manual-week-days__row--three`,children:m.slice(4).map(e=>{let t=new Date(`${e}T12:00:00`),n=e<_(new Date);return $.jsxs(`button`,{type:`button`,disabled:n&&!f,className:`admin-manual-week-day${l===e?` is-selected`:``}${n?` is-past`:``}`,onClick:()=>w(e),children:[$.jsx(`span`,{children:t.toLocaleDateString(`pt-BR`,{weekday:`short`}).replace(`.`,``)}),$.jsx(`strong`,{children:String(t.getDate()).padStart(2,`0`)})]},e)})})]}),M&&$.jsxs(`div`,{className:`admin-manual-month-calendar`,children:[$.jsxs(`div`,{className:`admin-manual-month-calendar__header`,children:[$.jsx(`button`,{type:`button`,onClick:()=>O(e=>new Date(e.getFullYear(),e.getMonth()-1,1)),children:`‹`}),$.jsx(`strong`,{children:d.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,onClick:()=>O(e=>new Date(e.getFullYear(),e.getMonth()+1,1)),children:`›`})]}),$.jsx(`div`,{className:`admin-manual-month-calendar__weekdays`,children:[`DOM`,`SEG`,`TER`,`QUA`,`QUI`,`SEX`,`SÁB`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsx(`div`,{className:`admin-manual-month-calendar__grid`,children:g().map((e,t)=>{if(!e)return $.jsx(`span`,{className:`is-empty`},`edit-empty-${t}`);let n=e<_(new Date);return $.jsx(`button`,{type:`button`,disabled:n&&!f,className:`${l===e?`is-selected`:``}${n?` is-past`:``}`,onClick:()=>w(e),children:new Date(`${e}T12:00:00`).getDate()},e)})})]})]}),$.jsxs(`div`,{className:`admin-edit-date-time__times${l<_(new Date)?` is-anticipated`:``}`,children:[$.jsxs(`div`,{className:`admin-edit-date-time__times-heading`,children:[$.jsx(`strong`,{children:l<_(new Date)?`Manutenção antecipada`:`Horários disponíveis`}),$.jsx(`span`,{children:p?`${p.duration_minutes} min`:``})]}),l<_(new Date)?$.jsx(`div`,{className:`admin-manual-times__empty`,children:`Para registrar manutenção antecipada, não é necessário escolher horário.`}):$.jsx(`div`,{className:`admin-manual-times`,children:c.map(e=>$.jsx(`button`,{type:`button`,className:u===e?`is-selected`:``,onClick:()=>{D(e),E(``)},children:e},e))}),l>=_(new Date)&&!c.length&&$.jsx(`div`,{className:`admin-manual-times__empty`,children:`Nenhum horário disponível para este serviço neste dia.`})]})]})]}),n&&$.jsx(`p`,{className:`admin-reschedule__message admin-edit-form__full`,children:n}),$.jsxs(`div`,{className:`admin-edit-actions`,children:[$.jsx(`button`,{className:`save`,type:`button`,disabled:y,onClick:()=>void S(),children:y?`Salvando...`:l<_(new Date)?`Confirmar manutenção antecipada`:`Salvar alterações`}),$.jsx(`button`,{className:`cancel`,type:`button`,onClick:()=>void r(C),children:`Cancelar agendamento`}),(C.status===`confirmed`||C.status===`pending`)&&$.jsx(`button`,{className:`cancel`,type:`button`,disabled:s===C.id,onClick:()=>void o(C),children:s===C.id?`Excluindo...`:`Excluir agendamento`}),$.jsx(`button`,{className:`close`,type:`button`,onClick:()=>k(null),children:`Fechar`})]}),t?.appointment.id===C.id&&$.jsxs(`div`,{className:`admin-appointment-confirmation`,role:`alertdialog`,"aria-label":`Confirmar ação do agendamento`,children:[$.jsx(`p`,{children:t.kind===`cancel`?`Cancelar o agendamento de ${C.client_name}? Ele permanecerá no histórico como cancelado.`:t.kind===`delete`?`Excluir definitivamente o agendamento de ${C.client_name} em ${K(C.appointment_date)} às ${String(C.start_time).slice(0,5)}? Ele não ficará no histórico como cancelado.`:t.kind===`reopen`?`Este atendimento está encerrado. Deseja reabri-lo como agendado na nova data? O estado anterior será preservado no histórico de auditoria.`:`Confirmar ação?`}),$.jsxs(`div`,{children:[$.jsx(`button`,{type:`button`,disabled:y||v||s===C.id,onClick:()=>T(null),children:`Voltar`}),$.jsx(`button`,{type:`button`,disabled:y||v||s===C.id,onClick:()=>{let e=t;e&&(e.kind===`cancel`?i(C):e.kind===`delete`?a(C):e.kind===`reopen`&&(T(null),S(!0)))},children:t.kind===`cancel`?v?`Cancelando...`:`Confirmar cancelamento`:t.kind===`delete`?s===C.id?`Excluindo...`:`Excluir agendamento`:`Reabrir e salvar`})]})]})]})})]})}):null}}var dn=$.jsx(`span`,{className:`admin-referral-discount`,title:`30% de desconto de indicação`,children:`-30%`}),er=$.jsx(`span`,{className:`admin-referral-discount admin-referral-discount--referred`,title:`Cliente que veio por indicação`,children:`Indicada`});function tr(e){let{adminClientProfiles:t,blockError:n,canRestoreCancelledAppointment:r,confirmAndDeleteScheduleBlock:i,expandedAppointmentCardId:a,getAdminAppointmentDisplayStatusLabel:o,getAdminAppointmentStatusClassName:s,goToClientFromAppointment:c,isActiveReferralAppointment:l,isActiveReferredFirstAppointment:u,isDeletingScheduleBlock:d,openAppointmentDetails:p,openPersonalBlockEditor:m,removePendingScheduleBlock:h,renderSelectedAppointmentEditor:g,scheduleBlockPendingDelete:v,selectedAdminAppointment:y,setAppointmentToRestore:b,setBlockError:x,setExpandedAppointmentCardId:S,setScheduleBlockPendingDelete:C,toggleAppointmentPayment:w,updatingPaymentAppointmentIds:T}=e;function E(e){let t=_(new Date);if(!(e.appointment_date>=t&&e.status!==`completed`&&e.status!==`cancelled`&&e.status!==`no-show`))return null;let n=!!e.is_paid,r=T.includes(e.id);return $.jsxs(`div`,{className:`admin-payment-control${n?` is-paid`:` is-unpaid`}`,onClick:e=>e.stopPropagation(),onKeyDown:e=>e.stopPropagation(),children:[$.jsx(`small`,{children:n?`Pago`:`Não pago`}),$.jsx(`button`,{type:`button`,role:`switch`,"aria-checked":n,"aria-label":`${n?`Marcar como não pago`:`Marcar como pago`}: ${e.client_name}`,title:n?`Pago — toque para alterar`:`Não pago — toque para alterar`,disabled:r,onClick:()=>void w(e),children:$.jsx(`span`,{})})]})}let D=e=>{let t=e.reason?.trim()??``,r=!!e.is_personal_commitment;return $.jsxs(`article`,{className:`admin-booking-card admin-block-card admin-agenda-block-row${r?` admin-block-card--personal`:``}`,style:r?{border:`2px solid rgba(150, 72, 92, .38)`,background:`linear-gradient(135deg, rgba(255, 249, 250, .98), rgba(255, 255, 255, .96))`}:void 0,"aria-label":`Bloqueado de ${String(e.start_time).slice(0,5)} a ${String(e.end_time).slice(0,5)}, ${K(e.block_date)}`,children:[$.jsxs(`div`,{className:`admin-block-card__top`,children:[$.jsxs(`span`,{className:`admin-block-card__time`,children:[String(e.start_time).slice(0,5),` – `,String(e.end_time).slice(0,5)]}),$.jsx(`span`,{className:`admin-block-card__badge`,children:r?`Compromisso pessoal`:`Horário bloqueado`})]}),$.jsx(`h3`,{children:`BLOQUEADO`}),t&&$.jsx(`p`,{className:`admin-block-card__reason`,style:{whiteSpace:`pre-wrap`,overflowWrap:`anywhere`},children:t}),$.jsxs(`div`,{className:`admin-booking-card__compact-date`,children:[$.jsx(`span`,{children:`Data:`}),$.jsx(`strong`,{children:K(e.block_date)})]}),$.jsxs(`div`,{className:`admin-booking-card__footer`,style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[$.jsx(`button`,{type:`button`,onClick:()=>m(e),children:`Editar compromisso`}),v?.id===e.id?$.jsxs(`div`,{className:`admin-block-inline-confirm`,role:`group`,"aria-label":`Confirmar remoção do bloqueio`,children:[$.jsx(`span`,{children:`Remover este bloqueio?`}),n&&$.jsx(`small`,{role:`alert`,children:n}),$.jsx(`button`,{type:`button`,disabled:d,onClick:()=>{C(null),x(``)},children:`Cancelar`}),$.jsx(`button`,{type:`button`,disabled:d,onClick:()=>void h(),children:d?`Removendo...`:`Confirmar remoção`})]}):$.jsx(`button`,{type:`button`,onClick:()=>void i(e),children:`Remover bloqueio`})]})]},`schedule-block-${e.id}`)},O=e=>e.kind===`block`?D(e.block):A(e.appointment),k=e=>{let n=a===e.id,i=t.find(t=>t.id===e.client_id);return $.jsxs(`article`,{className:`admin-agenda-client-row${n?` is-expanded`:``}`,children:[$.jsxs(`div`,{className:`admin-agenda-client-row__main`,children:[$.jsx(`time`,{children:e.completion_recorded_without_time?`—`:String(e.start_time).slice(0,5)}),i?$.jsx(j,{profileId:i.id,name:e.client_name,path:i.profile_photo_path,size:38}):$.jsx(j,{profileId:`unavailable`,name:e.client_name,size:38}),$.jsxs(`div`,{className:`admin-agenda-client-row__identity`,children:[$.jsx(`strong`,{children:e.client_name}),$.jsx(`span`,{children:e.service_name})]})]}),$.jsxs(`div`,{className:`admin-agenda-client-row__status-line`,children:[$.jsxs(`span`,{className:`admin-status-group`,children:[$.jsx(`span`,{className:s(e),children:o(e)}),u(e)&&er,l(e)&&dn]}),$.jsxs(`div`,{className:`admin-agenda-client-row__quick-actions`,children:[$.jsx(`button`,{className:`admin-agenda-client-row__payment-button${e.is_paid?` is-paid`:` is-unpaid`}`,type:`button`,"aria-pressed":!!e.is_paid,disabled:T.includes(e.id),onClick:()=>void w(e),children:e.is_paid?`Pago`:`Não pago`}),$.jsx(`button`,{className:`admin-agenda-client-row__details-button`,type:`button`,"aria-expanded":n,onClick:()=>S(t=>t===e.id?null:e.id),children:n?`Fechar`:`Detalhes`})]})]}),n&&$.jsxs(`div`,{className:`admin-agenda-client-row__details`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Data`}),$.jsx(`strong`,{children:K(e.appointment_date)})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Duração`}),$.jsxs(`strong`,{children:[e.duration_minutes,` min`]})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Valor`}),$.jsx(`strong`,{children:e.price_cents===null?`Não informado`:f(e.price_cents)})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Telefone`}),$.jsx(`strong`,{children:$.jsx(nn,{phone:e.client_phone})})]}),$.jsxs(`div`,{className:`admin-agenda-client-row__actions`,children:[$.jsx(`button`,{type:`button`,onClick:()=>p(e),children:`Editar agendamento`}),$.jsx(`button`,{type:`button`,onClick:()=>c(e),children:`Ir para cliente`}),r(e)&&$.jsx(`button`,{type:`button`,className:`admin-restore-completed-button`,onClick:()=>b(e),children:`Restaurar como realizado`})]}),y?.id===e.id&&$.jsx(`div`,{className:`admin-agenda-client-row__inline-editor`,children:g()})]})]},e.id)},A=e=>{let n=a===e.id,i=t.find(t=>t.id===e.client_id);function d(){S(t=>t===e.id?null:e.id)}return $.jsxs(`article`,{className:`admin-booking-card admin-booking-card--collapsible${n?` is-expanded`:``}${e.status===`cancelled`?` is-cancelled`:``}`,onClick:d,role:`button`,tabIndex:0,"aria-expanded":n,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),d())},children:[E(e),$.jsxs(`div`,{className:`admin-booking-card__top`,children:[$.jsxs(`div`,{className:`admin-booking-card__client-heading`,children:[i?$.jsx(j,{profileId:i.id,name:e.client_name,path:i.profile_photo_path,size:38}):$.jsx(j,{profileId:`unavailable`,name:e.client_name,size:38}),$.jsxs(`div`,{children:[$.jsx(`span`,{className:`admin-booking-card__time`,children:e.completion_recorded_without_time?`Sem horário`:String(e.start_time).slice(0,5)}),$.jsx(`h3`,{children:e.client_name})]})]}),$.jsxs(`span`,{className:`admin-status-group`,children:[$.jsx(`span`,{className:s(e),children:o(e)}),u(e)&&er,l(e)&&dn]})]}),$.jsxs(`div`,{className:`admin-booking-card__compact-date`,children:[$.jsx(`span`,{children:`Data`}),$.jsx(`strong`,{children:K(e.appointment_date)})]}),n&&$.jsxs($.Fragment,{children:[$.jsxs(`div`,{className:`admin-booking-card__details admin-booking-card__details--expanded`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Serviço`}),$.jsx(`strong`,{children:e.service_name})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Duração`}),$.jsxs(`strong`,{children:[e.duration_minutes,` min`]})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Valor`}),$.jsx(`strong`,{children:e.price_cents===null?`Não informado`:f(e.price_cents)}),e.referral_discount_percent===30&&$.jsx(`small`,{className:`admin-booking-card__discount-note`,children:`30% de desconto de indicação`})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Telefone`}),(()=>{let t=tn(e.client_phone);return t?$.jsx(`a`,{href:`https://wa.me/${t}`,target:`_blank`,rel:`noopener noreferrer`,children:$.jsx(`strong`,{children:e.client_phone})}):$.jsx(`strong`,{children:e.client_phone})})()]}),$.jsxs(`div`,{className:`admin-booking-card__music`,children:[$.jsx(`span`,{children:`Gosto musical`}),$.jsx(`strong`,{children:e.musical_taste?.trim()||`Não informado`})]})]}),$.jsxs(`div`,{className:`admin-booking-card__footer`,onClick:e=>e.stopPropagation(),children:[$.jsx(`button`,{type:`button`,onClick:()=>p(e),children:`Editar agendamento`}),$.jsx(`button`,{type:`button`,onClick:()=>c(e),children:`Ir para cliente`}),r(e)&&$.jsx(`button`,{type:`button`,className:`admin-restore-completed-button`,onClick:()=>b(e),children:`Restaurar como realizado`})]})]})]},e.id)};return{renderAdminAgendaClientRow:k,renderAdminAgendaEntry:O,renderBlockCard:D}}function nr(e){let{adminClientProfiles:t,clients:n,isSwapping:r,normalizeClientPhone:i,setAppointments:a,setIsSwapping:o,setPanelSuccess:s,setSwapClientSearch:c,setSwapError:l,setSwapFirstAppointment:u,setSwapFirstClient:d,setSwapSecondAppointment:f,setSwapSecondClient:p,setSwapStep:m,swapClientSearch:h,swapFirstAppointment:g,swapFirstClient:_,swapSecondAppointment:v,swapSecondClient:y}=e;function b(e){return e.appointments.filter(e=>(e.status===`pending`||e.status===`confirmed`)&&J(e).getTime()>Date.now()).sort((e,t)=>J(e).getTime()-J(t).getTime())}function x(e=!1){(!r||e)&&(m(null),d(null),p(null),u(null),f(null),l(``),c(``))}return{beginAppointmentSwap:function(e){l(``),d(e),p(null),u(null),f(null),c(``),m(`first`)},chooseFirstSwapAppointment:function(e){u(e),p(null),f(null),m(`client`)},chooseSecondSwapAppointment:function(e,t){p(t),f(e),m(`confirm`)},closeAppointmentSwap:x,confirmAppointmentCession:async function(){if(!_||!y||!g||r)return;let e=y.key.startsWith(`profile:`)?y.key.slice(8):t.find(e=>i(e.phone??``)===i(y.phone))?.id,n=g.client_id??(_.key.startsWith(`profile:`)?_.key.slice(8):t.find(e=>i(e.phone??``)===i(_.phone))?.id??null);if(!e){l(`Não foi possível identificar o cadastro das duas clientes para transferir o horário.`);return}o(!0),l(``);let{error:c}=await L.rpc(`admin_transfer_appointment_to_client`,{p_appointment_id:g.id,p_expected_client_id:n,p_expected_date:g.appointment_date,p_expected_time:g.start_time,p_new_client_id:e});if(c){l(c.message||`Não foi possível transferir o horário.`),o(!1);return}let u=t.find(t=>t.id===e);a(t=>t.map(t=>t.id===g.id?{...t,client_id:e,client_name:y.name,client_phone:y.phone,client_email:u?.email??null,musical_taste:u?.musical_taste??null,confirmation_sent_at:null}:t)),s(`Horário cedido para ${y.name}.`),o(!1),x(!0)},confirmAppointmentSwap:async function(){if(!g||!v||r)return;o(!0),l(``);let{data:e,error:t}=await L.rpc(`admin_swap_appointments`,{p_first_appointment_id:g.id,p_second_appointment_id:v.id});if(t){l(t.message||`Não foi possível trocar os horários.`),o(!1);return}let n=e;a(e=>e.map(e=>e.id===g.id?{...e,appointment_date:n?.first_new_date??v.appointment_date,start_time:n?.first_new_time??v.start_time}:e.id===v.id?{...e,appointment_date:n?.second_new_date??g.appointment_date,start_time:n?.second_new_time??g.start_time}:e)),s(`Horários trocados com sucesso.`),o(!1),x(!0)},getSwappableAppointments:b,openSwapClientAppointments:function(e){_?.key!==e.key&&(p(e),f(null),l(``),m(b(e).length?`second`:`cede-confirm`))},swapClientCandidates:R.useMemo(()=>{let e=h.trim().toLocaleLowerCase(`pt-BR`),t=i(h);return n.filter(n=>n.key===_?.key?!1:!e||n.name.toLocaleLowerCase(`pt-BR`).includes(e)||t.length>0&&i(n.phone).includes(t))},[n,h,_])}}function rr(e){let{adminClientProfiles:t,clearNailRecordsForSelectionChange:n,clientAnamnesis:r,editClientEmail:i,editClientMusicTaste:a,editClientName:o,editClientPhone:s,editingClient:c,findClientProfile:l,newClientEmail:d,newClientName:f,newClientPhone:p,normalizeClientPhone:m,setAdminClientProfiles:h,setAppointments:g,setClientAnamnesis:_,setClientAppointmentFilter:v,setClientEditError:y,setClientPendingRemoval:b,setClientSearch:x,setDeletingClientKey:S,setEditClientEmail:C,setEditClientMusicTaste:w,setEditClientName:T,setEditClientPhone:E,setEditingClient:D,setExpandedClientCardKey:O,setIsCreatingClient:k,setIsLoadingClientAnamnesis:A,setIsSavingClient:j,setNewClientEmail:M,setNewClientError:N,setNewClientName:ee,setNewClientPhone:te,setNewClientSuccess:P,setPanelError:F,setSelectedClient:I,setShowClientCreateForm:R}=e;function ne(e){if(!e)return``;let t=e.match(/^(\d{4})-(\d{2})-(\d{2})$/);return t?`${t[3]}/${t[2]}/${t[1]}`:e}function z(e){let t=e.trim();if(!t)return null;let n=t.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);return n?`${n[3]}-${n[2]}-${n[1]}`:t}async function B(e){A(!0);let{data:t,error:n}=await L.from(`client_anamnesis`).select(`profession, work_schedule, birth_date, referral, diabetes, bariatric, chemotherapy, thyroid, nail_biting, allergies, continuous_medication, cleaning_products`).eq(`client_id`,e).maybeSingle();n?(console.error(`Erro ao carregar ficha de anamnese:`,n),_(ae),A(!1)):(_({profession:t?.profession??``,workSchedule:t?.work_schedule??``,birthDate:ne(t?.birth_date),referral:t?.referral??``,diabetes:t?.diabetes??``,bariatric:t?.bariatric??``,chemotherapy:t?.chemotherapy??``,thyroid:t?.thyroid??``,nailBiting:t?.nail_biting??``,allergies:t?.allergies??``,continuousMedication:t?.continuous_medication??``,cleaningProducts:t?.cleaning_products??``}),A(!1))}return{createAdminClient:async function(e){e.preventDefault();let n=f.trim(),r=u(p),i=m(r),a=d.trim().toLowerCase();if(!n||i.length<10)N(`Informe o nome completo e um telefone válido.`);else if(t.some(e=>m(e.phone??``)===i))N(`Já existe um cadastro com este telefone. Pesquise pelo nome ou telefone na lista.`);else{k(!0),N(``),P(``);try{let{data:e,error:t}=await L.from(`client_profiles`).insert({full_name:n,phone:r,email:a||null}).select(`id, full_name, phone, email, musical_taste, phone_digits, user_id, profile_photo_path, created_at, updated_at`).single();if(t)throw t;let i=e;h(e=>[...e,i]),v(`all`),x(i.full_name),O(`profile:${i.id}`),ee(``),te(``),M(``),R(!1),P(`Cadastro de ${i.full_name} criado. A cliente poderá vincular o acesso ao criar a conta com este telefone.`),window.setTimeout(()=>document.getElementById(`admin-client-card-${encodeURIComponent(`profile:${i.id}`)}`)?.scrollIntoView({behavior:`smooth`,block:`center`}),80)}catch(e){let t=e;N(t.code===`23505`?`Já existe um cadastro com estes dados.`:t.message||`Não foi possível cadastrar a cliente. Tente novamente.`)}finally{k(!1)}}},deleteClient:async function(e){let t=e.appointments.map(e=>e.id);if(!t.length)n(),I(null),b(null);else{S(e.key),F(``);try{let{error:e}=await L.from(`appointments`).update({client_hidden:!0}).in(`id`,t);if(e)throw e;g(e=>e.map(e=>t.includes(e.id)?{...e,client_hidden:!0}:e)),n(),I(null),b(null)}catch(e){console.error(`Erro ao remover cliente da lista:`,e),F(`Não foi possível remover a cliente da lista.`)}finally{S(``)}}},openClientEditor:async function(e){D(e),T(e.name),E(e.phone),C(e.email),_(ae);let n=m(e.phone),r=t.find(e=>m(e.phone??``)===n);w(r?.musical_taste??e.musicalTaste??``),y(``),r?.id&&await B(r.id)},saveClientChanges:async function(){if(!c)return;if(o.trim().length<3||s.replace(/\D/g,``).length<10){y(`Informe nome completo e telefone válido.`);return}j(!0),y(``);let e=c.appointments.map(e=>e.id),t=u(s),n=a.trim()||null;try{if(e.length){let{error:r}=await L.from(`appointments`).update({client_name:o.trim(),client_phone:t,client_email:i.trim()||null,musical_taste:n}).in(`id`,e);if(r)throw r}let a=await l(c);if(a){let{data:e,error:r}=await L.from(`client_profiles`).update({full_name:o.trim(),phone:t,email:i.trim()||null,musical_taste:n,updated_at:new Date().toISOString()}).eq(`id`,a.id).select(`id, full_name, phone, email, musical_taste, phone_digits, user_id, created_at, updated_at`).single();if(r)throw r;h(t=>t.map(t=>t.id===a.id?e:t))}if(a){let{error:e}=await L.from(`client_anamnesis`).upsert({client_id:a.id,profession:r.profession.trim()||null,work_schedule:r.workSchedule.trim()||null,birth_date:z(r.birthDate),referral:r.referral.trim()||null,diabetes:r.diabetes.trim()||null,bariatric:r.bariatric.trim()||null,chemotherapy:r.chemotherapy.trim()||null,thyroid:r.thyroid.trim()||null,nail_biting:r.nailBiting.trim()||null,allergies:r.allergies.trim()||null,continuous_medication:r.continuousMedication.trim()||null,cleaning_products:r.cleaningProducts.trim()||null,updated_at:new Date().toISOString()},{onConflict:`client_id`});if(e)throw e}g(r=>r.map(r=>e.includes(r.id)?{...r,client_name:o.trim(),client_phone:t,client_email:i.trim()||null,musical_taste:n}:r)),D(null)}catch(e){console.error(`Erro ao atualizar cadastro da cliente:`,e),y(`Não foi possível atualizar o cadastro.`)}finally{j(!1)}},updateClientAnamnesisField:function(e,t){_(n=>({...n,[e]:t}))}}}function ir(e){let{adminBlocks:t,adminClientProfiles:n,adminServices:r,adminTimeOverrides:a,agendaDate:o,appointments:s,clients:c,getManualWeekDates:u,isSavingManualAppointment:d,manualCalendarMonth:f,manualClientSearch:p,manualDate:m,manualServiceName:h,manualTime:g,manualWeekReferenceDate:v,normalizeClientPhone:y,selectedManualClient:b,setAdminClientProfiles:S,setAdminView:C,setAgendaDate:w,setAppointments:T,setIsSavingManualAppointment:E,setManualCalendarMonth:D,setManualClientSearch:O,setManualDate:k,setManualError:A,setManualSuccess:j,setManualTime:M,setManualWeekReferenceDate:N,setSelectedManualClient:ee,setShowManualForm:te,setShowManualMonthCalendar:P}=e;function F(e,n,r){if(re(t,e,n,r))return!0;let i=q(n),a=Math.max(1,Number(r)||1),o=i+a;return s.some(t=>{if(t.appointment_date!==e||t.status===`cancelled`||t.status===`no-show`)return!1;let n=q(t.start_time),r=n+Math.max(1,Number(t.duration_minutes)||a);return l(i,o,n,r)})}let I=R.useMemo(()=>{let e=new Map;return n.forEach(t=>{let n=y(t.phone??``)||`profile:${t.id}`;e.set(n,{key:n,profileId:t.id,name:t.full_name,phone:t.phone,email:t.email??``,userId:t.user_id??null})}),c.forEach(t=>{let n=y(t.phone)||`client:${t.key}`;e.has(n)||e.set(n,{key:n,profileId:null,name:t.name,phone:t.phone,email:t.email})}),Array.from(e.values()).sort((e,t)=>e.name.localeCompare(t.name,`pt-BR`))},[n,c]),ne=R.useMemo(()=>{let e=p.trim().toLocaleLowerCase(`pt-BR`),t=p.replace(/\D/g,``);return e?I.filter(n=>{let r=n.name.trim().toLocaleLowerCase(`pt-BR`),i=n.phone.replace(/\D/g,``),a=r.includes(e),o=!!t&&i.includes(t);return a||o}).slice(0,8):[]},[I,p]),z=R.useMemo(()=>u(v),[v]),B=r.find(e=>e.name===h),V=R.useMemo(()=>{if(!m||!B)return[];let e=Array.from(new Set([...i(m,a)])).sort((e,t)=>e-t),n=Math.max(1,Number(B.duration_minutes)||1),r=s.filter(e=>e.appointment_date===m&&e.status!==`cancelled`&&e.status!==`no-show`).map(e=>{let t=q(e.start_time);return{start:t,end:t+Math.max(1,Number(e.duration_minutes)||n)}}),o=new Date,c=_(o),u=o.getHours()*60+o.getMinutes();return e.filter(e=>{let i=e+n,a=m===c&&e<=u,o=r.some(t=>l(e,i,t.start,t.end)),s=re(t,m,x(e),n);return!a&&!o&&!s}).map(x)},[m,B,s,a,t]);return{createManualAppointment:async function(e){if(e.preventDefault(),d)return;if(A(``),j(``),!b){A(`Busque e selecione uma cliente cadastrada.`);return}if(!m||!g){A(`Escolha a data e o horário.`);return}let t=new Date,n=new Date(`${m}T${g}:00`);if(Number.isNaN(n.getTime())||n.getTime()<=t.getTime()){A(`Não é possível criar um agendamento em uma data ou horário que já passou.`);return}let i=r.find(e=>e.name===h);if(!i)A(`Escolha um serviço válido.`);else if(F(m,g,i.duration_minutes))A(`Este período entra em conflito com outro agendamento ou bloqueio de horário.`);else{E(!0);try{let{data:e,error:t}=await L.rpc(`admin_create_client_appointment`,{p_client_profile_id:b.profileId,p_client_name:b.name,p_client_phone:b.phone,p_client_email:b.email||null,p_service_name:i.name,p_appointment_date:m,p_start_time:g,p_duration_minutes:i.duration_minutes,p_price_cents:i.price_cents});if(t){console.error(`Erro detalhado ao criar agendamento administrativo:`,t);let e=[t.message,t.details,t.hint,t.code?`Código ${t.code}`:``].filter(Boolean).join(` • `);throw Error(e||`O Supabase recusou a criação do agendamento.`)}let n=Array.isArray(e)?e[0]:e;if(!n?.id)throw console.error(`Retorno inesperado da função administrativa:`,e),Error(`O agendamento não retornou os dados esperados.`);let r=n;T(e=>[...e.filter(e=>e.id!==r.id),r]),n.client_id&&S(e=>e.some(e=>e.id===n.client_id)?e:[...e,{id:n.client_id,full_name:n.client_name,phone:n.client_phone,email:n.client_email}].sort((e,t)=>e.full_name.localeCompare(t.full_name,`pt-BR`))),j(`Agendamento de ${n.client_name} criado com sucesso e vinculado ao perfil da cliente.`),w(m),M(``)}catch(e){console.error(`Erro ao criar agendamento:`,e);let t=e instanceof Error?e.message:`Erro desconhecido retornado pelo Supabase.`;A(`Não foi possível criar o agendamento: ${t}`)}finally{E(!1)}}},filteredManualBookingClients:ne,getManualMonthCalendarCells:function(){let e=f.getFullYear(),t=f.getMonth(),n=new Date(e,t,1),r=new Date(e,t+1,0).getDate(),i=n.getDay();return[...Array.from({length:i},()=>null),...Array.from({length:r},(n,r)=>_(new Date(e,t,r+1)))]},getWaitlistAvailableTimes:async function(e,t,n){let o=r.find(e=>e.name===t);return o?i(n,a).map(x).filter(e=>new Date(`${n}T${e}:00`)>new Date&&!F(n,e,o.duration_minutes)):[]},inviteWaitlistClient:async function(e,t,n,i){let a=r.find(e=>e.name===t);if(!a)return`O serviço desta solicitação não está mais disponível.`;if(F(n,i,a.duration_minutes))return`Esse horário acabou de ficar indisponível. Escolha outro horário.`;let{data:o,error:s}=await L.rpc(`admin_create_client_appointment`,{p_client_profile_id:e.id,p_client_name:e.full_name,p_client_phone:e.phone,p_client_email:e.email||null,p_service_name:a.name,p_appointment_date:n,p_start_time:i,p_duration_minutes:a.duration_minutes,p_price_cents:a.price_cents});if(s)return s.message||`Não foi possível criar o agendamento.`;let c=Array.isArray(o)?o[0]:o;if(!c?.id)return`O agendamento não retornou os dados esperados.`;T(e=>[...e.filter(e=>e.id!==c.id),c]),w(n)},manualAppointmentConflicts:F,manualBookingClients:I,manualDisplayedTimes:R.useMemo(()=>g&&B&&re(t,m,g,B.duration_minutes)||!g||V.includes(g)?V:[g,...V].sort((e,t)=>q(e)-q(t)),[V,g,t,m,B]),manualSelectedService:B,manualVisibleWeekDates:z,moveManualBookingWeek:function(e){let t=le(u(v)[0],e*7),n=u(t),r=_(new Date),i=n.find(e=>e>=r);N(t),M(``),A(``),i&&k(i)},openManualMonthCalendar:function(){let e=new Date(`${m||v}T12:00:00`);D(new Date(e.getFullYear(),e.getMonth(),1)),P(e=>!e)},openNewAppointmentFromAvailableTime:function(e,t=o){k(t),N(t),M(e);let n=new Date(`${t}T12:00:00`);D(new Date(n.getFullYear(),n.getMonth(),1)),ee(null),O(``),A(``),j(``),P(!0),te(!0),C(`new`),window.setTimeout(()=>{document.getElementById(`admin-active-content`)?.scrollIntoView({behavior:`smooth`,block:`start`})},40)},selectManualBookingDate:function(e){e<_(new Date)||(k(e),N(e),M(``),A(``),P(!0))}}}var ar=2e3,or=.85;async function sr(e){try{let t=await createImageBitmap(e,{imageOrientation:`from-image`}),n=Math.min(1,ar/Math.max(t.width,t.height)),r=document.createElement(`canvas`);r.width=Math.max(1,Math.round(t.width*n)),r.height=Math.max(1,Math.round(t.height*n));let i=r.getContext(`2d`);if(!i)return e;i.fillStyle=`#ffffff`,i.fillRect(0,0,r.width,r.height),i.drawImage(t,0,0,r.width,r.height),t.close();let a=await new Promise(e=>r.toBlob(e,`image/jpeg`,or));return!a||a.size>=e.size?e:new File([a],`${e.name.replace(/\.[^.]*$/,``)||`foto`}.jpg`,{type:`image/jpeg`})}catch{return e}}function cr(e){let{deletingNailRecordId:t,ensureClientProfile:n,findClientProfile:r,isAuthenticated:i,nailRecordFiles:a,nailRecordLoadVersionRef:o,nailRecordNotes:s,selectedClient:c,setDeletingNailRecordId:l,setIsLoadingNailRecords:u,setIsSavingNailRecord:d,setNailRecordError:f,setNailRecordFiles:p,setNailRecordNotes:m,setNailRecords:h,setNailRecordSuccess:g,setShowNailRecordForm:_}=e,v=R.useMemo(()=>a.map(e=>({file:e,url:URL.createObjectURL(e)})),[a]);R.useEffect(()=>()=>{v.forEach(e=>URL.revokeObjectURL(e.url))},[v]);async function y(e,t=++o.current){let n=()=>t===o.current;u(!0),f(``);try{let t=await r(e);if(!n())return;if(!t){h([]);return}let{data:i,error:a}=await L.from(`nail_records`).select(`id, client_id, notes, created_at`).eq(`client_id`,t.id).order(`created_at`,{ascending:!1});if(!n())return;if(a)throw a;let o=i??[];if(!o.length){h([]);return}let s=o.map(e=>e.id),{data:c,error:l}=await L.from(`nail_record_photos`).select(`id, nail_record_id, photo_path, created_at`).in(`nail_record_id`,s).order(`created_at`,{ascending:!0});if(!n())return;if(l)throw l;let u=await Promise.all((c??[]).map(async e=>{let{data:t,error:n}=await L.storage.from(`nail-records`).createSignedUrl(e.photo_path,3600);return n?(console.error(`Erro ao gerar URL temporária da foto:`,n),e):{...e,signedUrl:t.signedUrl}}));if(!n())return;h(o.map(e=>({...e,photos:u.filter(t=>t.nail_record_id===e.id)})))}catch(e){if(!n())return;console.error(`Erro ao carregar registros das unhas:`,e),f(`Não foi possível carregar os registros das unhas.`),h([])}finally{n()&&u(!1)}}let b=R.useRef(y);return R.useEffect(()=>{b.current=y}),R.useEffect(()=>{if(!i||!c)return;let e=++o.current;return b.current(c,e),()=>{o.current===e&&(o.current+=1)}},[i,c,o]),{deleteNailRecord:async function(e){if(c&&!t&&window.confirm(`Deseja realmente excluir este registro da unha? As fotos e observações deste registro serão apagadas permanentemente.`)){l(e.id),f(``),g(``);try{let t=e.photos.map(e=>e.photo_path).filter(Boolean);if(t.length){let{error:e}=await L.storage.from(`nail-records`).remove(t);if(e)throw e}let{error:n}=await L.from(`nail_record_photos`).delete().eq(`nail_record_id`,e.id);if(n)throw n;let{error:r}=await L.from(`nail_records`).delete().eq(`id`,e.id);if(r)throw r;h(t=>t.filter(t=>t.id!==e.id)),g(`Registro da unha excluído com sucesso.`)}catch(e){console.error(`Erro ao excluir registro da unha:`,e),f(`Não foi possível excluir o registro da unha. Tente novamente.`)}finally{l(null)}}},handleNailCameraSelection:function(e){let t=Array.from(e.target.files??[]).filter(e=>e.type.startsWith(`image/`));t.length?t.find(e=>e.size>0xc00000)?(f(`Cada foto pode ter no máximo 12 MB.`),e.currentTarget.value=``):(f(``),g(``),p(e=>[...e,...t].slice(0,6)),e.currentTarget.value=``):e.currentTarget.value=``},nailRecordFilePreviews:v,removeNailRecordFile:function(e){p(t=>t.filter((t,n)=>n!==e))},saveNailRecord:async function(){if(!c)return;if(f(``),g(``),!a.length){f(`Tire pelo menos uma foto da unha antes de salvar.`);return}d(!0);let e=null,t=[];try{let r=await n(c),{data:i,error:o}=await L.from(`nail_records`).insert({client_id:r.id,notes:s.trim()||null}).select(`id, client_id, notes, created_at`).single();if(o||!i)throw o??Error(`Não foi possível criar o registro.`);e=i.id;let l=[];for(let e=0;e<a.length;e+=1){let n=await sr(a[e]),o=(n.name.includes(`.`)?n.name.split(`.`).pop()?.toLowerCase():``)?.replace(/[^a-z0-9]/g,``)||`jpg`,s=typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`${Date.now()}-${e}-${Math.random().toString(16).slice(2)}`,c=`${r.id}/${i.id}/${s}.${o}`,{error:u}=await L.storage.from(`nail-records`).upload(c,n,{cacheControl:`3600`,upsert:!1,contentType:n.type||`image/jpeg`});if(u)throw u;t.push(c),l.push({nail_record_id:i.id,photo_path:c})}let{error:u}=await L.from(`nail_record_photos`).insert(l);if(u)throw u;m(``),p([]),_(!1),g(`Registro da unha salvo com sucesso.`),await y(c)}catch(n){console.error(`Erro ao salvar registro da unha:`,n),t.length&&await L.storage.from(`nail-records`).remove(t),e&&await L.from(`nail_records`).delete().eq(`id`,e),f(`Não foi possível salvar o registro. Confira a conexão e tente novamente.`)}finally{d(!1)}}}}function lr(e,t=[]){if(!e||T(e))return[];let n=b(e),r=t.filter(t=>t.override_date===e),i=new Set(r.filter(e=>!e.is_available).map(e=>d(String(e.start_time).slice(0,5)))),a=r.filter(e=>e.is_available).map(e=>d(String(e.start_time).slice(0,5)));return[...new Set([...n,...a])].filter(e=>e!==900&&!i.has(e)).sort((e,t)=>e-t)}function ur(e){let{adminServices:t,adminTimeOverrides:n,manualAppointmentConflicts:r,manualBookingClients:i,scheduleConfigDate:a,scheduleEntryClient:o,scheduleEntryClientSearch:s,scheduleEntryServiceId:c,scheduleEntryTime:l,setAdminTimeOverrides:u,setAppointments:d,setIsSavingScheduleConfig:f,setScheduleConfigCalendarMonth:p,setScheduleConfigDate:m,setScheduleConfigError:h,setScheduleConfigSuccess:g,setScheduleEntryClient:v,setScheduleEntryClientSearch:y,setScheduleEntryServiceId:b,setScheduleEntryTime:S}=e,C=R.useMemo(()=>lr(a,n).map(x),[a,n]);function w(e){let t=e.trim().match(/^(\d{1,2}):(\d{2})$/);if(!t)return null;let n=Number(t[1]),r=Number(t[2]);return!Number.isInteger(n)||!Number.isInteger(r)||n<0||n>23||r<0||r>59?null:`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function T(e){u(t=>{let n=new Set(e.map(e=>`${e.override_date}|${String(e.start_time).slice(0,5)}`));return[...t.filter(e=>!n.has(`${e.override_date}|${String(e.start_time).slice(0,5)}`)),...e.map(e=>({...e,start_time:String(e.start_time).slice(0,5)}))]})}async function E(e,t){let n=w(e);if(!n)throw Error(`Informe um horário válido.`);let{data:r,error:i}=await L.from(`schedule_time_overrides`).upsert({override_date:a,start_time:n,is_available:t,updated_at:new Date().toISOString()},{onConflict:`override_date,start_time`}).select(`id, override_date, start_time, is_available, created_at, updated_at`);if(i)throw i;T(r??[])}async function D(e){await E(e,!0)}async function O(e){await E(e,!1)}return{createScheduleEntry:async function(){h(``),g(``);let e=w(l),n=t.find(e=>String(e.id)===c);if(!a||a<_(new Date)){h(`Escolha uma data futura ou de hoje.`);return}if(!e){h(`Informe um horário válido.`);return}if(new Date(a+`T`+e+`:00`)<=new Date){h(`Não é possível criar um horário que já passou.`);return}let i=C.includes(e);if(i&&!o){h(`Esse horário já está disponível nessa data.`);return}if(o&&!n){h(`Selecione o serviço para vincular o agendamento.`);return}if(o&&!o.profileId){h(`Esta cliente ainda não tem um perfil vinculado para receber agendamento.`);return}if(r(a,e,o&&n?n.duration_minutes:30)){h(`Este horário entra em conflito com outro agendamento ou bloqueio.`);return}let s=!i;f(!0);try{if(s&&await D(e),o&&n){let{data:t,error:r}=await L.rpc(`admin_create_client_appointment`,{p_client_profile_id:o.profileId,p_client_name:o.name,p_client_phone:o.phone,p_client_email:o.email||null,p_service_name:n.name,p_appointment_date:a,p_start_time:e,p_duration_minutes:n.duration_minutes,p_price_cents:n.price_cents});if(r)throw s&&await O(e).catch(()=>void 0),r;let i=Array.isArray(t)?t[0]:t;if(!i?.id)throw s&&await O(e).catch(()=>void 0),Error(`O agendamento não retornou os dados esperados.`);d(e=>[...e.filter(e=>e.id!==i.id),i]),g(`Agendamento de ${o.name} criado para ${e}.`)}else g(`Horário aberto às ${e} criado para ${new Date(`${a}T12:00:00`).toLocaleDateString(`pt-BR`)}.`);S(``),y(``),v(null),b(``)}catch(e){console.error(`Erro ao criar horário:`,e),h(e instanceof Error?e.message:`Não foi possível criar o horário.`)}finally{f(!1)}},filteredScheduleEntryClients:R.useMemo(()=>{let e=s.trim().toLocaleLowerCase(`pt-BR`),t=s.replace(/\D/g,``);return e?i.filter(n=>n.name.toLocaleLowerCase(`pt-BR`).includes(e)||t.length>0&&n.phone.replace(/\D/g,``).includes(t)).slice(0,6):[]},[i,s]),selectScheduleConfigDate:function(e){if(e<_(new Date))return;let t=new Date(`${e}T12:00:00`);m(e),p(new Date(t.getFullYear(),t.getMonth(),1)),h(``),g(``)}}}function dr(e){let{editingServiceId:t,expandedServiceId:n,serviceAvailabilitySavingId:r,serviceFormDuration:i,serviceFormName:a,serviceFormPrice:o,setAdminServices:s,setDeletingServiceId:c,setEditingServiceId:l,setExpandedServiceId:u,setSavingServiceId:d,setServiceAvailabilitySavingId:f,setServiceFormDuration:p,setServiceFormName:m,setServiceFormPrice:h,setServicePendingDeleteId:g,setSettingsError:_,setSettingsSuccess:v,setShowServiceForm:y}=e;function b(){m(``),h(``),p(``),l(null),y(!1)}return{deleteAdminService:async function(e){_(``),v(``),c(e.id);let{error:r}=await L.from(`services`).delete().eq(`id`,e.id);r?(console.error(`Erro ao excluir serviço:`,r),_(`Não foi possível excluir o serviço.`),c(null)):(s(t=>t.filter(t=>t.id!==e.id)),t===e.id&&b(),n===e.id&&u(null),v(`Serviço “${e.name}” excluído.`),c(null),g(null))},openServiceEditor:function(e){m(e.name),h((e.price_cents/100).toFixed(2).replace(`.`,`,`)),p(String(e.duration_minutes)),l(e.id),y(!0),u(e.id),_(``),v(``),window.setTimeout(()=>{document.getElementById(`admin-service-form`)?.scrollIntoView({behavior:`smooth`,block:`start`})},50)},resetServiceForm:b,saveServiceFromForm:async function(){_(``),v(``);let e=a.trim(),n=o.replace(`,`,`.`).trim(),r=Number(n),c=Number(i);if(e.length<2||!Number.isFinite(r)||r<0||!Number.isFinite(c)||c<=0){_(`Confira o nome, o valor e a duração do serviço.`);return}let l=Math.round(r*100),u=Math.round(c);if(t!==null){d(t);let{data:n,error:r}=await L.from(`services`).update({name:e,price_cents:l,duration_minutes:u}).eq(`id`,t).select(`id, name, description, duration_minutes, price_cents, display_order, is_active`).single();if(r||!n){console.error(`Erro ao editar serviço:`,r),_(r?.message?.includes(`services_name_unique`)?`Já existe um serviço com esse nome.`:`Não foi possível atualizar o serviço.`),d(null);return}s(e=>e.map(e=>e.id===t?n:e).sort((e,t)=>t.price_cents-e.price_cents||e.name.localeCompare(t.name,`pt-BR`))),v(`Serviço “${e}” atualizado com sucesso.`),d(null),b();return}d(-1);let{data:f,error:p}=await L.from(`services`).insert({name:e,description:``,price_cents:l,duration_minutes:u,is_active:!0,display_order:0}).select(`id, name, description, duration_minutes, price_cents, display_order, is_active`).single();p||!f?(console.error(`Erro ao adicionar serviço:`,p),_(p?.message?.includes(`services_name_unique`)?`Já existe um serviço com esse nome.`:`Não foi possível adicionar o serviço.`),d(null)):(s(e=>[f,...e].sort((e,t)=>t.price_cents-e.price_cents||e.name.localeCompare(t.name,`pt-BR`))),v(`Serviço “${e}” adicionado com sucesso.`),d(null),b())},toggleServiceAvailability:async function(e){if(r!==null)return;_(``),v(``),f(e.id);let{data:t,error:n}=await L.from(`services`).update({is_active:!e.is_active}).eq(`id`,e.id).select(`id, is_active`).single();n||!t?(console.error(`Erro ao alterar disponibilidade do serviço:`,n),_(`Não foi possível alterar a disponibilidade do serviço.`),f(null)):(s(n=>n.map(n=>n.id===e.id?{...n,is_active:!!t.is_active}:n)),v(t.is_active?`Serviço “${e.name}” disponível para agendamento.`:`Serviço “${e.name}” indisponível para agendamento.`),f(null))}}}function ei(){let e=oe(),t=ne(),n=de(),r=se(),i=ue(),a=ut(),o=dt(),s=tt({...e,...n,...i}),c=lt(e),l=on(),u=Z({...e,...t,...r,...i}),d=nt({...e,...t,...r,...i,...s,...u}),f=cr({...e,...i,...l}),p=sn({...e,...r,...i,...s,...l}),m=nr({...e,...r,...l,...p}),h=rr({...e,...i,...s,...l}),g=ir({...e,...t,...n,...l,...u,...p}),_=Q({...e,...t,...r,...u}),v=ct({...e,...t,...r,...i}),y=ln(),b=ur({...e,...a,...g}),x=cn({...e,...a}),S=dr({...e,...o}),C=et({...e,...t,...n});{let{adminView:t,closeClientHistory:n,editingClient:a,isAuthenticated:o,isSavingPasswordReset:s,openAdminDashboardView:c,passwordResetClient:l,selectedAdminAppointment:u,selectedClient:f,setEditingClient:p,setPasswordResetClient:m,setSelectedAdminAppointment:h}={...e,...r,...i,...d,...C},g=o?Number(t!==`agenda`)+Number(!!(u||f||a||l)):0;P(g,()=>{l?s||m(null):a?p(null):f?n():u?h(null):t!==`agenda`&&c(`agenda`)})}let w=un({...r,...u}),T=tr({...e,...r,...a,...u,...p,...v,...y,...x,...w});return{...e,...t,...n,...r,...i,...a,...o,...s,...c,...l,...u,...d,...f,...p,...m,...h,...g,..._,...v,...y,...b,...x,...S,...C,...w,...T}}var ti=`
/* Apenas ADM > Agendamentos */
.admin-agenda-date-picker__week-days--seven {
    display: grid !important;
    grid-template-columns: repeat(7, minmax(0, 1fr)) !important;
    gap: 3px !important;
    width: 100% !important;
}

.admin-agenda-date-picker__week-days--seven .client-week-day {
    width: 100% !important;
    min-width: 0 !important;
    padding: 8px 2px !important;
    border-radius: 10px !important;
    box-sizing: border-box !important;
}

.admin-agenda-date-picker__week-days--seven .client-week-day span {
    font-size: .68rem !important;
    white-space: nowrap;
}

.admin-agenda-date-picker__week-days--seven .client-week-day strong {
    margin-top: 2px !important;
    font-size: .74rem !important;
    white-space: nowrap;
}

/* Mesmo destaque visual usado no painel da cliente. */
.admin-agenda-date-picker__week-days--seven .client-week-day.is-selected,
.admin-manual-week-days--seven .admin-manual-week-day.is-selected {
    border-color: #9a5368 !important;
    background: #f7e9ed !important;
    color: #6d3445 !important;
    box-shadow: 0 0 0 2px rgba(154, 83, 104, .12) !important;
}
.admin-manual-week-days--seven .admin-manual-week-day.is-selected {
    background: #efd5dc !important;
}

.admin-agenda-date-picker__week-days--seven .client-week-day.is-selected span,
.admin-manual-week-days--seven .admin-manual-week-day.is-selected span {
    color: #9a5368 !important;
}

/* Apenas ADM > Novo agendamento */
.admin-manual-week-days--seven {
    display: grid !important;
    grid-template-columns: repeat(7, minmax(0, 1fr)) !important;
    gap: 3px !important;
    width: 100% !important;
}

.admin-manual-week-days--seven .admin-manual-week-day {
    width: 100% !important;
    min-width: 0 !important;
    padding: 8px 2px !important;
    border-radius: 10px !important;
    box-sizing: border-box !important;
}

.admin-manual-week-days--seven .admin-manual-week-day span {
    font-size: .68rem !important;
    white-space: nowrap;
}

.admin-manual-week-days--seven .admin-manual-week-day strong {
    margin-top: 2px !important;
    font-size: .76rem !important;
    white-space: nowrap;
}

@media (max-width: 420px) {
    .admin-agenda-date-picker__week-days--seven,
    .admin-manual-week-days--seven {
        gap: 2px !important;
    }

    .admin-agenda-date-picker__week-days--seven .client-week-day,
    .admin-manual-week-days--seven .admin-manual-week-day {
        padding: 7px 1px !important;
    }

    .admin-agenda-date-picker__week-days--seven .client-week-day span,
    .admin-manual-week-days--seven .admin-manual-week-day span {
        font-size: .55rem !important;
    }

    .admin-agenda-date-picker__week-days--seven .client-week-day strong,
    .admin-manual-week-days--seven .admin-manual-week-day strong {
        font-size: .68rem !important;
    }
}
`,ni=`
/* Calendário mensal de Agendamentos com o mesmo envelope útil do Novo agendamento. */
.admin-agenda-month-calendar--same-as-manual {
    width: calc(100% - 36px) !important;
    max-width: calc(100% - 36px) !important;
    min-width: 0 !important;
    margin: 0 auto !important;
    box-sizing: border-box !important;
    overflow: hidden !important;
}

.admin-agenda-month-calendar--same-as-manual .admin-manual-month-calendar__header,
.admin-agenda-month-calendar--same-as-manual .admin-manual-month-calendar__weekdays,
.admin-agenda-month-calendar--same-as-manual .admin-manual-month-calendar__grid {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
}

.admin-agenda-month-calendar--same-as-manual .admin-manual-month-calendar__weekdays,
.admin-agenda-month-calendar--same-as-manual .admin-manual-month-calendar__grid {
    grid-template-columns: repeat(7, minmax(0, 1fr)) !important;
    gap: 5px !important;
}

.admin-agenda-month-calendar--same-as-manual .admin-manual-month-calendar__grid button {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    padding: 0 !important;
    box-sizing: border-box !important;
    aspect-ratio: 1 / 1 !important;
}

@media (max-width: 520px) {
    .admin-agenda-month-calendar--same-as-manual {
        width: calc(100% - 36px) !important;
        max-width: calc(100% - 36px) !important;
    }
}
`,ri=`
/* Agendamentos e Novo agendamento: calendário mensal exatamente do mesmo tamanho. */
.admin-month-calendar--same-size {
    width: min(320px, calc(100vw - 92px)) !important;
    max-width: 100% !important;
    min-width: 0 !important;
    margin: 12px auto 0 !important;
    box-sizing: border-box !important;
}

.admin-month-calendar--same-size .admin-manual-month-calendar__header,
.admin-month-calendar--same-size .admin-manual-month-calendar__weekdays,
.admin-month-calendar--same-size .admin-manual-month-calendar__grid {
    width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
}

.admin-month-calendar--same-size .admin-manual-month-calendar__weekdays,
.admin-month-calendar--same-size .admin-manual-month-calendar__grid {
    grid-template-columns: repeat(7, minmax(0, 1fr)) !important;
    gap: 5px !important;
}

.admin-month-calendar--same-size .admin-manual-month-calendar__grid button {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    padding: 0 !important;
    aspect-ratio: 1 / 1 !important;
    box-sizing: border-box !important;
}

/* Os 7 dias ficam abaixo do calendário e um pouco maiores, como no formato anterior. */
.admin-manual-week-days--seven {
    width: 100% !important;
    grid-template-columns: repeat(7, minmax(0, 1fr)) !important;
    gap: 4px !important;
    margin-top: 14px !important;
}

.admin-manual-week-days--seven .admin-manual-week-day {
    min-width: 0 !important;
    min-height: 76px !important;
    padding: 9px 2px !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 12px !important;
    box-sizing: border-box !important;
}

.admin-manual-week-days--seven .admin-manual-week-day span {
    font-size: .60rem !important;
    line-height: 1.1 !important;
    white-space: nowrap !important;
}

.admin-manual-week-days--seven .admin-manual-week-day strong {
    margin-top: 6px !important;
    font-size: .78rem !important;
    line-height: 1.1 !important;
    white-space: nowrap !important;
}

@media (max-width: 390px) {
    .admin-month-calendar--same-size {
        width: min(300px, calc(100vw - 84px)) !important;
    }

    .admin-manual-week-days--seven {
        gap: 3px !important;
    }

    .admin-manual-week-days--seven .admin-manual-week-day {
        min-height: 70px !important;
        padding: 8px 1px !important;
    }

    .admin-manual-week-days--seven .admin-manual-week-day span {
        font-size: .56rem !important;
    }

    .admin-manual-week-days--seven .admin-manual-week-day strong {
        font-size: .72rem !important;
    }
}
`,ii=`
@media (max-width: 620px) {
    .admin-client-card__metrics {
        gap: 7px;
    }

    .admin-client-card__metrics div {
        padding: 9px 8px;
    }

    .admin-client-card__metrics span {
        font-size: .61rem;
        line-height: 1.2;
    }

    .admin-client-card__metrics strong {
        font-size: .9rem;
    }
}

/* Cards compactos expansíveis — Agenda do dia/semana/mês e Clientes */
.admin-booking-card--collapsible,
.admin-client-card--collapsible {
    position: relative;
    cursor: pointer;
}

.admin-payment-control {
    position: absolute;
    top: 13px;
    right: 14px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 7px;
}

.admin-payment-control small {
    font-size: .68rem;
    font-weight: 900;
    line-height: 1;
    white-space: nowrap;
}

.admin-payment-control.is-unpaid small {
    color: #a43f4b;
}

.admin-payment-control.is-paid small {
    color: #24734a;
}

.admin-payment-control button {
    position: relative;
    width: 48px;
    height: 27px;
    flex: 0 0 48px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background: #c93442;
    box-shadow: inset 0 0 0 1px rgba(91, 24, 34, .12);
    cursor: pointer;
    transition: background .18s ease, opacity .18s ease;
}

.admin-payment-control.is-paid button {
    background: #2e9a61;
}

.admin-payment-control button span {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 21px;
    height: 21px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 2px 7px rgba(52, 28, 35, .25);
    transition: transform .18s ease;
}

.admin-payment-control.is-paid button span {
    transform: translateX(21px);
}

.admin-payment-control button:focus-visible {
    outline: 3px solid rgba(109, 52, 69, .2);
    outline-offset: 2px;
}

.admin-payment-control button:disabled {
    opacity: .55;
    cursor: wait;
}

.admin-booking-card__top {
    padding-top: 34px;
}

.admin-booking-card--collapsible:focus-visible,
.admin-client-card--collapsible:focus-visible {
    outline: 3px solid rgba(154, 83, 104, .18);
    outline-offset: 2px;
}

.admin-booking-card__compact-date,
.admin-client-card__compact-date {
    margin-top: 12px;
    padding: 11px 13px;
    border-radius: 12px;
    background: #faf5f7;
}

.admin-booking-card__compact-date span,
.admin-client-card__compact-date span {
    display: block;
    color: #8a7078;
    font-size: .7rem;
    font-weight: 800;
    text-transform: uppercase;
}

.admin-booking-card__compact-date strong,
.admin-client-card__compact-date strong {
    display: block;
    margin-top: 4px;
    color: #4d363e;
    font-size: .88rem;
}

.admin-booking-card__details--expanded {
    margin-top: 12px;
}

.admin-client-card__compact-summary {
    display: grid;
    gap: 12px;
}

.admin-client-card__compact-main {
    min-width: 0;
}

.admin-client-card__compact-main h3 {
    margin: 4px 0 0;
    color: #35272c;
    font-size: 1rem;
    overflow-wrap: anywhere;
}

.admin-client-card__compact-time {
    display: block;
    color: #8f3f58;
    font-size: 1.05rem;
    font-weight: 900;
}

.admin-client-card--collapsible:not(.is-expanded) {
    padding: 14px 16px;
}

.admin-client-card--collapsible.is-expanded {
    cursor: default;
}

@media (max-width: 620px) {
    .admin-booking-card--collapsible:not(.is-expanded),
    .admin-client-card--collapsible:not(.is-expanded) {
        padding: 14px;
    }

    .admin-booking-card__top {
        align-items: flex-start;
        gap: 10px;
    }

    .admin-booking-card__compact-date,
    .admin-client-card__compact-date {
        margin-top: 10px;
        padding: 10px 12px;
    }

    .admin-client-card__compact-summary {
        gap: 10px;
    }

    .admin-payment-control {
        top: 11px;
        right: 11px;
    }
}

`,ai=`
.admin-edit-date-time {
    display: grid;
    gap: 9px;
}
.admin-edit-date-time__label {
    color: #513a42;
    font-size: .9rem;
    font-weight: 850;
}
.admin-edit-date-time__toggle {
    width: 100%;
    display: grid;
    grid-template-columns: 46px minmax(0, 1fr) 38px;
    align-items: center;
    gap: 12px;
    border: 1px solid #d5bbc3;
    border-radius: 17px;
    padding: 13px 14px;
    background:
        linear-gradient(135deg, rgba(255,248,250,.98), rgba(250,238,242,.98));
    color: #513a42;
    text-align: left;
    font: inherit;
    cursor: pointer;
    box-shadow: 0 8px 22px rgba(112, 62, 79, .07);
    transition:
        border-color .18s ease,
        box-shadow .18s ease,
        transform .18s ease;
}
.admin-edit-date-time__toggle:hover,
.admin-edit-date-time__toggle.is-open {
    border-color: #bd8798;
    box-shadow: 0 10px 28px rgba(112, 62, 79, .11);
}
.admin-edit-date-time__toggle:active {
    transform: scale(.995);
}
.admin-edit-date-time__icon {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 14px;
    background: #f2dfe5;
    color: #874b5f;
    font-size: 1.25rem;
}
.admin-edit-date-time__selected {
    min-width: 0;
    display: grid;
    gap: 4px;
}
.admin-edit-date-time__selected small {
    color: #9b7f88;
    font-size: .66rem;
    font-weight: 850;
    text-transform: uppercase;
    letter-spacing: .075em;
}
.admin-edit-date-time__selected strong {
    color: #463138;
    font-size: .92rem;
    line-height: 1.25;
    overflow-wrap: anywhere;
}
.admin-edit-date-time__time {
    width: fit-content;
    margin-top: 2px;
    border-radius: 999px;
    padding: 5px 9px;
    background: #7d3f53;
    color: #fff;
    font-size: .78rem;
    font-weight: 900;
}
.admin-edit-date-time__chevron {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #fff;
    color: #824b5d;
    font-size: 1rem;
    font-weight: 900;
    box-shadow: 0 4px 12px rgba(83, 47, 59, .08);
}
.admin-edit-date-time__picker {
    display: grid;
    gap: 18px;
    border: 1px solid #eadde1;
    border-radius: 18px;
    padding: 14px;
    background: #fffafb;
    box-shadow: 0 12px 30px rgba(86, 49, 62, .06);
}
.admin-edit-date-time__times {
    display: grid;
    gap: 10px;
}
.admin-edit-date-time__times-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: #563e47;
}
.admin-edit-date-time__times-heading span {
    color: #9b7a85;
    font-size: .75rem;
}
.admin-booking-card__music {
    grid-column: 1 / -1;
}
.admin-booking-card__music strong {
    white-space: normal;
    overflow-wrap: anywhere;
}
.admin-booking-card__discount-note {
    display: block;
    margin-top: 4px;
    color: #287044;
    font-size: .68rem;
    font-weight: 850;
}
.admin-edit-form textarea,
.admin-client-editor textarea {
    width: 100%;
    box-sizing: border-box;
    min-height: 92px;
    resize: vertical;
    border: 1px solid #dbc5cc;
    border-radius: 12px;
    padding: 12px 13px;
    background: #fff;
    color: #35272c;
    font: inherit;
    line-height: 1.45;
}
.admin-edit-form textarea:focus,
.admin-client-editor textarea:focus {
    outline: none;
    border-color: #a86175;
    box-shadow: 0 0 0 3px rgba(168,97,117,.1);
}
.admin-anamnesis-card {
    display: grid;
    gap: 16px;
    margin-top: 8px;
    padding: 18px;
    border: 1px solid #e6d3d9;
    border-radius: 20px;
    background: linear-gradient(135deg, #fffafb, #f8eef1);
    box-shadow: 0 10px 26px rgba(93, 53, 66, .06);
}
.admin-anamnesis-card__header span {
    display: block;
    margin-bottom: 4px;
    color: #a26a7c;
    font-size: .68rem;
    font-weight: 900;
    letter-spacing: .1em;
    text-transform: uppercase;
}
.admin-anamnesis-card__header h3 {
    margin: 0;
    color: #4c333b;
    font-size: 1.12rem;
}
.admin-anamnesis-card__questions {
    display: grid;
    gap: 14px;
}
.admin-anamnesis-card__questions label {
    display: grid;
    gap: 7px;
    padding: 13px;
    border: 1px solid #eadde1;
    border-radius: 15px;
    background: rgba(255,255,255,.9);
}
.admin-anamnesis-card__questions label > span {
    color: #5e424b;
    font-size: .82rem;
    font-weight: 850;
    line-height: 1.35;
}
.admin-anamnesis-card__questions input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #dbc8ce;
    border-radius: 11px;
    padding: 11px 12px;
    background: #fff;
    color: #35272c;
    font: inherit;
}
.admin-anamnesis-card__questions input:focus {
    outline: none;
    border-color: #a86175;
    box-shadow: 0 0 0 3px rgba(168,97,117,.1);
}
.admin-anamnesis-card__loading {
    margin: 0;
    color: #80666e;
    font-size: .85rem;
}
@media (max-width: 620px) {
    .admin-edit-date-time__toggle {
        grid-template-columns: 42px minmax(0, 1fr) 34px;
        gap: 10px;
        padding: 12px;
        border-radius: 15px;
    }
    .admin-edit-date-time__icon {
        width: 42px;
        height: 42px;
        border-radius: 12px;
        font-size: 1.1rem;
    }
    .admin-edit-date-time__selected strong {
        font-size: .88rem;
    }
    .admin-edit-date-time__picker {
        padding: 11px;
    }
}
`,oi=`
.admin-dashboard-cards {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 18px;
}
.admin-dashboard-card {
    border: 1px solid #eacdd6;
    border-radius: 17px;
    padding: 18px;
    background: #fff;
    color: #6d3445;
    text-align: left;
    cursor: pointer;
    box-shadow: 0 9px 26px rgba(83, 48, 58, 0.06);
}
.admin-dashboard-card strong,
.admin-dashboard-card span {
    display: block;
}
.admin-dashboard-card strong {
    font-size: 1rem;
    margin-bottom: 5px;
}
.admin-dashboard-card span {
    color: #80666e;
    font-size: .82rem;
}
.admin-dashboard-card.is-active {
    color: #fff;
    border-color: transparent;
    background: linear-gradient(135deg, #6d3445, #9f5167);
}
.admin-dashboard-card.is-active span { color: rgba(255,255,255,.82); }

.admin-content-section {
    display: grid;
    gap: 16px;
}

.admin-active-content-anchor {
    height: 1px;
    scroll-margin-top: 16px;
}

.admin-back-to-top {
    position: fixed;
    right: 14px;
    bottom: 18px;
    z-index: 120;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: 1px solid rgba(109, 52, 69, .20);
    border-radius: 50%;
    background: linear-gradient(135deg, #7c4356, #9d4763);
    color: #fff;
    box-shadow: 0 8px 22px rgba(83, 48, 58, .22);
    font: inherit;
    font-size: 1.35rem;
    font-weight: 900;
    line-height: 1;
    cursor: pointer;
    transition:
        transform .16s ease,
        opacity .16s ease,
        box-shadow .16s ease;
}

.admin-back-to-top:hover {
    transform: translateY(-2px);
    box-shadow: 0 11px 26px rgba(83, 48, 58, .28);
}

.admin-back-to-top:focus-visible {
    outline: 3px solid rgba(154, 83, 104, .24);
    outline-offset: 3px;
}

@media (max-width: 560px) {
    .admin-back-to-top {
        right: 12px;
        bottom: 14px;
        width: 42px;
        height: 42px;
        font-size: 1.25rem;
    }
}

.admin-section-heading {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    align-items: flex-end;
    padding: 18px 20px;
    border: 1px solid #eadde1;
    border-radius: 18px;
    background: #fff;
}
.admin-section-heading h2 { margin: 0 0 5px; }
.admin-section-heading p { margin: 0; color: #80666e; }
.admin-section-date-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
}
.admin-section-date-controls button {
    border: 1px solid #cdb0b9;
    border-radius: 10px;
    padding: 10px 13px;
    background: #fcf0f2;
    color: #6d3445;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}
.admin-section-date-controls input {
    border: 1px solid #d7c0c7;
    border-radius: 10px;
    padding: 10px 12px;
    font: inherit;
}
.admin-section-date-controls--agenda {
    align-items: stretch;
}
.admin-agenda-date-picker {
    position: relative;
    flex: 1 1 260px;
    min-width: 220px;
}
.admin-agenda-date-picker__trigger {
    width: 100%;
    min-height: 58px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 12px 16px !important;
    text-align: left;
    border-radius: 16px !important;
}
.admin-agenda-date-picker__trigger.is-open {
    border-color: #b76f86;
    background: #f8e3e9;
}
.admin-agenda-date-picker__trigger-text {
    display: grid;
    gap: 4px;
    min-width: 0;
}
.admin-agenda-date-picker__trigger-text small {
    color: #8e6b76;
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}
.admin-agenda-date-picker__trigger-text strong {
    color: #5b3744;
    font-size: 0.98rem;
    line-height: 1.25;
    overflow-wrap: anywhere;
}
.admin-agenda-date-picker__chevron {
    color: #8b5366;
    font-size: 1rem;
    line-height: 1;
}
.admin-agenda-date-picker__panel {
    position: absolute;
    top: calc(100% + 10px);
    left: 0;
    z-index: 40;
    width: min(620px, calc(100vw - 48px));
    max-width: 100%;
    display: grid;
    gap: 16px;
    padding: 18px;
    border: 1px solid #ead9de;
    border-radius: 24px;
    background: #fff;
    box-shadow: 0 18px 40px rgba(83, 48, 58, 0.14);
}
.admin-agenda-date-picker__panel-header {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: flex-start;
}
.admin-agenda-date-picker__month {
    display: flex;
    align-items: center;
    gap: 10px;
}
.admin-agenda-date-picker__month strong {
    color: #5b3944;
    font-size: 1rem;
    text-transform: capitalize;
}
.admin-agenda-date-picker__month button,
.admin-agenda-date-picker__panel-navs button {
    width: 44px;
    height: 44px;
    padding: 0 !important;
    border-radius: 14px !important;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}
.admin-agenda-date-picker__panel-navs {
    display: flex;
    gap: 8px;
}
.admin-agenda-date-picker__week-days {
    display: grid;
    gap: 10px;
}
.admin-agenda-date-picker__week-days .client-week-day {
    min-height: 78px;
}
@media (max-width: 640px) {
    .admin-agenda-date-picker {
        flex-basis: 100%;
        min-width: 0;
    }

    .admin-agenda-date-picker__panel {
        width: min(calc(100vw - 36px), 100%);
        padding: 16px;
    }

    .admin-agenda-date-picker__panel-header {
        flex-direction: column;
        align-items: stretch;
    }

    .admin-agenda-date-picker__month,
    .admin-agenda-date-picker__panel-navs {
        justify-content: space-between;
    }
}

/* Na tela Agendamentos o calendário faz parte do fluxo da página.
   Isso evita que ele fique por cima dos horários disponíveis. */
.admin-agenda-date-picker.is-inline {
    position: static;
    width: 100%;
    min-width: 0;
    max-width: 100%;
    flex: 1 1 100%;
    box-sizing: border-box;
}

.admin-agenda-date-picker.is-inline .admin-agenda-date-picker__panel {
    position: static;
    top: auto;
    left: auto;
    z-index: auto;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
}

.admin-card-list {
    display: grid;
    gap: 13px;
}
.admin-day-group {
    display: grid;
    gap: 11px;
}
.admin-day-group__title {
    margin: 8px 0 0;
    padding: 11px 14px;
    border-radius: 12px;
    background: #efe3e7;
    color: #5e3542;
    text-transform: capitalize;
}

.admin-booking-card {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #e0c7cf;
    border-left: 6px solid #8b485d;
    border-radius: 17px;
    padding: 17px 18px;
    background: linear-gradient(135deg, #fff, #fbf4f6);
    box-shadow: 0 9px 26px rgba(83, 48, 58, 0.07);
    text-align: left;
    cursor: pointer;
}
.admin-booking-card:hover {
    transform: translateY(-1px);
    box-shadow: 0 13px 32px rgba(83, 48, 58, 0.1);
}
.admin-booking-card.is-cancelled {
    opacity: .68;
    border-left-color: #aaa0a4;
}
.admin-booking-card__top {
    display: grid;
    gap: 14px;
}
.admin-booking-card__top .admin-status {
    width: 100%;
}
.admin-booking-card__time {
    color: #8b485d;
    font-size: 1.08rem;
    font-weight: 900;
}
.admin-booking-card h3 {
    margin: 5px 0 0;
    color: #302126;
}
.admin-booking-card__details {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
    margin-top: 14px;
}
.admin-booking-card__details div {
    padding: 10px 11px;
    border-radius: 11px;
    background: #f7ecef;
}
.admin-booking-card__details span,
.admin-booking-card__details strong {
    display: block;
}
.admin-booking-card__details span {
    color: #80666e;
    font-size: .7rem;
    font-weight: 800;
    text-transform: uppercase;
}
.admin-booking-card__details strong {
    margin-top: 4px;
    color: #4d363e;
    font-size: .84rem;
    overflow-wrap: anywhere;
}
.admin-booking-card__footer {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 13px;
}
.admin-booking-card__footer a,
.admin-booking-card__footer button {
    border: 0;
    border-radius: 9px;
    padding: 9px 11px;
    color: #fff;
    font: inherit;
    font-size: .78rem;
    font-weight: 800;
    text-decoration: none;
    cursor: pointer;
}
.admin-booking-card__footer button { background: #6d3445; }
.admin-booking-card__footer a { background: #1f9d59; }

.admin-booking-card__footer a.is-due {
    background: #c56b2f;
}
.admin-booking-card__footer a.is-opened {
    background: #7f777a;
}

.admin-month-agenda {
    display: grid;
    gap: 18px;
    margin-top: 18px;
    padding: 22px;
    border: 1px solid rgba(154, 97, 115, .16);
    border-radius: 24px;
    background: rgba(255,255,255,.96);
    box-shadow: 0 16px 40px rgba(92,56,67,.07);
}
.admin-month-agenda__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
}
.admin-month-agenda__header > div:first-child {
    display: grid;
    gap: 4px;
}
.admin-month-agenda__header span {
    color: #9a5d70;
    font-size: .74rem;
    font-weight: 900;
    letter-spacing: .08em;
    text-transform: uppercase;
}
.admin-month-agenda__header strong {
    color: #402f35;
    font-size: 1.22rem;
    text-transform: capitalize;
}
.admin-month-agenda__nav {
    display: flex;
    align-items: center;
    gap: 8px;
}
.admin-month-agenda__nav button {
    min-width: 42px;
    height: 42px;
    border: 1px solid #d1b5be;
    border-radius: 12px;
    background: #fcf0f2;
    color: #6d3445;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.admin-month-agenda__today {
    padding: 0 13px;
    width: auto !important;
}
.admin-month-agenda__days {
    display: grid;
    gap: 16px;
}
.admin-month-agenda__day {
    display: grid;
    gap: 9px;
}
.admin-month-agenda__day-header {
    display: flex;
    align-items: center;
    gap: 10px;
}
.admin-month-agenda__day-header strong {
    color: #5b3c47;
    font-size: .95rem;
}
.admin-month-agenda__day-header::after {
    content: "";
    flex: 1;
    height: 1px;
    background: #eadde1;
}
@media (max-width: 650px) {
    .admin-month-agenda {
        padding: 16px;
    }
    .admin-month-agenda__header {
        align-items: flex-start;
        flex-direction: column;
    }
    .admin-month-agenda__nav {
        width: 100%;
        justify-content: flex-end;
    }
}


.admin-message-center {
    display: grid;
    gap: 12px;
    margin-bottom: 18px;
    padding: 18px;
    border: 1px solid #e4cfd6;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.96);
    box-shadow: 0 10px 28px rgba(83, 48, 58, 0.06);
}
.admin-message-center__header {
    display: flex;
    justify-content: space-between;
    gap: 14px;
    align-items: center;
}
.admin-message-center__header h2 {
    margin: 0 0 5px;
    font-size: 1.05rem;
}
.admin-message-center__header p {
    margin: 0;
    color: #80666e;
    font-size: .86rem;
}
.admin-message-center__count {
    min-width: 64px;
    height: 46px;
    display: grid;
    place-items: center;
    border: 1px solid #d8bfc7;
    border-radius: 14px;
    padding: 0 14px;
    box-sizing: border-box;
    background: #fff7f9;
    color: #7a3f52;
    font-weight: 900;
    box-shadow: 0 6px 16px rgba(83, 48, 58, 0.06);
}
.admin-message-center__list {
    display: grid;
    gap: 9px;
}
.admin-message-item {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
    padding: 12px 13px;
    border-radius: 13px;
    background: #f8f1f3;
}
.admin-message-item strong,
.admin-message-item span {
    display: block;
}
.admin-message-item span {
    margin-top: 4px;
    color: #80666e;
    font-size: .8rem;
}
.admin-message-item a {
    border-radius: 10px;
    padding: 10px 12px;
    background: #1f9d59;
    color: #fff;
    font-size: .78rem;
    font-weight: 850;
    text-decoration: none;
    white-space: nowrap;
}
.admin-message-center__empty {
    margin: 0;
    color: #80666e;
    font-size: .88rem;
}

.admin-edit-form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 13px;
}
.admin-edit-form label {
    display: grid;
    gap: 7px;
    font-size: .84rem;
    font-weight: 800;
}
.admin-edit-form input,
.admin-edit-form select {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #d8c7cc;
    border-radius: 11px;
    padding: 11px 12px;
    font: inherit;
}
.admin-edit-form__full { grid-column: 1 / -1; }
.admin-edit-actions {
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin-top: 5px;
}
.admin-edit-actions button {
    border: 0;
    border-radius: 10px;
    padding: 11px 14px;
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}
.admin-edit-actions .save { background: #6d3445; }
.admin-edit-actions .cancel { background: #a23f4d; }
.admin-edit-actions .delete { background: #3e272d; }
.admin-edit-actions .close { background: #7d636b; }


.admin-client-card__actions .is-danger {
    background: #a23f4d;
    color: #fff;
}
.admin-client-card__metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.admin-block-manager--bottom {
    margin-top: 22px;
    margin-bottom: 0;
}
.admin-block-date-row {
    display: grid;
    grid-template-columns: minmax(180px, 260px) minmax(220px, 1fr);
    gap: 13px;
    align-items: end;
}
.admin-block-date-row label {
    display: grid;
    gap: 7px;
    font-weight: 800;
    font-size: .84rem;
}
.admin-block-date-row input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #d8c7cc;
    border-radius: 11px;
    padding: 11px 12px;
    font: inherit;
}
.admin-block-times {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(86px, 1fr));
    gap: 9px;
    margin-top: 15px;
}
.admin-block-time {
    border: 1px solid #cfb1ba;
    border-radius: 11px;
    padding: 11px 8px;
    background: #fcf0f2;
    color: #6d3445;
    font: inherit;
    font-weight: 850;
    cursor: pointer;
}
.admin-block-time.is-selected {
    background: #6d3445;
    color: #fff;
    border-color: #6d3445;
}
.admin-block-submit-row {
    display: grid;
    grid-template-columns: minmax(220px, 1fr) auto;
    gap: 10px;
    margin-top: 14px;
}
.admin-block-submit-row input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #d8c7cc;
    border-radius: 11px;
    padding: 11px 12px;
    font: inherit;
}
.admin-block-submit-row button {
    border: 0;
    border-radius: 11px;
    padding: 11px 16px;
    background: #6d3445;
    color: #fff;
    font: inherit;
    font-weight: 850;
    cursor: pointer;
}
.admin-block-submit-row button:disabled { opacity: .55; cursor: wait; }

.admin-top-agenda {
    display: grid;
    gap: 13px;
    margin-bottom: 18px;
}
.admin-top-agenda__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 16px 18px;
    border: 1px solid rgba(154, 83, 104, 0.2);
    border-radius: 18px;
    background: #fff;
}
.admin-top-agenda__header span,
.admin-top-agenda__header strong { display: block; }
.admin-top-agenda__header span {
    margin-bottom: 5px;
    color: #8a7078;
    font-size: .78rem;
    font-weight: 800;
    text-transform: uppercase;
}
.admin-top-agenda__header strong {
    color: #4d3039;
    text-transform: capitalize;
}
.admin-top-agenda .admin-booking-card {
    border: 1px solid #e0c7cf;
    border-left: 6px solid #8b485d;
    background: #fffafb;
    color: #35272c;
    box-shadow: 0 9px 26px rgba(83, 48, 58, 0.07);
}
.admin-top-agenda .admin-booking-card:hover {
    box-shadow: 0 13px 32px rgba(83, 48, 58, 0.10);
}
.admin-top-agenda .admin-booking-card h3 {
    color: #302126;
}
.admin-top-agenda .admin-booking-card__time {
    color: #8b485d;
}
.admin-top-agenda .admin-booking-card__details strong {
    color: #50373f;
}
.admin-top-agenda .admin-booking-card__details div {
    background: #f8eef1;
}
.admin-top-agenda .admin-booking-card__details span {
    color: #80666e;
}
.admin-top-agenda .admin-booking-card.is-cancelled {
    border-left-color: #aaa0a4;
    background: #f7f4f5;
}
.admin-empty--top {
    border: 1px dashed #d9bec7;
    background: rgba(255,255,255,.9);
}

@media (max-width: 850px) {
    .admin-dashboard-cards { grid-template-columns: 1fr 1fr; }
    .admin-booking-card__details { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 620px) {
    .admin-dashboard-cards,
    .admin-booking-card__details,
    .admin-edit-form,
    .admin-block-date-row,
    .admin-block-submit-row {
        grid-template-columns: 1fr;
    }
    .admin-edit-form__full,
    .admin-edit-actions { grid-column: auto; }
    .admin-section-heading,
    .admin-top-agenda__header,
    .admin-booking-card__top { flex-direction: column; align-items: stretch; }

    .admin-message-center__header {
        align-items: stretch;
        flex-direction: column;
    }

    .admin-message-item {
        grid-template-columns: 1fr;
        align-items: stretch;
    }
}


/* Financeiro */
.admin-finance {
    display: grid;
    gap: 20px;
}

.admin-finance__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
    padding: 22px;
    border: 1px solid rgba(125, 78, 91, 0.12);
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.95);
    box-shadow: 0 14px 38px rgba(83, 48, 58, 0.07);
}

.admin-finance__eyebrow {
    display: block;
    margin-bottom: 6px;
    color: #9a5368;
    font-size: 0.72rem;
    font-weight: 900;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.admin-finance__header h2,
.admin-finance__services h3 {
    margin: 0;
    color: #35272c;
}

.admin-finance__header p,
.admin-finance__services p {
    margin: 7px 0 0;
    color: #755961;
}

.admin-finance-month-picker {
    position: relative;
    width: min(100%, 430px);
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    overflow: visible;
}

.admin-finance-month-picker__quick {
    display: grid;
    grid-template-columns: 52px minmax(0, 1fr) 52px;
    align-items: stretch;
    gap: 10px;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
}

.admin-finance-month-picker__quick > button {
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
    border: 1px solid #ceb0ba;
    border-radius: 14px;
    background: #fcf0f2;
    color: #7b4053;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}

.admin-finance-month-picker__selected {
    display: grid !important;
    grid-template-columns: 42px minmax(0, 1fr) 30px !important;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-width: 0;
    max-width: 100%;
    min-height: 58px;
    padding: 9px 12px !important;
    box-sizing: border-box;
    overflow: hidden;
    text-align: left;
    background:
        linear-gradient(135deg, #f9e4e8, #efd5de) !important;
    box-shadow: 0 8px 22px rgba(103, 57, 72, .07);
    transition: border-color .18s ease, box-shadow .18s ease;
}

.admin-finance-month-picker__selected.is-open {
    border-color: #b8798d !important;
    box-shadow: 0 10px 28px rgba(103, 57, 72, .12);
}

.admin-finance-month-picker__icon {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: #efdce2;
    font-size: 1.05rem;
}

.admin-finance-month-picker__selected-text {
    min-width: 0;
    display: grid;
    gap: 2px;
    text-transform: capitalize;
}

.admin-finance-month-picker__selected-text small {
    color: #9b7d87;
    font-size: .62rem;
    font-weight: 850;
    text-transform: uppercase;
    letter-spacing: .07em;
}

.admin-finance-month-picker__selected-text strong {
    display: block;
    max-width: 100%;
    color: #623a48;
    font-size: .9rem;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.admin-finance-month-picker__chevron {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #fff;
    color: #854d5f;
}

.admin-finance-month-panel {
    position: absolute;
    z-index: 30;
    top: calc(100% + 10px);
    left: 0;
    right: 0;
    display: grid;
    gap: 14px;
    padding: 16px;
    border: 1px solid #dfcbd1;
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 20px 50px rgba(72, 39, 51, .16);
}

.admin-finance-month-panel__header {
    display: grid;
    grid-template-columns: 42px 1fr 42px;
    align-items: center;
    gap: 10px;
}

.admin-finance-month-panel__header strong {
    text-align: center;
    color: #543740;
    font-size: 1rem;
}

.admin-finance-month-panel__header button,
.admin-finance-month-panel__current {
    border: 1px solid #d5bbc3;
    border-radius: 11px;
    background: #f8e3e9;
    color: #814b5d;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}

.admin-finance-month-panel__header button {
    height: 40px;
}

.admin-finance-month-panel__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 9px;
}

.admin-finance-month-panel__grid button {
    min-height: 64px;
    display: grid;
    place-items: center;
    gap: 3px;
    border: 1px solid #eacdd5;
    border-radius: 14px;
    padding: 8px;
    background: #f9e4e8;
    color: #70505a;
    font: inherit;
    cursor: pointer;
}

.admin-finance-month-panel__grid button span {
    color: #a4828c;
    font-size: .63rem;
    font-weight: 850;
    text-transform: uppercase;
}

.admin-finance-month-panel__grid button strong {
    font-size: .76rem;
}

.admin-finance-month-panel__grid button.is-selected {
    border-color: #9a5368;
    background: linear-gradient(135deg, #89445b, #74384b);
    color: #fff;
    box-shadow: 0 7px 18px rgba(116, 56, 75, .18);
}

.admin-finance-month-panel__grid button.is-selected span {
    color: rgba(255,255,255,.78);
}

.admin-finance-month-panel__current {
    width: 100%;
    min-height: 42px;
}


/* Identidade única para controles acionáveis do Admin. Estados semânticos
   (status, indisponível, bloqueado, passado e pagamento) permanecem intactos. */
.admin-page .admin-primary-button,
.admin-page .admin-secondary-button,
.admin-page .admin-action,
.admin-page .admin-dashboard-card,
.admin-page .admin-section-date-controls button,
.admin-page .admin-agenda-date-picker__month button,
.admin-page .admin-agenda-date-picker__panel-navs button,
.admin-page .admin-manual-month-calendar__header button,
.admin-page .admin-manual-month-calendar__grid button:not(.is-past):not(.is-blocked),
.admin-page .admin-manual-week-day:not(.is-past):not(.is-blocked),
.admin-page .admin-manual-times-grid button:not(.is-past):not(.is-blocked),
.admin-page .admin-block-time,
.admin-page .admin-block-submit-row button,
.admin-page .admin-schedule-config-add-inline button,
.admin-page .admin-schedule-config-editor__actions button,
.admin-page .admin-edit-actions button,
.admin-page .admin-nail-form__actions .save,
.admin-page .admin-nail-record__new-button,
.admin-page .admin-nail-form__file-button,
.admin-page .admin-service-summary-card__actions button,
.admin-page .admin-finance-month-panel__grid button,
.admin-page .admin-booking-card__footer button,
.admin-page .admin-booking-card__footer a:not(.is-due):not(.is-opened),
.admin-page .admin-modal__actions button {
    background: var(--color-primary-action);
    background-image: none;
    border-color: var(--color-primary-action);
    color: #fff;
}

.admin-page .admin-dashboard-card.is-active,
.admin-page .admin-finance-month-panel__grid button.is-selected,
.admin-page .admin-block-time.is-selected {
    background: var(--color-primary-action);
    border-color: var(--color-primary-action);
    color: #fff;
}

.admin-page .admin-primary-button:hover,
.admin-page .admin-secondary-button:hover,
.admin-page .admin-action:hover,
.admin-page .admin-dashboard-card:hover,
.admin-page .admin-section-date-controls button:hover,
.admin-page .admin-agenda-date-picker__month button:hover,
.admin-page .admin-agenda-date-picker__panel-navs button:hover,
.admin-page .admin-manual-month-calendar__header button:hover,
.admin-page .admin-manual-month-calendar__grid button:not(:disabled):hover,
.admin-page .admin-manual-week-day:not(:disabled):hover,
.admin-page .admin-manual-times-grid button:not(:disabled):hover,
.admin-page .admin-block-time:hover,
.admin-page .admin-block-submit-row button:hover,
.admin-page .admin-schedule-config-add-inline button:hover,
.admin-page .admin-schedule-config-editor__actions button:hover,
.admin-page .admin-edit-actions button:hover,
.admin-page .admin-nail-form__actions button:hover,
.admin-page .admin-nail-record__new-button:hover,
.admin-page .admin-nail-form__file-button:hover,
.admin-page .admin-service-summary-card__actions button:hover,
.admin-page .admin-finance-month-panel__grid button:not(:disabled):hover,
.admin-page .admin-booking-card__footer button:hover,
.admin-page .admin-booking-card__footer a:not(.is-due):not(.is-opened):hover,
.admin-page .admin-modal__actions button:hover {
    background: var(--color-primary-action-hover);
    background-image: none;
    border-color: var(--color-primary-action-hover);
    color: #fff;
}

.admin-page .admin-primary-button:disabled,
.admin-page .admin-secondary-button:disabled,
.admin-page .admin-action:disabled,
.admin-page .admin-block-submit-row button:disabled,
.admin-page .admin-schedule-config-add-inline button:disabled,
.admin-page .admin-schedule-config-editor__actions button:disabled,
.admin-page .admin-edit-actions button:disabled,
.admin-page .admin-nail-form__actions button:disabled,
.admin-page .admin-service-summary-card__actions button:disabled {
    background: var(--color-primary-action);
    background-image: none;
    border-color: var(--color-primary-action);
    color: #fff;
    opacity: .72;
    cursor: not-allowed;
}

.admin-page .admin-nail-form__file-button input,
.admin-page .admin-nail-form__preview button {
    background: var(--color-primary-action);
    border-color: var(--color-primary-action);
}

.admin-page .admin-month-agenda__nav button,
.admin-page .admin-agenda-view-switcher button,
.admin-page .admin-message-item a,
.admin-page .admin-view-switch button,
.admin-page .admin-date-navigation button,
.admin-page .admin-agenda__appointment-actions button,
.admin-page .admin-details-button,
.admin-page .admin-block-form button,
.admin-page .admin-block-item button,
.admin-page .admin-week__actions button,
.admin-page .admin-finance-month-picker__quick > button,
.admin-page .admin-finance-month-panel__header button,
.admin-page .admin-schedule-config-add button,
.admin-page .admin-schedule-config-time button,
.admin-page .admin-client-picker__results button,
.admin-page .admin-selected-client button {
    background: var(--color-primary-action);
    background-image: none;
    border-color: var(--color-primary-action);
    color: #fff;
}

.admin-page .admin-agenda-view-switcher {
    display: flex;
    gap: 8px;
    margin: 16px 0;
    flex-wrap: wrap;
}

.admin-page .admin-agenda-view-switcher button[aria-pressed="false"] {
    background: #fcf0f2;
    background-image: none;
    border: 1px solid var(--color-primary-action);
    color: var(--color-primary-action);
}

.admin-page .admin-message-item a:hover,
.admin-page .admin-view-switch button:hover,
.admin-page .admin-date-navigation button:hover,
.admin-page .admin-agenda__appointment-actions button:hover,
.admin-page .admin-details-button:hover,
.admin-page .admin-block-form button:hover,
.admin-page .admin-block-item button:hover,
.admin-page .admin-week__actions button:hover,
.admin-page .admin-finance-month-picker__quick > button:hover,
.admin-page .admin-finance-month-panel__header button:hover,
.admin-page .admin-schedule-config-add button:hover,
.admin-page .admin-schedule-config-time button:hover,
.admin-page .admin-client-picker__results button:hover,
.admin-page .admin-selected-client button:hover {
    background: var(--color-primary-action-hover);
    background-image: none;
    border-color: var(--color-primary-action-hover);
    color: #fff;
}

.admin-page .admin-schedule-config-time button.is-secondary,
.admin-page .admin-schedule-config-time button.is-danger,
.admin-page .admin-client-card__actions button.is-secondary,
.admin-page .admin-client-card__actions button.is-nail-record,
.admin-page .admin-client-card__actions button.is-danger,
.admin-page .admin-edit-actions .cancel,
.admin-page .admin-edit-actions .delete,
.admin-page .admin-edit-actions .close {
    background: var(--color-primary-action);
    background-image: none;
    border-color: var(--color-primary-action);
    color: #fff;
}

.admin-page .admin-view-switch button.is-active,
.admin-page .admin-finance-month-panel__grid button.is-selected,
.admin-page .admin-schedule-config-times-grid button.is-selected,
.admin-page .admin-manual-times button.is-selected {
    background: var(--color-primary-action) !important;
    border-color: var(--color-primary-action) !important;
    color: #fff !important;
}

.admin-page .admin-schedule-config-card .admin-manual-week-day.is-selected {
    background: var(--color-primary-action) !important;
    border-color: var(--color-primary-action) !important;
    color: #fff !important;
    box-shadow: 0 7px 18px rgba(109, 52, 69, .16) !important;
}


.admin-finance__period {
    display: flex;
    gap: 7px;
    align-items: baseline;
    padding: 0 4px;
    color: #80666e;
    text-transform: capitalize;
}

.admin-finance__period strong {
    color: #4a343b;
    font-size: 1.06rem;
}

.admin-finance__cards {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
}

.admin-finance-card {
    min-height: 132px;
    padding: 20px;
    border: 1px solid rgba(125, 78, 91, 0.13);
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 12px 32px rgba(83, 48, 58, 0.06);
}

.admin-finance-card span,
.admin-finance-card small {
    display: block;
}

.admin-finance-card span {
    color: #80666e;
    font-size: 0.8rem;
    font-weight: 850;
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.admin-finance-card strong {
    display: block;
    margin: 12px 0 8px;
    color: #4f303a;
    font-size: clamp(1.45rem, 3vw, 2rem);
}

.admin-finance-card small {
    color: #91747c;
    line-height: 1.35;
}

.admin-finance-card--completed {
    background: linear-gradient(145deg, #fff, #f0f8f2);
}

.admin-finance-card--forecast {
    background: linear-gradient(145deg, #fff, #f8edf1);
}

.admin-finance__services {
    padding: 22px;
    border: 1px solid rgba(125, 78, 91, 0.12);
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.95);
    box-shadow: 0 14px 38px rgba(83, 48, 58, 0.07);
}

.admin-finance__services-header {
    margin-bottom: 18px;
}

.admin-finance-service-cards {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    display: grid;
    gap: 14px;
    box-sizing: border-box;
}

.admin-finance-service-card {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    overflow: hidden;
    box-sizing: border-box;
    border: 1px solid #ead9de;
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 8px 24px rgba(83, 48, 58, 0.05);
}

.admin-finance-service-card__row {
    min-width: 0;
    display: grid;
    gap: 5px;
    padding: 14px 16px;
    box-sizing: border-box;
    border-bottom: 1px solid #f0e4e8;
}

.admin-finance-service-card__row span {
    color: #8b7078;
    font-size: 0.69rem;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.045em;
}

.admin-finance-service-card__row strong {
    color: #5b3c46;
    font-size: 0.96rem;
    line-height: 1.3;
    overflow-wrap: anywhere;
}

.admin-finance-service-card__row--service {
    background: linear-gradient(135deg, #fffafb, #f8edf1);
}

.admin-finance-service-card__row--service strong {
    color: #473239;
    font-size: 1rem;
}

.admin-finance-service-card__row--total {
    border-bottom: 0;
    background: #f7e9ee;
}

.admin-finance-service-card__row--total strong {
    color: #793e51;
    font-size: 1.05rem;
}

.admin-finance__empty {
    display: grid;
    gap: 6px;
    padding: 30px 18px;
    border-radius: 16px;
    background: #faf6f7;
    text-align: center;
    color: #80666e;
}

.admin-finance__empty strong {
    color: #4d363e;
}

.admin-finance__note {
    margin: 0;
    padding: 13px 16px;
    border-radius: 14px;
    background: #f7eef1;
    color: #755961;
    font-size: 0.83rem;
}

@media (max-width: 980px) {
    .admin-finance__cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .admin-finance__header {
        flex-direction: column;
    }
}

@media (max-width: 620px) {
    .admin-finance__cards {
        grid-template-columns: 1fr;
    }

    .admin-finance,
    .admin-finance__header,
    .admin-finance__cards,
    .admin-finance__services,
    .admin-finance-service-cards,
    .admin-finance-service-card {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
    }

    .admin-finance__services {
        overflow: hidden;
    }

    .admin-finance-service-card__row {
        padding: 13px 14px;
    }

    .admin-finance-month-picker {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        align-self: stretch;
    }

    .admin-finance-month-picker__quick {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        grid-template-columns: 46px minmax(0, 1fr) 46px;
    }

    .admin-finance-month-picker__selected {
        min-width: 0;
        max-width: 100%;
        grid-template-columns: 40px minmax(0, 1fr) 28px !important;
        gap: 8px;
        padding: 8px 9px !important;
    }

    .admin-finance-month-picker__icon {
        width: 40px;
        height: 40px;
    }

    .admin-finance-month-picker__selected-text small {
        font-size: .56rem;
        letter-spacing: .055em;
    }

    .admin-finance-month-picker__selected-text strong {
        font-size: .83rem;
    }

    .admin-finance-month-panel {
        position: static;
        margin-top: 10px;
    }

    .admin-finance-month-panel__grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}


/* REGISTROS FOTOGRÁFICOS DAS UNHAS */

.admin-client-history {
    width: min(100%, 820px);
}

.admin-client-history__section {
    margin-top: 24px;
    padding-top: 22px;
    border-top: 1px solid #eee4e7;
}

.admin-client-history__section-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 16px;
}

.admin-client-history__section-header h3 {
    margin: 0;
    color: #35272c;
    font-size: 1.05rem;
}

.admin-client-history__section-header p {
    margin: 5px 0 0;
    color: #80666e;
    font-size: 0.82rem;
    line-height: 1.5;
}

.admin-nail-record__new-button {
    flex: 0 0 auto;
    border: 0;
    border-radius: 11px;
    padding: 11px 14px;
    background: #6d3445;
    color: #fff;
    font: inherit;
    font-size: 0.78rem;
    font-weight: 900;
    cursor: pointer;
}

.admin-nail-form {
    display: grid;
    gap: 15px;
    margin-bottom: 18px;
    padding: 18px;
    border: 1px solid #e8d8dd;
    border-radius: 16px;
    background: #fcf8f9;
}

.admin-nail-form__camera-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.admin-nail-form__file-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 10px 14px;
    border: 1px solid #cfaab5;
    border-radius: 11px;
    background: #fff;
    color: #6d3445;
    font-size: 0.8rem;
    font-weight: 900;
    cursor: pointer;
    overflow: hidden;
}

.admin-nail-form__file-button.is-camera {
    background: var(--color-primary-action);
    border-color: transparent;
    color: #fff;
}

.admin-nail-form__file-button input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
}

.admin-nail-form textarea {
    width: 100%;
    min-height: 100px;
    resize: vertical;
    box-sizing: border-box;
    border: 1px solid #dbc5cc;
    border-radius: 12px;
    padding: 12px 13px;
    background: #fff;
    color: #35272c;
    font: inherit;
}

.admin-nail-form textarea:focus {
    outline: 2px solid rgba(184, 120, 139, 0.26);
    border-color: #a96679;
}

.admin-nail-form__previews {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.admin-nail-form__preview {
    position: relative;
    overflow: hidden;
    border-radius: 13px;
    aspect-ratio: 1;
    background: #efe3e7;
}

.admin-nail-form__preview img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
}

.admin-nail-form__preview button {
    position: absolute;
    top: 7px;
    right: 7px;
    width: 30px;
    height: 30px;
    border: 0;
    border-radius: 50%;
    background: rgba(45, 25, 31, 0.84);
    color: #fff;
    font-size: 1rem;
    cursor: pointer;
}

.admin-nail-form__hint,
.admin-nail-form__message {
    margin: 0;
    font-size: 0.8rem;
    line-height: 1.5;
}

.admin-nail-form__hint {
    color: #80666e;
}

.admin-nail-form__message.is-error {
    color: #a02f3d;
}

.admin-nail-form__message.is-success {
    color: #287c4a;
}

.admin-nail-form__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.admin-nail-form__actions button {
    border: 0;
    border-radius: 11px;
    padding: 12px 15px;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 900;
    cursor: pointer;
}

.admin-nail-form__actions .save {
    background: #6d3445;
    color: #fff;
}

.admin-nail-form__actions .cancel {
    background: #eacdd6;
    color: #6d3445;
}

.admin-nail-form__actions button:disabled {
    opacity: 0.55;
    cursor: wait;
}

.admin-nail-records {
    display: grid;
    gap: 13px;
}

.admin-nail-record {
    padding: 15px;
    border: 1px solid #eadde1;
    border-radius: 15px;
    background: #fff;
}

.admin-nail-record__top {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: flex-start;
}

.admin-nail-record__top strong {
    color: #4d363e;
}

.admin-nail-record__top span {
    color: #8a7078;
    font-size: 0.76rem;
    white-space: nowrap;
}

.admin-nail-record__top-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}

.admin-nail-record__delete {
    border: 1px solid #dfa5ae;
    border-radius: 9px;
    padding: 7px 10px;
    background: #f7dde1;
    color: #a23f4d;
    font: inherit;
    font-size: 0.75rem;
    font-weight: 900;
    cursor: pointer;
}

.admin-nail-record__delete:hover {
    background: #f5d3d8;
}

.admin-nail-record__delete:disabled {
    opacity: 0.55;
    cursor: wait;
}

.admin-nail-record__notes {
    margin: 10px 0 0;
    color: #654d55;
    font-size: 0.86rem;
    line-height: 1.55;
    white-space: pre-wrap;
}

.admin-nail-record__photos {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 9px;
    margin-top: 13px;
}

.admin-nail-record__photos a {
    overflow: hidden;
    border-radius: 12px;
    aspect-ratio: 1;
    background: #efe3e7;
}

.admin-nail-record__photos img {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
}

.admin-nail-records__empty,
.admin-nail-records__loading {
    padding: 18px;
    border-radius: 13px;
    background: #faf5f7;
    color: #80666e;
    text-align: center;
    font-size: 0.84rem;
}

@media (max-width: 620px) {
    .admin-client-history {
        width: min(100%, 650px);
        padding: 19px;
    }

    .admin-client-history__section-header {
        flex-direction: column;
    }

    .admin-nail-record__new-button {
        width: 100%;
    }

    .admin-nail-form__camera-actions,
    .admin-nail-form__actions {
        flex-direction: column;
    }

    .admin-nail-form__file-button,
    .admin-nail-form__actions button {
        width: 100%;
        box-sizing: border-box;
    }

    .admin-nail-form__previews,
    .admin-nail-record__photos {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .admin-nail-record__top {
        flex-direction: column;
    }
}


.admin-manual-booking {
    display: grid;
    gap: 14px;
    margin-top: 18px;
}

.admin-manual-booking__section {
    display: grid;
    grid-template-columns: 42px minmax(0, 1fr);
    gap: 14px;
    padding: 18px;
    border: 1px solid #eadde1;
    border-radius: 18px;
    background: #fff;
}

.admin-manual-booking__step {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--color-primary-action);
    color: #fff;
    font-size: .78rem;
    font-weight: 900;
}

.admin-manual-booking__content { min-width: 0; }
.admin-manual-booking__content h3 { margin: 0; color: #4d363e; }
.admin-manual-booking__content > p { margin: 6px 0 14px; color: #80666e; font-size: .84rem; }

.admin-manual-booking__service,
.admin-client-picker > input {
    width: 100%; box-sizing: border-box; border: 1px solid #dbc5cc; border-radius: 13px;
    padding: 12px 13px; background: #fff; color: #35272c; font: inherit;
}

.admin-client-picker { position: relative; }
.admin-client-picker__results {
    position: absolute; z-index: 20; top: calc(100% + 7px); left: 0; right: 0; max-height: 300px;
    overflow: auto; border: 1px solid #dbc5cc; border-radius: 14px; padding: 6px; background: #fff;
    box-shadow: 0 16px 40px rgba(83,48,58,.14);
}
.admin-client-picker__results button {
    width: 100%; display: grid; grid-template-columns: 42px minmax(0, 1fr); gap: 10px; align-items: center;
    border: 0; border-radius: 11px; padding: 9px; background: transparent; color: #4d363e; text-align: left; cursor: pointer;
}
.admin-client-picker__results button:hover { background: #f2e1e8; }
.admin-client-picker__results strong, .admin-client-picker__results small { display: block; }
.admin-client-picker__results small { margin-top: 3px; color: #8a7078; }
.admin-client-picker__avatar {
    width: 38px; height: 38px; display: grid; place-items: center; border-radius: 50%;
    background: #f1e2e7; color: #7a4052; font-size: .72rem; font-weight: 900;
}
.admin-client-picker__empty { padding: 14px; color: #80666e; text-align: center; }

.admin-selected-client {
    display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 10px;
    padding: 13px 14px; border: 1px solid #e2ccd3; border-radius: 14px; background: #faf5f7;
}
.admin-selected-client span, .admin-selected-client strong, .admin-selected-client small { display: block; }
.admin-selected-client span { color: #9a6c79; font-size: .68rem; font-weight: 900; text-transform: uppercase; }
.admin-selected-client strong { margin-top: 4px; color: #4d363e; }
.admin-selected-client small { margin-top: 3px; color: #80666e; }
.admin-selected-client button {
    border: 1px solid #cdb0b9; border-radius: 10px; padding: 8px 11px; background: #fff; color: #6d3445;
    font: inherit; font-weight: 850; cursor: pointer;
}
.admin-selected-client button:disabled {
    opacity: .55;
    cursor: not-allowed;
}
.admin-appointment-search-client {
    margin-top: 10px;
}

.admin-manual-week-picker { display: grid; gap: 12px; }
.admin-manual-week-picker__top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.admin-manual-week-picker__month, .admin-manual-week-picker__navs { display: flex; align-items: center; gap: 8px; }
.admin-manual-week-picker__month strong { color: #4d363e; text-transform: capitalize; }
.admin-manual-week-picker__month button, .admin-manual-week-picker__navs button {
    width: 40px; height: 40px; border: 1px solid #d1b5be; border-radius: 11px; background: #fff;
    color: #6d3445; font: inherit; font-weight: 900; cursor: pointer;
}

.admin-manual-week-days { display: grid; gap: 6px; }
.admin-manual-week-days__row { display: grid; gap: 6px; }
.admin-manual-week-days__row--four { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.admin-manual-week-days__row--three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.admin-manual-week-day {
    min-width: 0; border: 1px solid #d6c1c7; border-radius: 12px; padding: 9px 5px; background: #fff;
    color: #5d464d; font: inherit; cursor: pointer;
}
.admin-manual-week-day span, .admin-manual-week-day strong { display: block; }
.admin-manual-week-day span { color: #8a7078; font-size: .66rem; font-weight: 850; text-transform: capitalize; }
.admin-manual-week-day strong { margin-top: 3px; font-size: .9rem; }
.admin-manual-week-day.is-selected {
    border-color: #9a5368; background: #efd5dc; color: #6d3445; box-shadow: 0 0 0 2px rgba(154,83,104,.12);
}
.admin-manual-week-day.is-past { opacity: .38; cursor: not-allowed; }

.admin-manual-month-calendar { border: 1px solid #eadde1; border-radius: 16px; padding: 13px; background: #fff; }
.admin-manual-month-calendar__header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
.admin-manual-month-calendar__header strong { color: #4d363e; text-transform: capitalize; }
.admin-manual-month-calendar__header button {
    width: 36px; height: 36px; border: 1px solid #d1b5be; border-radius: 9px; background: #fff; color: #6d3445; cursor: pointer;
}
.admin-manual-month-calendar__weekdays, .admin-manual-month-calendar__grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; }
.admin-manual-month-calendar__weekdays span { padding: 4px 0; color: #9a7a84; font-size: .65rem; font-weight: 900; text-align: center; }
.admin-manual-month-calendar__grid button { aspect-ratio: 1; border: 0; border-radius: 9px; background: #f2e1e8; color: #5d464d; cursor: pointer; }
.admin-manual-month-calendar__grid button.is-selected { background: var(--color-primary-action); color: #fff; font-weight: 900; }
.admin-manual-month-calendar__grid button.is-past { opacity: .3; cursor: not-allowed; }
.admin-manual-month-calendar__grid .is-empty { visibility: hidden; }

.admin-manual-times { display: grid; grid-template-columns: repeat(auto-fit, minmax(68px, 1fr)); gap: 7px; }
.admin-manual-times button {
    min-height: 38px; border: 1px solid #d6c1c7; border-radius: 10px; background: #fcf0f2; color: #5d464d;
    font: inherit; font-size: .82rem; font-weight: 850; cursor: pointer;
}
.admin-manual-times button.is-selected { border-color: #9a5368; background: var(--color-primary-action); color: #fff; }
.admin-manual-times__empty { padding: 14px; border-radius: 12px; background: #faf5f7; color: #80666e; text-align: center; }

.admin-manual-booking__summary { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.admin-manual-booking__summary div { min-width: 0; padding: 12px; border-radius: 12px; background: #faf5f7; }
.admin-manual-booking__summary span, .admin-manual-booking__summary strong { display: block; }
.admin-manual-booking__summary span { margin-bottom: 4px; color: #9a707c; font-size: .68rem; font-weight: 850; text-transform: uppercase; }
.admin-manual-booking__summary strong { overflow-wrap: anywhere; color: #4d363e; font-size: .82rem; }
.admin-manual-booking__actions { display: flex; gap: 10px; }

@media (max-width: 760px) {
    .admin-manual-booking__section { grid-template-columns: 1fr; }
    .admin-manual-booking__step { width: 32px; height: 32px; }
    .admin-manual-booking__summary { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 520px) {
    .admin-manual-week-picker__top { align-items: flex-start; flex-direction: column; }
    .admin-manual-week-picker__navs { width: 100%; justify-content: flex-end; }
    .admin-manual-booking__summary { grid-template-columns: 1fr; }
    .admin-manual-booking__actions { flex-direction: column; }
}
`,si=`
.admin-service-manager {
    display: grid;
    gap: 22px;
}

.admin-schedule-config-card {
    display: grid;
    gap: 20px;
}
.admin-schedule-config-panel {
    gap: 16px;
}
.admin-schedule-config-manual-section {
    align-items: flex-start;
}
.admin-schedule-config-add-inline {
    display: grid;
    grid-template-columns: minmax(0, 360px) auto;
    gap: 12px;
    align-items: end;
    margin-top: 8px;
}
.admin-schedule-config-add-inline label,
.admin-schedule-config-editor__actions label {
    display: grid;
    gap: 7px;
}
.admin-schedule-config-add-inline label > span,
.admin-schedule-config-current-date span,
.admin-schedule-config-editor__header span,
.admin-schedule-config-editor__actions label > span {
    color: #9a5d70;
    font-size: .72rem;
    font-weight: 900;
    letter-spacing: .06em;
}
.admin-schedule-config-add-inline input,
.admin-schedule-config-editor__actions input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #dbc5cc;
    border-radius: 14px;
    padding: 13px 14px;
    background: #fff;
    color: #35272c;
    font: inherit;
}

.admin-friendly-time-picker {
    display: grid;
    gap: 12px;
    padding: 14px;
    border: 1px solid #eadde1;
    border-radius: 18px;
    background: linear-gradient(180deg, #fff, #fff8fa);
    box-shadow: 0 8px 22px rgba(109, 52, 69, .07);
}
.admin-friendly-time-picker__display {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 13px;
    background: #f8eef1;
}
.admin-friendly-time-picker__display span,
.admin-friendly-time-picker__controls label > span {
    color: #9a5d70;
    font-size: .68rem;
    font-weight: 900;
    letter-spacing: .07em;
}
.admin-friendly-time-picker__display strong {
    color: #6d3445;
    font-size: 1.35rem;
    letter-spacing: .04em;
}
.admin-friendly-time-picker__controls {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: 10px;
    align-items: end;
}
.admin-friendly-time-picker__controls label {
    display: grid;
    gap: 6px;
}
.admin-friendly-time-picker__controls input {
    width: 100%;
    min-height: 52px;
    box-sizing: border-box;
    border: 1px solid #dbc5cc;
    border-radius: 14px;
    padding: 10px 13px;
    background: #fff;
    color: #4f353e;
    font: inherit;
    font-size: 1.1rem;
    font-weight: 900;
    text-align: center;
    letter-spacing: .08em;
    outline: none;
}
.admin-friendly-time-picker__controls input:focus {
    border-color: #dbc5cc;
    box-shadow: none;
    background: #fff;
}
.admin-friendly-time-picker__controls input:disabled {
    opacity: .58;
}
.admin-friendly-time-picker__hint {
    color: #927780;
    font-size: .72rem;
    font-weight: 700;
}
.admin-friendly-time-picker__separator {
    align-self: center;
    padding-top: 18px;
    color: #9a5368;
    font-size: 1.45rem;
    font-weight: 900;
}
.admin-schedule-config-add-inline button,
.admin-schedule-config-editor__actions button {
    border: 0;
    border-radius: 14px;
    padding: 13px 16px;
    background: linear-gradient(135deg, #7c4356, #ad4c6e);
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}
.admin-schedule-config-add-inline button:disabled,
.admin-schedule-config-editor__actions button:disabled {
    opacity: .6;
    cursor: wait;
}
.admin-schedule-config-current-date {
    display: grid;
    gap: 4px;
    margin-top: 16px;
}
.admin-schedule-config-current-date strong {
    color: #4f353e;
}
.admin-schedule-config-times-grid {
    margin-top: 14px;
}

/* Configuração de horários: seleção sem alternar cores. */
.admin-schedule-config-card .admin-manual-week-day.is-selected {
    border-color: #d6c1c7 !important;
    background: #fff !important;
    color: #5d464d !important;
    box-shadow: none !important;
}
.admin-schedule-config-card .admin-manual-week-day.is-selected span {
    color: #8a7078 !important;
}
.admin-schedule-config-times-grid button.is-selected {
    border-color: #d6c1c7 !important;
    background: #fff !important;
    color: #5d464d !important;
    box-shadow: none !important;
}
.admin-friendly-time-picker__part.is-active {
    border-color: #dbc5cc;
    background: #fff;
    box-shadow: none;
}
.admin-schedule-config-editor {
    display: grid;
    gap: 12px;
    margin-top: 16px;
    padding: 16px;
    border: 1px solid #eadde1;
    border-radius: 20px;
    background: #fffafb;
}
.admin-schedule-config-editor__header {
    display: grid;
    gap: 4px;
}
.admin-schedule-config-editor__header strong {
    color: #4f353e;
    font-size: 1.1rem;
}
.admin-schedule-config-editor__actions {
    display: grid;
    grid-template-columns: minmax(0, 360px) repeat(3, auto);
    gap: 10px;
    align-items: end;
}
.admin-schedule-config-editor__actions .is-danger {
    background: #f7dcde;
    color: #a23f4d;
}
.admin-schedule-config-editor__actions .is-secondary {
    background: #eacdd6;
    color: #6d4853;
}
@media (max-width: 760px) {
    .admin-schedule-config-add-inline,
    .admin-schedule-config-editor__actions {
        grid-template-columns: 1fr;
    }
    .admin-friendly-time-picker {
        padding: 12px;
    }
    .admin-friendly-time-picker__display strong {
        font-size: 1.25rem;
    }
}
.admin-schedule-config-card .admin-service-form-card__heading p {
    max-width: 720px;
    margin: 6px 0 0;
    color: #8a7078;
    line-height: 1.5;
}
.admin-schedule-config-week {
    display: grid;
    gap: 12px;
    padding: 16px;
    border: 1px solid #eadde1;
    border-radius: 18px;
    background: #fffafb;
}
.admin-schedule-config-week__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: #fff;
    text-transform: capitalize;
}
.admin-schedule-config-week__top > div {
    display: flex;
    gap: 7px;
}
.admin-schedule-config-week__top button {
    width: 40px;
    height: 40px;
    border: 1px solid #d1b5be;
    border-radius: 11px;
    background: #fff;
    color: #6d3445;
    font: inherit;
    font-size: 1.15rem;
    font-weight: 900;
    cursor: pointer;
}
.admin-schedule-config-selected-date {
    display: grid;
    gap: 4px;
    padding: 14px 16px;
    border-radius: 15px;
    background: #f8eef1;
}
.admin-schedule-config-selected-date span,
.admin-schedule-config-add label > span,
.admin-schedule-config-times__heading span {
    color: #9a5d70;
    font-size: .72rem;
    font-weight: 900;
    letter-spacing: .06em;
}
.admin-schedule-config-selected-date strong {
    color: #4f353e;
    text-transform: capitalize;
}
.admin-schedule-config-add {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 10px;
    align-items: end;
}
.admin-schedule-config-add label {
    display: grid;
    gap: 7px;
}
.admin-schedule-config-add input,
.admin-schedule-config-time input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #dbc5cc;
    border-radius: 12px;
    padding: 12px 13px;
    background: #fff;
    color: #35272c;
    font: inherit;
}
.admin-schedule-config-add button,
.admin-schedule-config-time button {
    border: 0;
    border-radius: 11px;
    padding: 11px 14px;
    background: #7b3f53;
    color: #fff;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.admin-schedule-config-add button:disabled,
.admin-schedule-config-time button:disabled {
    opacity: .55;
    cursor: wait;
}
.admin-schedule-config-times {
    display: grid;
    gap: 12px;
}
.admin-schedule-config-times__heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
}
.admin-schedule-config-times__heading > div {
    display: grid;
    gap: 4px;
}
.admin-schedule-config-times__heading strong {
    color: #4f353e;
}
.admin-schedule-config-times__heading small {
    color: #927780;
}
.admin-schedule-config-time-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 9px;
}
.admin-schedule-config-time {
    display: grid;
    grid-template-columns: minmax(62px, 1fr) auto auto;
    gap: 7px;
    align-items: center;
    padding: 10px;
    border: 1px solid #eadde1;
    border-radius: 13px;
    background: #fff;
}
.admin-schedule-config-time strong {
    color: #50373f;
    font-size: 1rem;
}
.admin-schedule-config-time button.is-secondary {
    background: #eacdd6;
    color: #6d4853;
}
.admin-schedule-config-time button.is-danger {
    background: #f7dcde;
    color: #a23f4d;
}
.admin-schedule-config-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #9a5d70;
    font-size: .76rem;
    font-weight: 900;
    letter-spacing: .08em;
    text-transform: uppercase;
}
.admin-schedule-config-divider::before,
.admin-schedule-config-divider::after {
    content: "";
    flex: 1;
    height: 1px;
    background: #ead9de;
}
@media (max-width: 700px) {
    .admin-schedule-config-add {
        grid-template-columns: 1fr;
    }
    .admin-schedule-config-times__heading {
        align-items: flex-start;
        flex-direction: column;
    }
    .admin-schedule-config-time-list {
        grid-template-columns: 1fr;
    }
    .admin-schedule-config-time {
        grid-template-columns: 1fr 1fr;
    }
    .admin-schedule-config-time strong,
    .admin-schedule-config-time input {
        grid-column: 1 / -1;
    }
}
.admin-service-form-card,
.admin-service-list-section {
    border: 1px solid rgba(154, 97, 115, .16);
    border-radius: 24px;
    background: rgba(255,255,255,.94);
    padding: 22px;
    box-shadow: 0 16px 40px rgba(92, 56, 67, .07);
}
.admin-service-form-card__heading,
.admin-service-list-section__heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
}
.admin-service-form-card__heading span,
.admin-service-list-section__heading span {
    display: block;
    margin-bottom: 5px;
    color: #a16074;
    font-size: .72rem;
    font-weight: 900;
    letter-spacing: .14em;
}
.admin-service-form-card__heading h3,
.admin-service-list-section__heading h3 {
    margin: 0;
    color: #3e2d33;
    font-size: 1.35rem;
}
.admin-service-form-card__cancel {
    border: 1px solid #d3b4bd;
    border-radius: 12px;
    padding: 9px 12px;
    background: #fff;
    color: #7d4457;
    font: inherit;
    font-size: .78rem;
    font-weight: 800;
    cursor: pointer;
}
.admin-service-form-fields {
    display: grid;
    gap: 16px;
}
.admin-service-form-fields label {
    display: grid;
    gap: 8px;
}
.admin-service-form-fields label > span {
    color: #5d444c;
    font-size: .78rem;
    font-weight: 900;
    letter-spacing: .045em;
}
.admin-service-form-fields input {
    width: 100%;
    min-height: 52px;
    box-sizing: border-box;
    border: 1px solid #decbd1;
    border-radius: 14px;
    padding: 0 15px;
    background: #fffdfd;
    color: #33272b;
    font: inherit;
    outline: none;
}
.admin-service-form-fields input:focus {
    border-color: #a86175;
    box-shadow: 0 0 0 3px rgba(168,97,117,.1);
}
.admin-service-price-field,
.admin-service-duration-field {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    border: 1px solid #decbd1;
    border-radius: 14px;
    overflow: hidden;
    background: #fffdfd;
}
.admin-service-price-field > span,
.admin-service-duration-field > span {
    padding: 0 14px;
    color: #8c6c76;
    font-size: .86rem;
    font-weight: 800;
}
.admin-service-price-field input,
.admin-service-duration-field input {
    border: 0;
    border-radius: 0;
    box-shadow: none !important;
}
.admin-service-duration-field {
    grid-template-columns: minmax(0, 1fr) auto;
}
.admin-service-form-card__save {
    width: 100%;
    margin-top: 20px;
    border: 0;
    border-radius: 14px;
    padding: 15px 18px;
    background: linear-gradient(135deg, #9f5167, #713c4c);
    color: #fff;
    font: inherit;
    font-weight: 900;
    cursor: pointer;
}
.admin-service-form-card__save:disabled {
    opacity: .55;
    cursor: wait;
}
.admin-service-list-section__heading > strong {
    display: grid;
    place-items: center;
    min-width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #f6e9ed;
    color: #8f5063;
}
.admin-service-cards {
    display: grid;
    gap: 12px;
}
.admin-service-summary-card {
    border: 1px solid #ead9de;
    border-radius: 18px;
    background: #fff;
    overflow: hidden;
    cursor: pointer;
    transition: transform .16s ease, border-color .16s ease, box-shadow .16s ease;
}
.admin-service-summary-card:hover,
.admin-service-summary-card.is-expanded {
    border-color: #c99daa;
    box-shadow: 0 10px 26px rgba(100, 57, 70, .08);
}
.admin-service-summary-card__main {
    display: grid;
    grid-template-columns: 44px minmax(0, 1fr) auto;
    align-items: center;
    gap: 13px;
    padding: 16px;
}
.admin-service-summary-card__icon {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 14px;
    background: #f8edf0;
    color: #9c5d70;
    font-size: 1.1rem;
}
.admin-service-summary-card__content > strong {
    display: block;
    margin-bottom: 9px;
    color: #382b30;
    font-size: 1rem;
}
.admin-service-summary-card__details {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
}
.admin-service-summary-card__details span {
    display: grid;
    gap: 1px;
}
.admin-service-summary-card__details small {
    color: #9b858c;
    font-size: .68rem;
}
.admin-service-summary-card__details b {
    color: #6f4854;
    font-size: .84rem;
}
.admin-service-summary-card__chevron {
    color: #9a6575;
    font-size: 1.25rem;
}
.admin-service-summary-card__actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding: 0 16px 16px;
}
.admin-service-summary-card__actions button {
    border-radius: 12px;
    padding: 11px 12px;
    font: inherit;
    font-size: .8rem;
    font-weight: 900;
    cursor: pointer;
}
.admin-service-summary-card__actions .edit {
    border: 1px solid #c69aa7;
    background: #f8e3e9;
    color: #824e5e;
}
.admin-service-summary-card__actions .delete {
    border: 1px solid #dda4a8;
    background: #f8e0e4;
    color: #9d444a;
}
.admin-service-summary-card__actions button:disabled {
    opacity: .5;
    cursor: wait;
}
@media (max-width: 620px) {
    .admin-service-form-card,
    .admin-service-list-section {
        padding: 17px;
        border-radius: 20px;
    }
    .admin-service-form-card__heading {
        flex-direction: column;
    }
    .admin-service-summary-card__details {
        gap: 10px;
    }
    .admin-service-summary-card__actions {
        grid-template-columns: 1fr;
    }
}
`,ci=`
.admin-page {
    min-height: 100vh;
    background:
        radial-gradient(circle at top left, rgba(216, 172, 184, 0.22), transparent 32rem),
        #f8f4f5;
    color: #251c1f;
    font-family: Arial, sans-serif;
}

.admin-login {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
}

.admin-login__card {
    width: min(100%, 430px);
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid rgba(125, 78, 91, 0.14);
    border-radius: 24px;
    padding: 34px;
    box-shadow: 0 24px 70px rgba(83, 48, 58, 0.16);
}

.admin-login__brand {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 28px;
}

.admin-login__logo {
    width: 54px;
    height: 54px;
    display: block;
    object-fit: contain;
    flex: 0 0 54px;
}

.admin-login__brand strong,
.admin-login__brand span {
    display: block;
}

.admin-login__brand span {
    margin-top: 4px;
    color: #80666e;
    font-size: 0.88rem;
}

.admin-login h1 {
    margin: 0 0 8px;
    font-size: 1.75rem;
}

.admin-login > .admin-login__card > p {
    margin: 0 0 24px;
    color: #765f66;
    line-height: 1.5;
}

.admin-field {
    display: grid;
    gap: 8px;
    margin-bottom: 17px;
}

.admin-field label {
    font-weight: 700;
    font-size: 0.92rem;
}

.admin-field input,
.admin-toolbar input,
.admin-toolbar select {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #d8c7cc;
    border-radius: 12px;
    background: #fff;
    padding: 13px 14px;
    font: inherit;
    color: #251c1f;
}

.admin-field input:focus,
.admin-toolbar input:focus,
.admin-toolbar select:focus {
    outline: 2px solid rgba(184, 120, 139, 0.26);
    border-color: #a96679;
}

.admin-primary-button,
.admin-secondary-button,
.admin-action {
    border: 0;
    border-radius: 12px;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.16s ease, opacity 0.16s ease;
}

.admin-primary-button:hover,
.admin-secondary-button:hover,
.admin-action:hover {
    transform: translateY(-2px);
}

.admin-primary-button {
    width: 100%;
    padding: 14px 18px;
    background: var(--color-primary-action);
    color: white;
}

.admin-primary-button:disabled,
.admin-action:disabled {
    opacity: 0.6;
    cursor: wait;
}

.admin-login__error,
.admin-panel__error {
    border-radius: 12px;
    padding: 12px 14px;
    background: #fff0f1;
    color: #a02f3d;
    margin: 0 0 16px;
}

.admin-panel {
    width: min(1240px, calc(100% - 32px));
    margin: 0 auto;
    padding: 24px 0 64px;
}

.admin-header {
    position: sticky;
    top: 0;
    z-index: 50;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    margin-bottom: 22px;
    padding: 16px 18px;
    border: 1px solid rgba(125, 78, 91, 0.12);
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.9);
    box-shadow: 0 10px 30px rgba(83, 48, 58, 0.08);
    backdrop-filter: blur(12px);
}

.admin-header h1 {
    margin: 0;
    font-size: clamp(1.55rem, 3vw, 2.35rem);
}

.admin-header p {
    margin: 6px 0 0;
    color: #765f66;
}

.admin-secondary-button {
    padding: 11px 16px;
    background: #fcf0f2;
    color: #6d3445;
    border: 1px solid #cdb0b9;
}

.admin-toolbar {
    display: grid;
    grid-template-columns: minmax(240px, 1fr) 210px 180px;
    gap: 12px;
    padding: 14px;
    margin-bottom: 16px;
    background: rgba(255, 255, 255, 0.94);
    border: 1px solid rgba(125, 78, 91, 0.12);
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(83, 48, 58, 0.05);
}

.admin-list {
    display: grid;
    gap: 14px;
}


.admin-appointment {
    background: white;
    border: 1px solid rgba(125, 78, 91, 0.13);
    border-radius: 20px;
    padding: 20px;
    box-shadow: 0 12px 35px rgba(83, 48, 58, 0.06);
}

.admin-appointment__top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 16px;
}

.admin-appointment__time {
    color: #9a5368;
    font-weight: 800;
    font-size: 1.15rem;
}

.admin-appointment h2 {
    margin: 5px 0 0;
    font-size: 1.18rem;
}

.admin-status {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    min-width: 116px;
    box-sizing: border-box;
    border-radius: 999px;
    padding: 7px 14px;
    font-size: 0.78rem;
    font-weight: 800;
    line-height: 1.2;
    white-space: nowrap;
}

.admin-status--pending {
    background: #fff4d9;
    color: #8a6100;
}

.admin-status--scheduled {
    background: #fff4d9;
    color: #8a6100;
}

.admin-status--confirmed {
    background: #e7f7ed;
    color: #1d7540;
}

.admin-status-group {
    display: inline-flex;
    align-items: center;
    flex: 0 0 auto;
    gap: 6px;
}

.admin-referral-discount {
    border-radius: 999px;
    padding: 6px 8px;
    background: #e7f7ed;
    color: #1d7540;
    font-size: 0.74rem;
    font-weight: 800;
    line-height: 1.2;
    white-space: nowrap;
}

.admin-referral-discount--referred {
    background: #f1e7ff;
    color: #7445a2;
}

/* Indicação e -30% acompanham o status do agendamento. */
.admin-status-group:has(.admin-status--scheduled, .admin-status--pending) .admin-referral-discount {
    background: #fff4d9;
    color: #8a6100;
}

.admin-status-group:has(.admin-status--confirmed) .admin-referral-discount {
    background: #e7f7ed;
    color: #1d7540;
}

.admin-status-group:has(.admin-status--cancelled) .admin-referral-discount {
    background: #f8e7ea;
    color: #9b3646;
}

@media (max-width: 480px) {
    .admin-status-group:has(.admin-referral-discount--referred) .admin-status {
        min-width: 0;
        padding-inline: 10px;
    }
}

.admin-status--completed {
    background: #e7eefb;
    color: #315a9b;
}

.admin-status--cancelled {
    background: #f8e7ea;
    color: #9b3646;
}

.admin-appointment__details {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    padding-top: 15px;
    border-top: 1px solid #eee4e7;
}

.admin-detail span {
    display: block;
    color: #80666e;
    font-size: 0.78rem;
    margin-bottom: 5px;
}

.admin-detail strong,
.admin-detail a {
    color: #312428;
    text-decoration: none;
    overflow-wrap: anywhere;
}

.admin-appointment__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 18px;
}

.admin-action {
    padding: 10px 13px;
}

.admin-action--confirm {
    background: #287c4a;
    color: white;
}

.admin-action--cancel {
    background: #a23f4d;
    color: white;
}

.admin-action--whatsapp {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    border-radius: 12px;
    padding: 10px 13px;
    background: #1f9d59;
    color: white;
    font-weight: 700;
}

.admin-empty,
.admin-loading {
    padding: 34px 20px;
    text-align: center;
    background: white;
    border-radius: 18px;
    color: #765f66;
}


.admin-date-navigation button,
.admin-view-switch button,
.admin-new-appointment__toggle,
.admin-block-form button,
.admin-manual-form__save,
.admin-manual-form__cancel {
    transition:
        transform 0.16s ease,
        box-shadow 0.16s ease,
        background-color 0.16s ease;
}

.admin-date-navigation button:hover,
.admin-view-switch button:hover,
.admin-new-appointment__toggle:hover,
.admin-block-form button:hover,
.admin-manual-form__save:hover,
.admin-manual-form__cancel:hover {
    transform: translateY(-1px);
}

.admin-new-appointment,
.admin-block-manager {
    border-radius: 20px;
    box-shadow: 0 12px 34px rgba(83, 48, 58, 0.07);
}


.admin-clients {
    padding: 22px;
    border: 1px solid rgba(125, 78, 91, 0.12);
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 14px 38px rgba(83, 48, 58, 0.07);
}

.admin-clients__header {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    align-items: flex-start;
    margin-bottom: 20px;
}

.admin-clients__eyebrow {
    display: block;
    margin-bottom: 6px;
    color: #9a5368;
    font-size: 0.72rem;
    font-weight: 900;
    letter-spacing: 0.12em;
    text-transform: uppercase;
}

.admin-clients__header h2,
.admin-client-history h2,
.admin-client-editor h2 {
    margin: 0;
    color: #35272c;
}

.admin-clients__header p,
.admin-client-history > p {
    margin: 7px 0 0;
    color: #755961;
}

.admin-clients__count {
    min-width: 150px;
    padding: 13px 15px;
    border-radius: 16px;
    background: #f6e9ed;
    text-align: center;
}

.admin-clients__count strong,
.admin-clients__count span {
    display: block;
}

.admin-clients__count strong {
    color: #6d3445;
    font-size: 1.45rem;
}

.admin-clients__count span {
    margin-top: 3px;
    color: #755961;
    font-size: 0.75rem;
}

.admin-clients__search {
    margin-bottom: 20px;
}

.admin-appointments__search {
    margin-top: 18px;
}

.admin-clients__search label,
.admin-client-editor label {
    display: grid;
    gap: 7px;
    color: #5f454d;
    font-size: 0.82rem;
    font-weight: 800;
}

.admin-clients__search input,
.admin-client-editor input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #dbc5cc;
    border-radius: 12px;
    padding: 11px 12px;
    background: #fff;
    color: #35272c;
    font: inherit;
}

.admin-clients__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
}

.admin-client-card {
    padding: 17px;
    border: 1px solid rgba(125, 78, 91, 0.13);
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 8px 24px rgba(83, 48, 58, 0.05);
}

.admin-client-card__top {
    display: flex;
    gap: 12px;
    align-items: center;
}

.admin-client-card__avatar {
    width: 46px;
    height: 46px;
    flex: 0 0 46px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: linear-gradient(135deg, #6d3445, #aa667a);
    color: #fff;
    font-weight: 900;
}

.admin-client-card__top h3 {
    margin: 0 0 4px;
    color: #35272c;
}

.admin-client-card__top a,
.admin-client-card__top span {
    display: block;
    color: #755961;
    font-size: 0.79rem;
    text-decoration: none;
}

.admin-client-card__metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
    margin: 16px 0 12px;
}

.admin-client-card__metrics div,
.admin-client-card__next {
    padding: 11px;
    border-radius: 12px;
    background: #faf5f7;
}

.admin-client-card__metrics span,
.admin-client-card__next span {
    display: block;
    color: #8a7078;
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
}

.admin-client-card__metrics strong,
.admin-client-card__next strong {
    display: block;
    margin-top: 4px;
    color: #4d363e;
    font-size: 0.84rem;
}

.admin-client-card__next {
    margin-bottom: 12px;
    background: #f3e4e9;
    cursor: pointer;
}

.admin-client-card__actions {
    display: flex;
    gap: 8px;
}

.admin-client-card__actions button {
    flex: 1;
    border: 0;
    border-radius: 10px;
    padding: 10px;
    background: #6d3445;
    color: #fff;
    font: inherit;
    font-size: 0.76rem;
    font-weight: 900;
    cursor: pointer;
}

.admin-client-card__actions button.is-secondary {
    background: #eacdd6;
    color: #6d3445;
}

.admin-client-card__actions button.is-nail-record {
    background: #8d465b;
    color: #fff;
}

.admin-client-history,
.admin-client-editor {
    position: relative;
    width: min(100%, 650px);
    max-height: calc(100vh - 40px);
    overflow: auto;
    box-sizing: border-box;
    padding: 24px;
    border-radius: 22px;
    background: #fff;
    box-shadow: 0 22px 60px rgba(45, 25, 31, 0.22);
}

.admin-password-reset { position: relative; width: min(100%, 520px); max-height: calc(100vh - 32px); overflow: auto; box-sizing: border-box; padding: 24px; border-radius: 22px; background: #fff; box-shadow: 0 22px 64px rgba(53, 31, 39, .22); }
.admin-password-reset form { display: grid; gap: 13px; }
.admin-password-reset form > label:not(.admin-password-reset__authorization) { display: grid; gap: 6px; color: #5e424b; font-size: .84rem; font-weight: 800; }
.admin-password-reset input:not([type="checkbox"]) { width: 100%; box-sizing: border-box; border: 1px solid #dbc8ce; border-radius: 11px; padding: 11px 12px; font: inherit; }
.admin-password-reset__authorization { display: flex; gap: 9px; align-items: flex-start; color: #5e424b; font-size: .82rem; line-height: 1.4; }
.admin-password-reset__authorization input { margin-top: 2px; accent-color: #6d3445; }
.admin-password-reset__actions { display: flex; gap: 9px; }
.admin-password-reset__actions button, .admin-password-reset form > button { border: 0; border-radius: 10px; padding: 11px 14px; background: #6d3445; color: #fff; font: inherit; font-weight: 850; cursor: pointer; }
.admin-password-reset__actions button { flex: 1; }
.admin-password-reset__actions button.is-secondary, .admin-password-reset form > button.is-secondary { background: #eacdd6; color: #6d3445; }
.admin-password-reset__error { margin: 0; color: #a32642; font-size: .86rem; }
.admin-password-reset__toast { position: fixed; z-index: 1200; right: 18px; bottom: 18px; max-width: min(560px, calc(100vw - 36px)); padding: 15px 18px; border-radius: 14px; background: #315d47; color: #fff; box-shadow: 0 12px 32px rgba(0,0,0,.18); line-height: 1.45; }
.admin-password-reset__toast[role="alert"] { background: #8d3348; }
@media (max-width: 520px) { .admin-password-reset { padding: 18px; border-radius: 18px; } .admin-password-reset__actions { flex-direction: column; } }

.admin-client-editor {
    width: min(100%, 470px);
    display: grid;
    gap: 15px;
}

.admin-client-history__list {
    display: grid;
    gap: 9px;
    margin-top: 20px;
}

.admin-client-history__list article {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    padding: 13px;
    border: 1px solid rgba(125, 78, 91, 0.12);
    border-radius: 13px;
    background: #faf6f7;
}

.admin-client-history__list article.is-cancelled-cleanable {
    cursor: pointer;
    border-color: rgba(162, 63, 77, .24);
    background: #fff7f8;
    transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
}

.admin-client-history__list article.is-confirmed-deletable {
    cursor: pointer;
    border-color: rgba(61, 117, 83, .22);
    background: #f8fcf9;
    transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
}

.admin-client-history__list article.is-confirmed-deletable:hover {
    transform: translateY(-1px);
    border-color: rgba(61, 117, 83, .4);
    box-shadow: 0 8px 20px rgba(83, 48, 58, .08);
}

.admin-client-history__list article.is-confirmed-deletable:focus-visible {
    outline: 3px solid rgba(61, 117, 83, .16);
    outline-offset: 2px;
}

.admin-client-history__list article.is-cancelled-cleanable:hover {
    transform: translateY(-1px);
    border-color: rgba(162, 63, 77, .42);
    box-shadow: 0 8px 20px rgba(83, 48, 58, .08);
}

.admin-client-history__list article.is-cancelled-cleanable:focus-visible {
    outline: 3px solid rgba(154, 83, 104, .2);
    outline-offset: 2px;
}

.admin-client-history__cancelled-action {
    display: grid;
    gap: 3px;
    text-align: right;
}

.admin-client-history__cancelled-action strong {
    color: #a23f4d;
    font-size: .78rem;
}

.admin-client-history__cancelled-action small {
    color: #9a7079;
    font-size: .68rem;
}

.admin-client-history__confirmed-action {
    display: grid;
    gap: 3px;
    text-align: right;
}

.admin-client-history__confirmed-action strong {
    color: #2f7750;
    font-size: .78rem;
}

.admin-client-history__confirmed-action small {
    color: #72867a;
    font-size: .68rem;
}

.admin-client-history__list article.is-clearing {
    opacity: .55;
    pointer-events: none;
}

.admin-client-history__list strong,
.admin-client-history__list span {
    display: block;
}

.admin-client-history__list div > span {
    margin-top: 3px;
    color: #755961;
    font-size: 0.78rem;
}

@media (max-width: 800px) {
    .admin-clients__grid {
        grid-template-columns: 1fr;
    }

    .admin-clients__header {
        flex-direction: column;
    }

    .admin-clients__count {
        width: 100%;
        box-sizing: border-box;
    }

    .admin-client-card__actions {
        flex-direction: column;
    }
}

@media (max-width: 800px) {
    .admin-summary {
        grid-template-columns: 1fr;
    }

    .admin-toolbar {
        grid-template-columns: 1fr;
    }

    .admin-appointment__details {
        grid-template-columns: 1fr 1fr;
    }
}


.admin-view-controls {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    margin-bottom: 16px;
    padding: 12px 14px;
    border: 1px solid rgba(125, 78, 91, 0.12);
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.88);
}

.admin-view-switch {
    display: inline-flex;
    gap: 5px;
    padding: 5px;
    border-radius: 14px;
    background: #efe3e7;
    box-shadow: inset 0 0 0 1px rgba(109, 52, 69, 0.05);
}

.admin-view-switch button {
    border: 0;
    border-radius: 10px;
    padding: 10px 16px;
    background: transparent;
    color: #71545d;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}

.admin-view-switch button.is-active {
    background: #fcf0f2;
    color: #6d3445;
    box-shadow: 0 5px 16px rgba(83, 48, 58, 0.1);
}

.admin-date-navigation {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
}

.admin-date-navigation button {
    border: 1px solid #cdb0b9;
    border-radius: 11px;
    padding: 9px 12px;
    background: #fcf0f2;
    color: #6d3445;
    font: inherit;
    font-weight: 750;
    cursor: pointer;
}

.admin-selected-date {
    min-width: 225px;
    text-align: center;
    font-weight: 800;
    color: #4a343b;
    text-transform: capitalize;
}

.admin-agenda {
    display: grid;
    grid-template-columns: 76px minmax(0, 1fr);
    overflow: hidden;
    background: #fff;
    border: 1px solid rgba(125, 78, 91, 0.13);
    border-radius: 22px;
    box-shadow: 0 16px 42px rgba(83, 48, 58, 0.08);
}

.admin-agenda__hours {
    border-right: 1px solid #eadfe2;
    background: #fbf8f9;
}

.admin-agenda__hour-label {
    height: 76px;
    box-sizing: border-box;
    padding: 10px 12px 0 0;
    text-align: right;
    color: #8a7078;
    font-size: 0.8rem;
    border-bottom: 1px solid #f0e8ea;
}

.admin-agenda__canvas {
    position: relative;
    min-height: 1064px;
    background:
        repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 75px,
            #f0e8ea 75px,
            #f0e8ea 76px
        );
}

.admin-agenda__appointment {
    transition:
        background-color 0.18s ease,
        border-color 0.18s ease,
        box-shadow 0.18s ease,
        transform 0.18s ease;
}

.admin-agenda__appointment {
    position: absolute;
    left: 12px;
    right: 12px;
    z-index: 2;
    overflow: auto;
    box-sizing: border-box;
    min-height: 48px;
    padding: 12px 14px;
    border: 1px solid #cfaab5;
    border-left: 5px solid #9a5368;
    border-radius: 14px;
    background: linear-gradient(135deg, #fff9fb, #f6e9ed);
    box-shadow: 0 8px 22px rgba(91, 50, 62, 0.11);
}

.admin-agenda__appointment.is-next {
    border-color: #d8aab6;
    border-left-color: #9f5065;
    background: #fff8fa;
    box-shadow: 0 8px 22px rgba(111, 48, 66, 0.14);
}

.admin-agenda__appointment.is-past {
    border-color: #ddd3d6;
    border-left-color: #aaa0a4;
    background: #f7f4f5;
    box-shadow: none;
    opacity: 0.68;
}

.admin-agenda__appointment.is-cancelled {
    border-color: #decbd0;
    border-left-color: #a9a0a3;
    background: #f4f1f2;
    opacity: 0.72;
}

.admin-agenda__appointment strong {
    display: block;
    color: #35272c;
    font-size: 1rem;
    line-height: 1.35;
}

.admin-agenda__appointment span {
    display: block;
    margin-top: 5px;
    color: #755961;
    font-size: 0.8rem;
    line-height: 1.35;
}

.admin-agenda__appointment span:first-of-type {
    font-weight: 700;
    color: #624850;
}

.admin-agenda__appointment span:nth-of-type(2) {
    color: #8a7078;
    font-size: 0.76rem;
}

.admin-agenda__appointment-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 7px;
    margin-top: 11px;
}

.admin-agenda__appointment-actions button,
.admin-agenda__appointment-actions a {
    min-height: 34px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: 8px;
    padding: 7px 10px;
    font: inherit;
    font-size: 0.75rem;
    font-weight: 800;
    line-height: 1;
    cursor: pointer;
    text-decoration: none;
}

.admin-agenda__appointment-actions button:focus-visible,
.admin-agenda__appointment-actions a:focus-visible {
    outline: 3px solid rgba(154, 83, 104, 0.28);
    outline-offset: 2px;
}

.admin-agenda__appointment-actions button {
    background: #a23f4d;
    color: #fff;
}

.admin-agenda__appointment-actions a {
    background: #1f9d59;
    color: #fff;
}

.admin-agenda__empty {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 30px;
    color: #80666e;
    text-align: center;
}

.admin-next-appointment {
    position: relative;
    overflow: hidden;
    margin-bottom: 18px;
    padding: 20px 22px;
    border: 1px solid rgba(154, 83, 104, 0.2);
    border-radius: 20px;
    background: linear-gradient(135deg, #633042, #aa667a);
    color: #fff;
    box-shadow: 0 14px 38px rgba(83, 48, 58, 0.16);
}

.admin-next-appointment::after {
    content: "";
    position: absolute;
    width: 150px;
    height: 150px;
    right: -55px;
    top: -70px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
}

.admin-next-appointment span {
    display: block;
    margin-bottom: 7px;
    font-size: 0.82rem;
    opacity: 0.84;
}

.admin-next-appointment strong {
    display: block;
    font-size: 1.08rem;
}

.admin-next-appointment small {
    display: block;
    margin-top: 5px;
    opacity: 0.9;
}

.admin-details-button {
    border: 0;
    border-radius: 8px;
    padding: 7px 9px;
    background: #6d3445;
    color: #fff;
    font: inherit;
    font-size: 0.75rem;
    font-weight: 800;
    cursor: pointer;
}


.admin-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    place-items: center;
    padding: 18px;
    background: rgba(35, 21, 26, 0.62);
    backdrop-filter: blur(4px);
}

.admin-modal {
    width: min(100%, 620px);
    max-height: calc(100vh - 36px);
    overflow: auto;
    border-radius: 22px;
    background: #fff;
    box-shadow: 0 28px 80px rgba(35, 21, 26, 0.3);
}

.admin-modal__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    padding: 22px 22px 16px;
    border-bottom: 1px solid #eee4e7;
}

.admin-modal__header h2 {
    margin: 0;
    font-size: 1.35rem;
}

.admin-modal__header p {
    margin: 6px 0 0;
    color: #80666e;
}

.admin-modal__close {
    width: 38px;
    height: 38px;
    flex: 0 0 auto;
    border: 0;
    border-radius: 50%;
    background: #ecd2da;
    color: #6d3445;
    font-size: 1.2rem;
    cursor: pointer;
}

.admin-modal__body {
    padding: 20px 22px 24px;
}

.admin-modal__actions {
    display: flex;
    align-items: stretch;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 22px;
}

.admin-modal__actions button {
    min-height: 46px;
    min-width: 148px;
    flex: 1 1 0;
    padding: 12px 18px;
    white-space: nowrap;
}

.admin-page .admin-modal__actions .admin-swap-cancel-button {
    background: var(--gradient-primary-action) !important;
    background-image: var(--gradient-primary-action) !important;
    border: 0 !important;
    border-radius: 12px !important;
    color: #fff !important;
    font: inherit;
    font-weight: 700;
}

.admin-page .admin-modal__actions .admin-swap-cancel-button:hover {
    background: var(--gradient-primary-action-hover) !important;
    background-image: var(--gradient-primary-action-hover) !important;
    border-color: transparent !important;
    color: #fff !important;
}

.admin-swap-card {
    border-color: var(--color-gold-border) !important;
    border-radius: 14px;
}

.admin-swap-active-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    border: 1px solid var(--color-gold-border);
    border-radius: 14px;
    padding: 14px 16px;
    background: #fffdf8;
}

.admin-swap-confirm-card {
    border: 1px solid var(--color-gold-border);
    border-radius: 14px;
    padding: 14px 16px;
    background: #fffdf8;
}

.admin-swap-confirm-card p { margin: 0; }

@media (max-width: 520px) {
    .admin-swap-active-card { align-items: flex-start; flex-direction: column; }
}

@media (max-width: 520px) {
    .admin-modal__actions {
        flex-direction: column-reverse;
        gap: 10px;
    }

    .admin-modal__actions button {
        width: 100%;
        min-width: 0;
    }
}

.admin-modal__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 22px;
}

.admin-modal__item {
    padding: 14px;
    border-radius: 14px;
    background: #faf6f7;
}

.admin-modal__item span {
    display: block;
    margin-bottom: 5px;
    color: #80666e;
    font-size: 0.78rem;
}

.admin-modal__item strong,
.admin-modal__item a {
    color: #312428;
    text-decoration: none;
    overflow-wrap: anywhere;
}

.admin-reschedule {
    padding-top: 20px;
    border-top: 1px solid #eee4e7;
}

.admin-reschedule h3 {
    margin: 0 0 6px;
}

.admin-reschedule > p {
    margin: 0 0 16px;
    color: #80666e;
    font-size: 0.9rem;
}

.admin-reschedule__fields {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

.admin-reschedule__fields label {
    display: grid;
    gap: 7px;
    font-weight: 750;
    font-size: 0.88rem;
}

.admin-reschedule__fields input,
.admin-reschedule__fields select {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #d8c7cc;
    border-radius: 11px;
    padding: 12px;
    background: #fff;
    color: #312428;
    font: inherit;
}

.admin-reschedule__message {
    margin: 13px 0 0;
    padding: 11px 12px;
    border-radius: 11px;
    background: #fff0f1;
    color: #a02f3d;
    font-size: 0.88rem;
}

.admin-reschedule__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 16px;
}

.admin-reschedule__save {
    border: 0;
    border-radius: 11px;
    padding: 11px 15px;
    background: #6d3445;
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}

.admin-reschedule__save:disabled {
    opacity: 0.6;
    cursor: wait;
}

.admin-modal__whatsapp {
    display: inline-flex;
    margin-top: 16px;
    border-radius: 11px;
    padding: 11px 14px;
    background: #1f9d59;
    color: #fff;
    text-decoration: none;
    font-weight: 800;
}

@media (max-width: 560px) {
    .admin-modal__grid,
    .admin-reschedule__fields {
        grid-template-columns: 1fr;
    }

    .admin-modal__header,
    .admin-modal__body {
        padding-left: 17px;
        padding-right: 17px;
    }
}


.admin-block-manager {
    margin-bottom: 18px;
    padding: 18px;
    border: 1px solid rgba(125, 78, 91, 0.13);
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 12px 35px rgba(83, 48, 58, 0.06);
}

.admin-block-manager__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    margin-bottom: 14px;
}

.admin-block-manager__header h2 {
    margin: 0;
    font-size: 1.08rem;
}

.admin-block-manager__header p {
    margin: 5px 0 0;
    color: #80666e;
    font-size: 0.88rem;
}

.admin-block-form {
    display: grid;
    grid-template-columns: 1.2fr 1fr 1fr 1.6fr auto;
    gap: 10px;
    align-items: end;
}

.admin-block-form label {
    display: grid;
    gap: 7px;
    font-weight: 750;
    font-size: 0.84rem;
}

.admin-block-form input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #d8c7cc;
    border-radius: 11px;
    padding: 11px 12px;
    font: inherit;
}

.admin-block-form button {
    border: 0;
    border-radius: 11px;
    padding: 11px 14px;
    background: #6d3445;
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}

.admin-block-form button:disabled {
    opacity: 0.6;
    cursor: wait;
}

.admin-block-list {
    display: grid;
    gap: 9px;
    margin-top: 14px;
}

.admin-block-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 12px 13px;
    border-radius: 12px;
    background: #f8f1f3;
}

.admin-block-item strong,
.admin-block-item span {
    display: block;
}

.admin-block-item span {
    margin-top: 3px;
    color: #80666e;
    font-size: 0.82rem;
}

.admin-block-item button {
    border: 0;
    border-radius: 9px;
    padding: 8px 10px;
    background: #a23f4d;
    color: #fff;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 800;
    cursor: pointer;
}

.admin-agenda__block {
    position: absolute;
    left: 12px;
    right: 12px;
    z-index: 1;
    box-sizing: border-box;
    min-height: 46px;
    padding: 10px 12px;
    border: 1px dashed #95858a;
    border-left: 5px solid #6b6265;
    border-radius: 12px;
    background:
        repeating-linear-gradient(
            -45deg,
            #ece8e9,
            #ece8e9 9px,
            #f5f2f3 9px,
            #f5f2f3 18px
        );
    color: #51484b;
    overflow: hidden;
}

.admin-agenda__block strong {
    display: block;
    font-size: 0.9rem;
}

.admin-agenda__block span {
    display: block;
    margin-top: 4px;
    font-size: 0.78rem;
}

.admin-block-error {
    margin: 12px 0 0;
    padding: 11px 12px;
    border-radius: 11px;
    background: #fff0f1;
    color: #a02f3d;
    font-size: 0.88rem;
}

@media (max-width: 950px) {
    .admin-block-form {
        grid-template-columns: 1fr 1fr;
    }

    .admin-block-form button {
        grid-column: 1 / -1;
    }
}

@media (max-width: 560px) {
    .admin-block-form {
        grid-template-columns: 1fr;
    }

    .admin-block-item {
        align-items: flex-start;
        flex-direction: column;
    }
}


.admin-new-appointment {
    margin-bottom: 18px;
    padding: 18px;
    border: 1px solid rgba(125, 78, 91, 0.13);
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 12px 35px rgba(83, 48, 58, 0.06);
}

.admin-new-appointment__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    margin-bottom: 14px;
}

.admin-new-appointment__header h2 {
    margin: 0;
    font-size: 1.08rem;
}

.admin-new-appointment__header p {
    margin: 5px 0 0;
    color: #80666e;
    font-size: 0.88rem;
}

.admin-new-appointment__toggle {
    border: 0;
    border-radius: 11px;
    padding: 10px 14px;
    background: #6d3445;
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}

.admin-manual-form {
    display: grid;
    grid-template-columns: 1.2fr 1fr 1.3fr 1fr 1fr;
    gap: 11px;
    align-items: end;
}

.admin-manual-form label {
    display: grid;
    gap: 7px;
    font-weight: 750;
    font-size: 0.84rem;
}

.admin-manual-form input,
.admin-manual-form select {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #d8c7cc;
    border-radius: 11px;
    padding: 11px 12px;
    background: #fff;
    color: #312428;
    font: inherit;
}

.admin-manual-form__actions {
    display: flex;
    gap: 10px;
    align-items: center;
}

.admin-manual-form__save {
    border: 0;
    border-radius: 11px;
    padding: 11px 15px;
    background: #6d3445;
    color: #fff;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}

.admin-manual-form__save:disabled {
    opacity: 0.6;
    cursor: wait;
}

.admin-manual-form__cancel {
    border: 1px solid #ceb8be;
    border-radius: 11px;
    padding: 10px 14px;
    background: #fcf0f2;
    color: #6d3445;
    font: inherit;
    font-weight: 800;
    cursor: pointer;
}

.admin-manual-form__error,
.admin-manual-form__success {
    grid-column: 1 / -1;
    margin: 0;
    padding: 11px 12px;
    border-radius: 11px;
    font-size: 0.88rem;
}

.admin-manual-form__error {
    background: #fff0f1;
    color: #a02f3d;
}

.admin-manual-form__success {
    background: #eef9f2;
    color: #247145;
}

@media (max-width: 1050px) {
    .admin-manual-form {
        grid-template-columns: 1fr 1fr;
    }

    .admin-manual-form__actions {
        grid-column: 1 / -1;
    }
}

@media (max-width: 620px) {
    .admin-new-appointment__header {
        align-items: stretch;
        flex-direction: column;
    }

    .admin-manual-form {
        grid-template-columns: 1fr;
    }

    .admin-manual-form__actions {
        grid-column: auto;
        flex-direction: column;
        align-items: stretch;
    }
}


.admin-week {
    overflow-x: auto;
    padding-bottom: 8px;
}

.admin-week__grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(210px, 1fr));
    gap: 12px;
    min-width: 1510px;
}

.admin-week__day {
    min-height: 430px;
    border: 1px solid rgba(125, 78, 91, 0.14);
    border-radius: 18px;
    background: #fff;
    overflow: hidden;
    box-shadow: 0 10px 28px rgba(83, 48, 58, 0.05);
    transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.admin-week__day:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 34px rgba(83, 48, 58, 0.08);
}

.admin-week__day.is-today {
    border-color: #6d3445;
    box-shadow: 0 0 0 2px rgba(109, 52, 69, 0.12);
}

.admin-week__day.is-today .admin-week__day-header {
    background: linear-gradient(135deg, #6d3445, #9a5368);
}

.admin-week__day.is-today .admin-week__day-header span,
.admin-week__day.is-today .admin-week__day-header strong {
    color: #fff;
}

.admin-week__day-header {
    padding: 14px;
    border-bottom: 1px solid #eee4e7;
    background: #faf6f7;
}

.admin-week__day-header span,
.admin-week__day-header strong {
    display: block;
}

.admin-week__day-header span {
    color: #80666e;
    font-size: 0.78rem;
    font-weight: 800;
    text-transform: uppercase;
}

.admin-week__day-header strong {
    margin-top: 4px;
    color: #312428;
    font-size: 1.05rem;
}

.admin-week__content {
    display: grid;
    gap: 9px;
    padding: 11px;
}

.admin-week__appointment,
.admin-week__block {
    padding: 11px;
    border-radius: 12px;
}

.admin-week__appointment {
    border-left: 4px solid #6d3445;
    background: #f8eef1;
}

.admin-week__appointment.is-cancelled {
    border-left-color: #a79a9e;
    background: #f2eff0;
    opacity: 0.72;
}

.admin-week__block {
    border-left: 4px solid #6b6265;
    background:
        repeating-linear-gradient(
            -45deg,
            #ece8e9,
            #ece8e9 8px,
            #f5f2f3 8px,
            #f5f2f3 16px
        );
}

.admin-week__appointment strong,
.admin-week__block strong {
    display: block;
    color: #312428;
    font-size: 0.88rem;
}

.admin-week__appointment span,
.admin-week__block span {
    display: block;
    margin-top: 4px;
    color: #6f5c62;
    font-size: 0.76rem;
    line-height: 1.35;
}

.admin-week__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 9px;
}

.admin-week__actions button,
.admin-week__actions a {
    border: 0;
    border-radius: 8px;
    padding: 7px 8px;
    font: inherit;
    font-size: 0.72rem;
    font-weight: 800;
    cursor: pointer;
    text-decoration: none;
}

.admin-week__actions button {
    background: #6d3445;
    color: #fff;
}

.admin-week__actions a {
    background: #1f9d59;
    color: #fff;
}

.admin-week__empty {
    padding: 22px 10px;
    color: #9a858c;
    text-align: center;
    font-size: 0.82rem;
}

@media (max-width: 720px) {
    .admin-view-controls,
    .admin-date-navigation {
        align-items: stretch;
    }

    .admin-view-controls {
        flex-direction: column;
    }

    .admin-view-switch {
        display: grid;
        grid-template-columns: 1fr 1fr;
    }

    .admin-date-navigation {
        display: grid;
        grid-template-columns: auto 1fr auto;
    }

    .admin-date-navigation .admin-today-button {
        grid-column: 1 / -1;
    }

    .admin-selected-date {
        min-width: 0;
        align-self: center;
    }

    .admin-agenda {
        grid-template-columns: 58px minmax(0, 1fr);
    }

    .admin-agenda__hour-label {
        padding-right: 7px;
    }

    .admin-agenda__appointment {
        left: 7px;
        right: 7px;
        padding: 9px;
    }
}

@media (max-width: 520px) {
    .admin-panel {
        width: min(100% - 20px, 1180px);
        padding-top: 16px;
    }

    .admin-header {
        align-items: flex-start;
    }

    .admin-login__card {
        padding: 25px 20px;
    }

    .admin-appointment__details {
        grid-template-columns: 1fr;
    }

    .admin-appointment__top {
        flex-direction: column;
    }
}
`,li=[{view:`agenda`,label:`Agenda`,title:`Agendamentos`,icon:$.jsxs($.Fragment,{children:[$.jsx(`rect`,{x:`3.5`,y:`5`,width:`17`,height:`15`,rx:`3`}),$.jsx(`path`,{d:`M8 3v4M16 3v4M3.5 10h17`})]})},{view:`new`,label:`Novo`,title:`Novo agendamento`,icon:$.jsxs($.Fragment,{children:[$.jsx(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),$.jsx(`path`,{d:`M12 8v8M8 12h8`})]})},{view:`clients`,label:`Clientes`,title:`Clientes`,icon:$.jsxs($.Fragment,{children:[$.jsx(`circle`,{cx:`12`,cy:`8`,r:`3.8`}),$.jsx(`path`,{d:`M5 20c1-4.5 13-4.5 14 0`})]})},{view:`finance`,label:`Financeiro`,title:`Financeiro`,icon:$.jsxs($.Fragment,{children:[$.jsx(`rect`,{x:`3.5`,y:`6`,width:`17`,height:`12`,rx:`3`}),$.jsx(`circle`,{cx:`12`,cy:`12`,r:`2.8`})]})},{view:`schedule`,label:`Horários`,title:`Configuração de horários`,icon:$.jsxs($.Fragment,{children:[$.jsx(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),$.jsx(`path`,{d:`M12 7v5l3 2`})]})},{view:`blocks`,label:`Bloqueios`,title:`Bloquear horários`,icon:$.jsxs($.Fragment,{children:[$.jsx(`circle`,{cx:`12`,cy:`12`,r:`8.5`}),$.jsx(`path`,{d:`M6 6l12 12`})]})},{view:`waiting`,label:`Espera`,title:`Lista de espera`,icon:$.jsx(`path`,{d:`M7 3h10M7 21h10M8 3c0 6 8 6 8 9s-8 3-8 9M16 3c0 6-8 6-8 9s8 3 8 9`})},{view:`settings`,label:`Serviços`,title:`Configuração de serviços`,icon:$.jsxs($.Fragment,{children:[$.jsx(`path`,{d:`M5 7h14M5 17h14`}),$.jsx(`circle`,{cx:`9`,cy:`7`,r:`2.4`}),$.jsx(`circle`,{cx:`15`,cy:`17`,r:`2.4`})]})}];function ui({admin:e}){let{adminNotificationsTriggerRef:t,adminPushState:n,adminView:r,handleLogout:i,isUpdatingAdminPush:a,openAdminDashboardView:o,openAdminNotifications:s}=e;return $.jsxs(`section`,{className:`admin-dashboard-shell`,"aria-label":`Painel e navegação administrativa`,children:[$.jsxs(`header`,{className:`admin-header`,children:[$.jsxs(`div`,{children:[$.jsx(`h1`,{children:`Painel da Mirian`}),$.jsx(`p`,{children:`Gerencie os agendamentos recebidos pelo site.`})]}),$.jsxs(`div`,{className:`admin-header__actions`,children:[$.jsx(`button`,{className:`admin-secondary-button`,type:`button`,onClick:()=>document.querySelector(`.mirian-ai-launcher`)?.click(),children:`Mirian IA`}),$.jsx(`div`,{className:`admin-push-control`,children:$.jsx(`button`,{ref:t,className:`admin-secondary-button admin-push-button${n===`enabled`?` is-push-enabled`:``}`,type:`button`,onClick:()=>{o(`notifications`),s()},"aria-label":`Abrir Central de Notificações`,title:n===`enabled`?`Notificações ADM ativadas — abrir Central de Notificações`:`Abrir Central de Notificações`,"aria-busy":n===`loading`||a,"aria-current":r===`notifications`?`page`:void 0,children:n===`loading`?`…`:n===`blocked`||n===`unsupported`||n===`configuration-error`?`🔕`:`🔔`})}),$.jsx(`button`,{className:`admin-secondary-button`,type:`button`,onClick:i,children:`Sair`})]})]}),$.jsx(`nav`,{className:`admin-dashboard-cards admin-dashboard-nav`,"aria-label":`Navegação do painel administrativo`,children:li.map(({view:e,label:t,title:n,icon:i})=>$.jsxs(`button`,{className:`admin-dashboard-card${r===e?` is-active`:``}`,type:`button`,"aria-label":n,onClick:()=>o(e),children:[$.jsx(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:i}),$.jsx(`strong`,{children:t})]},e))})]})}function di({name:e,phone:t,email:n,onChange:r,hideChange:i=!1,disabled:a=!1}){return $.jsxs(`div`,{className:`admin-selected-client`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Cliente selecionada`}),$.jsx(`strong`,{children:e}),$.jsxs(`small`,{children:[$.jsx(nn,{phone:t}),n?` • ${n}`:``]})]}),$.jsx(`button`,{type:`button`,hidden:i,disabled:a,onClick:r,children:`Trocar`})]})}function ea({profiles:e,services:t,onBook:n,onGetAvailableTimes:r}){let[i,a]=R.useState([]),[o,s]=R.useState([]),[c,l]=R.useState(null),[u,d]=R.useState(``),[f,p]=R.useState(``),[m,h]=R.useState(``),[g,v]=R.useState([]),[y,b]=R.useState(null),[x,S]=R.useState([]),[w,E]=R.useState(!1),[D,O]=R.useState(()=>new Date(new Date().getFullYear(),new Date().getMonth(),1)),[j,M]=R.useState(``),[te,P]=R.useState(!1),[F,I]=R.useState(!1),[ne,z]=R.useState(null),[B,re]=R.useState(null),[V,H]=R.useState(null),[U,W]=R.useState(null),[G,ie]=R.useState(``),[ae,oe]=R.useState(()=>new Date(new Date().getFullYear(),new Date().getMonth(),1)),[se,K]=R.useState([]),[ce,le]=R.useState(``),[q,J]=R.useState(!1),Y=R.useCallback(async()=>{let{data:e,error:t}=await L.rpc(`admin_list_waitlist_requests`,{p_include_history:!1});t?M(`Não foi possível carregar a lista de espera.`):(a(e??[]),M(``));let{data:n,error:r}=await L.rpc(`admin_list_waitlist_matches`);s(r?[]:n??[])},[]);R.useEffect(()=>{Y();let e=window.setInterval(()=>{document.visibilityState===`visible`&&Y()},3e4);return()=>window.clearInterval(e)},[Y]),R.useEffect(()=>{let e=L.channel(`shared-waitlist-agenda`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`appointments`},()=>void Y()).subscribe();return()=>{L.removeChannel(e)}},[Y]);let X=R.useMemo(()=>new Map(e.map(e=>[e.id,e])),[e]),ue=R.useMemo(()=>{let t=u.trim().toLocaleLowerCase(`pt-BR`),n=u.replace(/\D/g,``);return t?e.filter(e=>e.full_name.toLocaleLowerCase(`pt-BR`).includes(t)||!!n&&e.phone.replace(/\D/g,``).includes(n)).slice(0,8):[]},[u,e]),Z=i.filter(e=>e.status===`active`),Q=_(new Date),de=C(m),et=Array.from({length:new Date(D.getFullYear(),D.getMonth()+1,0).getDate()},(e,t)=>_(new Date(D.getFullYear(),D.getMonth(),t+1)));function tt(e){l({id:e.id,name:e.full_name,phone:e.phone,email:e.email}),d(e.full_name),M(``)}function nt(){l(null),d(``),p(``),h(``),v([]),M(``)}async function rt(){if(!c?.id||!f||!m||!g.length){M(`Selecione a cliente, o serviço, a semana e os horários.`);return}P(!0),M(``);let{error:e}=await L.rpc(`admin_create_waitlist_request`,{p_client_id:c.id,p_service_id:Number(f),p_selected_date:m,p_preferred_times:g});e?M(e.code===`23505`?`Esta cliente já está na lista para esse serviço nesta semana.`:e.code===`22023`?e.message:`Não foi possível adicionar à lista de espera.`):(nt(),I(!1),await Y()),P(!1)}async function it(e){E(!0);let{error:t}=await L.rpc(`admin_set_waitlist_times`,{p_request_id:e.id,p_preferred_times:x});t?M(`Não foi possível salvar os horários.`):(b(null),await Y()),E(!1)}async function at(e){re(e);let{error:t}=await L.rpc(`admin_cancel_waitlist_request`,{p_request_id:e});t?M(`Não foi possível remover a solicitação da lista.`):(z(null),await Y()),re(null)}async function ot(e,t,n){if(!t)return;W(e.id);let i=n?.slot_date??e.selected_date;ie(i);let a=new Date(`${i}T12:00:00`);oe(new Date(a.getFullYear(),a.getMonth(),1)),le(``),M(``),J(!0);let o=await r(t,e.service_name_snapshot,i);K(o);let s=n?.slot_time.slice(0,5);s&&o.includes(s)&&le(s),J(!1)}async function st(e,t,n){t&&(ie(n),le(``),J(!0),K(await r(t,e.service_name_snapshot,n)),J(!1))}async function ct(e,t){if(!t||!G||!ce)return;H(e.id),M(``);let r=await n(t,e.service_name_snapshot,G,ce);if(r){M(r),H(null);return}let{error:i}=await L.rpc(`admin_cancel_waitlist_request`,{p_request_id:e.id});i&&i.code!==`P0002`?M(`O agendamento foi criado, mas não foi possível retirar a solicitação da lista.`):(W(null),await Y()),H(null)}function lt(e){let t=C(e),n=e=>new Date(`${e}T12:00:00`).toLocaleDateString(`pt-BR`,{day:`2-digit`,month:`2-digit`});return`Semana de ${n(t[0])} a ${n(t[6])}`}return $.jsxs(`div`,{className:`admin-waiting-list admin-waiting-list--redesigned`,children:[$.jsxs(`div`,{className:`admin-waiting-list__toolbar`,children:[$.jsxs(`div`,{children:[$.jsx(`h3`,{children:`Lista de espera`}),$.jsx(`p`,{children:`Gerencie as preferências e agende clientes quando surgir um horário.`})]}),$.jsx(`button`,{type:`button`,className:`admin-waiting-list__add-button`,"aria-expanded":F,onClick:()=>{I(e=>!e),M(``)},children:F?`× Fechar`:`+ Adicionar à lista`})]}),F&&$.jsxs(`section`,{className:`admin-waiting-list__form-card`,"aria-label":`Adicionar cliente à lista de espera`,children:[$.jsxs(`div`,{className:`admin-waiting-list__form-heading`,children:[$.jsx(`h4`,{children:`Adicionar à lista de espera`}),$.jsx(`p`,{children:`Escolha a cliente, o serviço, a semana e os horários em que ela pode.`})]}),$.jsxs(`div`,{className:`admin-waiting-list__form-grid`,children:[$.jsx(`div`,{className:`admin-waiting-list__client-field`,children:c?$.jsx(di,{name:c.name,phone:c.phone,email:c.email,onChange:()=>{l(null),d(``)}}):$.jsxs(`div`,{className:`admin-client-picker`,children:[$.jsx(`label`,{htmlFor:`shared-waitlist-client-input`,children:`Cliente`}),$.jsx(`input`,{id:`shared-waitlist-client-input`,value:u,placeholder:`Buscar nome ou telefone`,onChange:e=>{d(e.target.value),l(null)}}),ue.length>0&&$.jsx(`div`,{className:`admin-client-picker__results`,role:`listbox`,children:ue.map(e=>$.jsxs(`button`,{type:`button`,role:`option`,onPointerDown:t=>{t.preventDefault(),tt(e)},onClick:()=>tt(e),children:[$.jsx(`span`,{className:`admin-client-picker__avatar`,children:e.full_name.split(/\s+/).slice(0,2).map(e=>e[0]).join(``).toUpperCase()}),$.jsxs(`span`,{children:[$.jsx(`strong`,{children:e.full_name}),$.jsxs(`small`,{children:[e.phone,e.email?` • ${e.email}`:``]})]})]},e.id))})]})}),$.jsx(`div`,{className:`admin-waiting-list__service-field`,children:$.jsx(ee,{variant:`minimal`,label:`Serviço desejado`,services:t,value:f,onChange:p})})]}),$.jsxs(`div`,{className:`admin-waiting-list__calendar-card`,children:[$.jsxs(`div`,{className:`admin-waiting-list__calendar-heading`,children:[$.jsx(`strong`,{children:`Semana desejada`}),$.jsx(`span`,{children:m?lt(m):`Toque em um dia da semana`})]}),$.jsxs(`div`,{className:`admin-manual-month-calendar admin-month-calendar--same-size`,children:[$.jsxs(`div`,{className:`admin-manual-month-calendar__header`,children:[$.jsx(`button`,{type:`button`,"aria-label":`Mês anterior`,onClick:()=>O(new Date(D.getFullYear(),D.getMonth()-1,1)),children:`‹`}),$.jsx(`strong`,{children:D.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,"aria-label":`Próximo mês`,onClick:()=>O(new Date(D.getFullYear(),D.getMonth()+1,1)),children:`›`})]}),$.jsx(`div`,{className:`admin-manual-month-calendar__weekdays`,children:[`DOM`,`SEG`,`TER`,`QUA`,`QUI`,`SEX`,`SÁB`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsxs(`div`,{className:`admin-manual-month-calendar__grid`,children:[Array.from({length:D.getDay()},(e,t)=>$.jsx(`span`,{className:`is-empty`},`empty-${t}`)),et.map(e=>{let t=T(e),n=e<Q,r=m===e,i=de.includes(e);return $.jsx(`button`,{type:`button`,disabled:n||t,"aria-pressed":r,className:[r?`is-selected`:``,i&&!n&&!t?`is-week`:``,n?`is-past`:``,t?`is-blocked`:``].filter(Boolean).join(` `),onClick:()=>{h(e),v(t=>k(t,e,Q)),M(``)},children:new Date(`${e}T12:00:00`).getDate()},e)})]})]})]}),$.jsx(A,{date:m,today:Q,value:g,onChange:e=>{v(e),M(``)}}),j&&$.jsx(`p`,{className:`admin-waiting-list__error`,role:`alert`,children:j}),$.jsxs(`div`,{className:`admin-waiting-list__form-actions`,children:[$.jsx(`button`,{type:`button`,disabled:te,onClick:()=>{nt(),I(!1)},children:`Cancelar`}),$.jsx(`button`,{type:`button`,disabled:te||!c||!f||!m||!g.length,onClick:()=>void rt(),children:te?`Salvando...`:`Adicionar à lista`})]})]}),$.jsxs(`section`,{className:`admin-waiting-list__requests`,children:[$.jsxs(`div`,{className:`admin-waiting-list__requests-header`,children:[$.jsx(`h4`,{children:`Solicitações`}),$.jsxs(`span`,{children:[Z.length,` aguardando`]})]}),j&&!F&&$.jsx(`p`,{className:`admin-waiting-list__error`,role:`alert`,children:j}),Z.length===0?$.jsx(`p`,{className:`admin-waiting-list__empty`,children:`Nenhuma cliente aguardando no momento.`}):$.jsx(`div`,{className:`admin-waiting-list__entries`,children:Z.map(e=>{let t=X.get(e.client_id),n=o.filter(t=>t.request_id===e.id);return $.jsxs(`article`,{className:`admin-waiting-list__request`,children:[$.jsxs(`div`,{className:`admin-waiting-list__request-heading`,children:[$.jsx(`h5`,{children:t?.full_name??`Cliente`}),$.jsx(`span`,{className:`admin-waiting-list__status`,children:`Aguardando`})]}),$.jsx(`strong`,{className:`admin-waiting-list__service`,children:e.service_name_snapshot}),$.jsxs(`div`,{className:`admin-waiting-list__preferences`,children:[$.jsx(`span`,{children:lt(e.selected_date)}),$.jsx(`span`,{children:e.preferred_times?.length?`Pode às ${N(e.preferred_times)}`:`Horário não informado`})]}),y===e.id?$.jsxs(`div`,{className:`admin-waiting-list__invite-flow`,children:[$.jsx(A,{date:e.selected_date,today:Q,value:x,onChange:S}),$.jsxs(`div`,{className:`admin-waiting-list__invite-actions`,children:[$.jsx(`button`,{type:`button`,disabled:w,onClick:()=>b(null),children:`Cancelar`}),$.jsx(`button`,{type:`button`,disabled:w||!x.length,onClick:()=>void it(e),children:w?`Salvando...`:`Salvar horários`})]})]}):t&&U!==e.id&&$.jsxs(`div`,{className:`admin-waiting-list__invite-times admin-waiting-list__matches`,children:[e.preferred_times?.length?$.jsxs($.Fragment,{children:[$.jsx(`strong`,{children:`Vagas no horário dela`}),n.length?n.map(n=>$.jsx(`button`,{type:`button`,onClick:()=>void ot(e,t,n),children:`${new Date(`${n.slot_date}T12:00:00`).toLocaleDateString(`pt-BR`,{weekday:`short`,day:`2-digit`,month:`2-digit`})} às ${n.slot_time.slice(0,5)}`},`${n.slot_date}-${n.slot_time}`)):$.jsx(`span`,{children:`Nenhuma por enquanto.`})]}):$.jsx(`span`,{children:`Informe os horários para receber avisos desta cliente.`}),$.jsx(`button`,{type:`button`,className:`admin-waiting-list__edit-times`,onClick:()=>{S(k((e.preferred_times??[]).map(e=>e.slice(0,5)),e.selected_date,Q)),b(e.id)},children:e.preferred_times?.length?`Mudar horários`:`Informar horários`})]}),U===e.id&&t&&$.jsxs(`div`,{className:`admin-waiting-list__invite-flow`,children:[$.jsxs(`div`,{className:`admin-waiting-list__calendar-heading`,children:[$.jsx(`strong`,{children:`Escolha o dia`}),$.jsx(`span`,{children:G?function(e){return new Date(`${e}T12:00:00`).toLocaleDateString(`pt-BR`,{weekday:`long`,day:`2-digit`,month:`2-digit`,year:`numeric`})}(G):`Selecione uma data`})]}),$.jsxs(`div`,{className:`admin-manual-month-calendar admin-month-calendar--same-size`,children:[$.jsxs(`div`,{className:`admin-manual-month-calendar__header`,children:[$.jsx(`button`,{type:`button`,"aria-label":`Mês anterior`,onClick:()=>oe(e=>new Date(e.getFullYear(),e.getMonth()-1,1)),children:`‹`}),$.jsx(`strong`,{children:ae.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,"aria-label":`Próximo mês`,onClick:()=>oe(e=>new Date(e.getFullYear(),e.getMonth()+1,1)),children:`›`})]}),$.jsx(`div`,{className:`admin-manual-month-calendar__weekdays`,children:[`DOM`,`SEG`,`TER`,`QUA`,`QUI`,`SEX`,`SÁB`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsxs(`div`,{className:`admin-manual-month-calendar__grid`,children:[Array.from({length:ae.getDay()},(e,t)=>$.jsx(`span`,{className:`is-empty`},`invite-empty-${t}`)),Array.from({length:new Date(ae.getFullYear(),ae.getMonth()+1,0).getDate()},(n,r)=>{let i=_(new Date(ae.getFullYear(),ae.getMonth(),r+1)),a=i<Q,o=T(i),s=G===i;return $.jsx(`button`,{type:`button`,disabled:a||o,"aria-pressed":s,className:[s?`is-selected`:``,a?`is-past`:``,o?`is-blocked`:``].filter(Boolean).join(` `),onClick:()=>void st(e,t,i),children:r+1},i)})]})]}),$.jsxs(`div`,{className:`admin-waiting-list__invite-times`,children:[$.jsx(`strong`,{children:`Horários disponíveis`}),q?$.jsx(`span`,{children:`Buscando horários...`}):se.length?se.map(e=>$.jsx(`button`,{type:`button`,className:ce===e?`is-selected`:``,onClick:()=>le(e),children:e},e)):$.jsx(`span`,{children:`Não há horários disponíveis nessa data.`})]}),$.jsxs(`div`,{className:`admin-waiting-list__invite-actions`,children:[$.jsx(`button`,{type:`button`,disabled:V===e.id,onClick:()=>W(null),children:`Cancelar`}),$.jsx(`button`,{type:`button`,disabled:V===e.id||!ce||!G,onClick:()=>void ct(e,t),children:V===e.id?`Agendando...`:`Confirmar agendamento`})]})]}),ne===e.id?$.jsxs(`div`,{className:`admin-waiting-list__confirm`,children:[$.jsx(`p`,{children:`Remover esta solicitação da lista de espera?`}),$.jsxs(`div`,{children:[$.jsx(`button`,{type:`button`,disabled:B===e.id,onClick:()=>z(null),children:`Cancelar`}),$.jsx(`button`,{type:`button`,disabled:B===e.id,onClick:()=>void at(e.id),children:B===e.id?`Removendo...`:`Confirmar remoção`})]})]}):$.jsxs(`div`,{className:`admin-waiting-list__request-actions`,children:[$.jsx(`button`,{type:`button`,disabled:V===e.id,onClick:()=>U===e.id?W(null):void ot(e,t),children:U===e.id?`Fechar agendamento`:`Agendar`}),$.jsx(`button`,{type:`button`,onClick:()=>z(e.id),children:`Remover`})]})]},e.id)})})]})]})}function ta({onPick:e}){let[t,n]=R.useState(null),[r,i]=R.useState(!1);if(R.useEffect(()=>{let e=!0,t=()=>L.rpc(`admin_list_free_slots`).then(({data:t,error:r})=>{e&&(i(!!r),r||n(t??[]))});t();let r=L.channel(`admin-free-slots`);for(let e of[`appointments`,`schedule_blocks`,`schedule_time_overrides`])r.on(`postgres_changes`,{event:`*`,schema:`public`,table:e},()=>void t());return r.subscribe(),()=>{e=!1,L.removeChannel(r)}},[]),r)return $.jsx(`p`,{role:`alert`,children:`Não foi possível carregar os horários livres.`});if(!t)return $.jsx(`p`,{children:`Carregando horários...`});let a=_(new Date),o=[...new Set([a,...t.map(e=>e.slot_date)])].sort();return $.jsx($.Fragment,{children:o.map(n=>{let r=t.filter(e=>e.slot_date===n),i=new Date(`${n}T12:00:00`).toLocaleDateString(`pt-BR`,{weekday:`long`,day:`2-digit`,month:`2-digit`});return $.jsxs(`div`,{className:`notification-card__notice`,children:[$.jsx(`strong`,{children:n===a?`Hoje`:i}),r.length?$.jsx(`div`,{className:`free-slots`,children:r.map(t=>$.jsx(`button`,{type:`button`,onClick:()=>e(t.slot_time.slice(0,5),n),children:t.slot_time.slice(0,5)},t.slot_time))}):$.jsx(`small`,{children:`Nenhum horário livre.`})]},n)})})}function na(e,t){if(e.nextAppointment||!e.lastAppointment)return null;let[n,r,i]=e.lastAppointment.appointment_date.split(`-`).map(Number),a=Math.round((Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())-Date.UTC(n,r-1,i))/864e5);return Number.isFinite(a)?a:null}function ra(e,t){if(e.nextAppointment)return null;let n=e.name.trim().split(/\s+/)[0],r=null;if(e.lastAppointment){let[i,a,o]=e.lastAppointment.appointment_date.split(`-`).map(Number),s=new Date(i,a-1,o),c=na(e,t);c!==null&&c>=30&&(r=`Oi, ${n}! Tudo bem? Estou sentindo sua falta e com saudade de te atender 😊

Seu último agendamento de manutenção foi no dia ${s.toLocaleDateString(`pt-BR`,{day:`numeric`,month:`long`})}. Já faz ${c} dias desde então! Vamos realizar um novo agendamento para mantermos suas unhas lindas e impecáveis?

Vai ser um prazer te atender novamente! Você pode escolher o melhor dia e horário pelo nosso site: https://agendamentosmiriansilva.com.br/`)}else e.appointments.find(e=>e.status===`cancelled`)?r=`Oi, ${n}! Tudo bem? 😊

Vi que seu primeiro agendamento de manutenção acabou sendo cancelado e não chegamos a nos conhecer. Quando for um bom momento para você, vou adorar te receber e cuidar das suas unhas.

Você pode escolher o melhor dia e horário pelo nosso site: https://agendamentosmiriansilva.com.br/`:e.appointments.length===0&&(r=`Oi, ${n}! Tudo bem? 😊

Vi que você se cadastrou no site, mas ainda não fez seu primeiro agendamento de manutenção. Quando quiser, será um prazer te receber e cuidar das suas unhas.

Você pode escolher o melhor dia e horário pelo nosso site: https://agendamentosmiriansilva.com.br/`);if(!r)return null;let i=ce(e.phone);return i.length>=12?`https://wa.me/${i}?text=${encodeURIComponent(r)}`:null}function ia({clients:e,today:t}){let n=e.map(e=>({client:e,days:na(e,t)})).filter(e=>e.days!==null&&e.days>=30).sort((e,t)=>e.days-t.days||e.client.name.localeCompare(t.client.name,`pt-BR`));return n.length?$.jsx($.Fragment,{children:n.map(({client:e,days:n})=>{let r=ra(e,t);return $.jsxs(`div`,{className:`notification-card__notice notification-card__client`,children:[$.jsxs(`div`,{children:[$.jsx(`strong`,{children:e.name}),$.jsxs(`small`,{children:[`Último atendimento há `,n,` dias`]})]}),r&&$.jsx(`a`,{href:r,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Abrir WhatsApp de ${e.name} com mensagem de manutenção`,children:`WhatsApp`})]},e.key)})}):$.jsx(`p`,{children:`Nenhuma cliente há 30 dias sem agendar.`})}function aa({admin:e}){let{adminClientProfiles:t,adminNow:n,adminPushMessage:r,adminPushState:i,adminReferrals:a,adminReferralsError:o,adminServices:s,clients:c,getWaitlistAvailableTimes:l,inviteWaitlistClient:u,isLoadingAdminReferrals:d,isUpdatingAdminPush:f,openNewAppointmentFromAvailableTime:p,toggleAdminPush:m}=e,h=Object.values(a.reduce((e,t)=>{let n=e[t.referrer_id]??{name:t.referrer_name,items:[]};return n.items.push(t),e[t.referrer_id]=n,e},{}));return $.jsxs(`section`,{className:`admin-content-section admin-notifications-page`,"aria-labelledby":`admin-notifications-title`,children:[$.jsx(`h2`,{id:`admin-notifications-title`,children:`Notificações`}),$.jsxs(`div`,{className:`client-notification-push-control`,children:[$.jsxs(`div`,{className:`client-notification-push-control__copy`,children:[$.jsx(`strong`,{children:`Ativar notificações`}),$.jsx(`span`,{children:i===`enabled`?`Notificações ativadas`:i===`loading`?`Verificando status...`:i===`blocked`?`Permissão de notificações bloqueada no navegador`:i===`unsupported`?`Este navegador não oferece suporte a Web Push`:i===`configuration-error`?`Configuração Web Push indisponível`:i===`error`?`Não foi possível confirmar o status`:`Notificações desativadas`})]}),$.jsx(`button`,{type:`button`,role:`switch`,"aria-checked":i===`enabled`,"aria-label":i===`enabled`?`Desativar notificações ADM`:`Ativar notificações ADM`,className:`client-notification-push-toggle${i===`enabled`?` is-active`:``}`,disabled:f||i===`loading`||i===`unsupported`||i===`configuration-error`||i===`blocked`,onClick:()=>void m()})]}),r&&$.jsx(`p`,{className:`admin-notifications-message`,role:`status`,children:r}),i===`error`&&$.jsx(`button`,{className:`admin-notifications-retry`,type:`button`,disabled:f,onClick:()=>void m(),children:`Tentar verificar novamente`}),$.jsx(w,{title:`Indicações`,children:d?$.jsx(`p`,{children:`Carregando indicações...`}):o?$.jsx(`p`,{role:`alert`,children:o}):h.length?h.map(e=>$.jsxs(`div`,{className:`referral-state-card__group`,children:[$.jsx(`strong`,{children:e.name}),e.items.map(e=>$.jsxs(`article`,{className:`referral-state-card__item`,children:[$.jsx(`span`,{children:e.referred_name}),$.jsx(`span`,{className:`referral-state-badge referral-state-badge--${e.referral_status.toLowerCase()}`,children:e.referral_status}),e.referral_status===`REALIZADA`&&(e.reward_id?$.jsxs(`small`,{children:[`Desconto de `,e.discount_percent??30,`% `,e.reward_status===`reserved`?`reservado`:`disponível`]}):$.jsx(`small`,{children:`Atendimento concluído; benefício pendente de regularização.`}))]},e.referral_id))]},e.name)):$.jsx(`p`,{children:`Nenhuma cliente possui indicação ativa no momento.`})}),$.jsx(w,{title:`Lista de espera`,children:$.jsx(ea,{profiles:t,services:s,onBook:u,onGetAvailableTimes:l})}),$.jsx(w,{title:`Clientes sem agendar`,children:$.jsx(ia,{clients:c,today:n})}),$.jsx(w,{title:`Horários livres`,children:$.jsx(ta,{onPick:p})})]})}function oa({admin:e}){let{adminView:t,agendaAvailableTimes:n,agendaCalendarMonth:r,agendaDate:i,agendaDateAppointmentCount:a,agendaPickerMonthLabel:o,agendaVisibleWeekDates:s,dailyAgendaEntries:c,getAgendaMonthCalendarCells:l,isLoading:u,moveAgendaPickerWeek:d,openAgendaMonthCalendar:f,openNewAppointmentFromAvailableTime:p,renderAdminAgendaClientRow:m,renderAdminAgendaEntry:h,renderBlockCard:g,selectAgendaPickerDate:v,setAgendaCalendarMonth:y,setAgendaDate:b,setAgendaWeekReferenceDate:x,setShowAgendaDatePicker:S,setShowAgendaMonthCalendar:C,showAgendaDatePicker:w,showAgendaMonthCalendar:T,weekDates:E,weeklyAgendaEntries:D}=e;return(t===`agenda`||t===`week`)&&$.jsxs(`section`,{className:`admin-top-agenda`,children:[$.jsxs(`div`,{className:`admin-top-agenda__header`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:t===`agenda`?`Atendimentos do dia`:`Atendimentos da semana`}),$.jsx(`strong`,{children:t===`agenda`?K(i):`${K(E[0])} até ${K(E[6])}`})]}),$.jsxs(`div`,{className:`admin-section-date-controls admin-section-date-controls--agenda`,children:[t===`week`&&$.jsx(`button`,{type:`button`,disabled:i<=_(new Date),onClick:()=>{let e=_(new Date),t=le(i,-7),n=t<e?e:t;b(n),x(n),S(!1),C(!0)},children:`←`}),$.jsxs(`div`,{className:`admin-agenda-date-picker${t===`agenda`?` is-inline`:``}`,children:[t===`week`&&$.jsxs(`button`,{type:`button`,className:`admin-agenda-date-picker__trigger${w?` is-open`:``}`,onClick:()=>S(e=>{let t=!e;return t&&(x(i),C(!0)),t}),children:[$.jsxs(`span`,{className:`admin-agenda-date-picker__trigger-text`,children:[$.jsx(`small`,{children:`Semana selecionada`}),$.jsx(`strong`,{children:`${K(E[0])} até ${K(E[6])}`})]}),$.jsx(`span`,{className:`admin-agenda-date-picker__chevron`,children:w?`⌃`:`⌄`})]}),(t===`agenda`||w)&&$.jsx(`div`,{className:`admin-agenda-date-picker__panel`,children:$.jsxs(`div`,{className:`admin-manual-week-picker`,children:[$.jsxs(`div`,{className:`admin-manual-week-picker__top`,children:[$.jsxs(`div`,{className:`admin-manual-week-picker__month`,children:[$.jsx(`strong`,{children:o}),$.jsx(`button`,{type:`button`,onClick:f,"aria-label":`Abrir calendário do mês`,children:`📅`})]}),$.jsxs(`div`,{className:`admin-manual-week-picker__navs`,children:[$.jsx(`button`,{type:`button`,onClick:()=>d(-1),"aria-label":`Semana anterior`,children:`‹`}),$.jsx(`button`,{type:`button`,onClick:()=>d(1),"aria-label":`Próxima semana`,children:`›`})]})]}),T&&$.jsxs(`div`,{className:`admin-manual-month-calendar admin-month-calendar--same-size`,children:[$.jsx(`h2`,{className:`admin-agenda-calendar-title`,children:`Calendário do mês`}),$.jsxs(`div`,{className:`admin-manual-month-calendar__header`,children:[$.jsx(`button`,{type:`button`,onClick:()=>y(e=>new Date(e.getFullYear(),e.getMonth()-1,1)),children:`‹`}),$.jsx(`strong`,{children:r.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,onClick:()=>y(e=>new Date(e.getFullYear(),e.getMonth()+1,1)),children:`›`})]}),$.jsx(`div`,{className:`admin-manual-month-calendar__weekdays`,children:[`DOM`,`SEG`,`TER`,`QUA`,`QUI`,`SEX`,`SÁB`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsx(`div`,{className:`admin-manual-month-calendar__grid`,children:l().map((e,t)=>{if(!e)return $.jsx(`span`,{className:`is-empty`},`agenda-empty-${t}`);let n=e<_(new Date);return $.jsxs(`button`,{type:`button`,className:`${i===e?`is-selected`:``}${n?` is-history`:``}`,onClick:()=>v(e),children:[$.jsx(`span`,{children:new Date(`${e}T12:00:00`).getDate()}),i===e&&$.jsxs(`small`,{children:[a,` `,a===1?`horário`:`horários`]})]},e)})})]}),$.jsx(`div`,{className:`admin-manual-week-days admin-manual-week-days--seven`,children:s.map(e=>{let t=new Date(`${e}T12:00:00`),n=e<_(new Date);return $.jsxs(`button`,{type:`button`,className:`admin-manual-week-day${i===e?` is-selected`:``}${n?` is-history`:``}`,onClick:()=>v(e),children:[$.jsx(`span`,{children:t.toLocaleDateString(`pt-BR`,{weekday:`short`}).replace(`.`,``)}),$.jsx(`strong`,{children:String(t.getDate()).padStart(2,`0`)})]},e)})})]})})]}),t===`week`&&$.jsx(`button`,{type:`button`,onClick:()=>{let e=le(i,7);b(e),x(e),S(!1),C(!0)},children:`→`}),$.jsx(`button`,{type:`button`,onClick:()=>{let e=new Date,n=_(e);b(n),x(n),y(new Date(e.getFullYear(),e.getMonth(),1)),S(t===`agenda`),C(!0)},children:`Hoje`})]})]}),t===`agenda`&&$.jsx(`div`,{className:`admin-top-agenda__header admin-available-times-panel`,children:$.jsxs(`div`,{style:{width:`100%`},children:[$.jsx(`span`,{children:`Horários disponíveis`}),$.jsxs(`strong`,{children:[n.length,` `,n.length===1?`horário`:`horários`]}),n.length?$.jsx(`div`,{className:`admin-manual-times`,children:n.map(e=>$.jsx(`button`,{type:`button`,"aria-label":`Criar novo agendamento às ${e}`,title:`Novo agendamento às ${e}`,onClick:()=>p(e),children:e},e))}):$.jsx(`div`,{className:`admin-empty admin-empty--top`,children:`Nenhum horário disponível nesta data.`})]})}),u?$.jsx(`div`,{className:`admin-loading`,children:`Carregando...`}):t===`agenda`?$.jsx(`div`,{className:`admin-card-list admin-agenda-day-list`,children:c.length?c.map(e=>e.kind===`block`?g(e.block):m(e.appointment)):$.jsx(`div`,{className:`admin-empty admin-empty--top`,children:`Nenhum agendamento ou bloqueio nesta data.`})}):$.jsx(`div`,{className:`admin-card-list`,children:D.length?D.map(h):$.jsx(`div`,{className:`admin-empty admin-empty--top`,children:`Nenhum agendamento ou compromisso bloqueado nesta semana.`})})]})}function sa({label:e,value:t,onChange:n,disabled:r=!1}){let[i,a]=R.useState(!1),[o,s]=R.useState(``),c=R.useRef(null),l=R.useRef(null);R.useEffect(()=>{if(!i)return;let e=e=>{c.current?.contains(e.target)||a(!1)},t=e=>{e.key===`Escape`&&(a(!1),l.current?.focus())};return document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`pointerdown`,e),document.removeEventListener(`keydown`,t)}},[i]);let u=o.length>2?`${o.slice(0,2)}:${o.slice(2)}`:o;function d(e){s(t=>t.length<4?`${t}${e}`:t)}return $.jsxs(`div`,{className:`personal-block-time-picker`,ref:c,children:[$.jsx(`span`,{className:`personal-block-time-picker__label`,children:e}),$.jsx(`button`,{ref:l,className:`personal-block-time-picker__trigger`,type:`button`,"aria-label":`${e}: ${t||`selecione o horário`}`,"aria-expanded":i,"aria-haspopup":`dialog`,disabled:r,onClick:()=>{s(``),a(e=>!e)},children:t||`--:--`}),i&&$.jsxs(`div`,{className:`personal-block-time-picker__menu`,role:`dialog`,"aria-label":`Digitar horário de ${e.toLowerCase()}`,children:[$.jsx(`strong`,{className:`personal-block-time-picker__prompt`,children:`Digite o horário`}),$.jsx(`output`,{className:`personal-block-time-picker__display`,"aria-live":`polite`,children:u?`${u}${o.length<4?`▏`:``}`:`HH:MM`}),$.jsxs(`div`,{className:`personal-block-time-picker__keypad`,"aria-label":`Teclado numérico`,children:[[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`].map(e=>$.jsx(`button`,{type:`button`,onClick:()=>d(e),children:e},e)),$.jsx(`button`,{type:`button`,className:`is-utility`,onClick:()=>s(``),children:`Limpar`}),$.jsx(`button`,{type:`button`,onClick:()=>d(`0`),children:`0`}),$.jsx(`button`,{type:`button`,className:`is-utility`,"aria-label":`Apagar último dígito`,onClick:()=>s(e=>e.slice(0,-1)),children:`⌫`})]}),$.jsx(`button`,{className:`personal-block-time-picker__apply`,type:`button`,disabled:o.length!==4||Number(o.slice(0,2))>23||Number(o.slice(2,4))>59,onClick:function(){if(o.length!==4)return;let e=Number(o.slice(0,2)),t=Number(o.slice(2,4));e>23||t>59||(n(`${o.slice(0,2)}:${o.slice(2,4)}`),a(!1),l.current?.focus())},children:`Usar horário`})]})]})}function ca({admin:e}){let{adminBlocks:t,blockCalendarMonth:n,blockDate:r,blockError:i,cancelPersonalBlockEdit:a,confirmAndDeleteScheduleBlock:o,editingPersonalBlockId:s,isCreatingPersonalBlock:c,isDeletingScheduleBlock:l,isSavingPersonalBlock:u,openPersonalBlockEditor:d,personalBlockEnd:f,personalBlockReason:p,personalBlockStart:m,removePendingScheduleBlock:h,savePersonalScheduleBlock:g,scheduleBlockPendingDelete:v,selectBlockDate:y,setBlockCalendarMonth:b,setBlockError:x,setEditingPersonalBlockId:S,setIsCreatingPersonalBlock:C,setPersonalBlockEnd:w,setPersonalBlockReason:T,setPersonalBlockStart:O,setScheduleBlockPendingDelete:k}=e;return $.jsx(`section`,{className:`admin-content-section`,children:$.jsx(`section`,{className:`admin-block-manager admin-block-manager--bottom admin-block-manager--calendar`,children:c?$.jsxs(`section`,{className:`admin-personal-block-page`,children:[$.jsx(`h2`,{children:s?`Editar bloqueio`:`Novo bloqueio personalizado`}),$.jsx(`p`,{children:`Bloqueie um intervalo e informe a justificativa.`}),$.jsxs(`form`,{className:`admin-personal-block-form`,onSubmit:e=>void g(e),children:[$.jsxs(`div`,{className:`admin-personal-block-field`,children:[$.jsx(`span`,{children:`Data`}),$.jsxs(`div`,{className:`admin-manual-month-calendar`,children:[$.jsxs(`div`,{className:`admin-manual-month-calendar__header`,children:[$.jsx(`button`,{type:`button`,"aria-label":`Mês anterior`,onClick:()=>b(e=>new Date(e.getFullYear(),e.getMonth()-1,1)),children:`‹`}),$.jsx(`strong`,{children:n.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,"aria-label":`Próximo mês`,onClick:()=>b(e=>new Date(e.getFullYear(),e.getMonth()+1,1)),children:`›`})]}),$.jsx(`div`,{className:`admin-manual-month-calendar__weekdays`,children:[`DOM`,`SEG`,`TER`,`QUA`,`QUI`,`SEX`,`SÁB`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsx(`div`,{className:`admin-manual-month-calendar__grid`,children:E(_(n)).map((e,t)=>e?(()=>{let t=e<D(new Date),n=r===e;return $.jsx(`button`,{type:`button`,disabled:t,"aria-pressed":n,className:n?`is-selected`:t?`is-past`:``,onClick:()=>y(e),children:new Date(e+`T12:00:00`).getDate()},e)})():$.jsx(`span`,{className:`is-empty`},`block-form-empty-`+t))})]}),$.jsx(`strong`,{className:`admin-personal-block-selected-date`,children:K(r)})]}),$.jsx(`div`,{className:`admin-personal-block-field`,children:$.jsx(sa,{label:`Horário inicial`,value:m,onChange:O,disabled:u})}),$.jsx(`div`,{className:`admin-personal-block-field`,children:$.jsx(sa,{label:`Horário final`,value:f,onChange:w,disabled:u})}),$.jsxs(`label`,{className:`admin-personal-block-field`,children:[$.jsx(`span`,{children:`Justificativa`}),$.jsx(`textarea`,{required:!0,minLength:1,maxLength:500,value:p,onChange:e=>T(e.target.value),rows:4,placeholder:`Ex.: compromisso pessoal`,disabled:u})]}),i&&$.jsx(`p`,{className:`admin-block-error`,role:`alert`,children:i}),$.jsxs(`div`,{className:`admin-personal-block-actions`,children:[$.jsx(`button`,{type:`button`,className:`is-secondary`,disabled:u,onClick:()=>{s?a():(C(!1),O(``),w(``),T(``),x(``))},children:`Cancelar`}),$.jsx(`button`,{type:`submit`,disabled:u,children:u?`Salvando...`:s?`Salvar alterações`:`Criar bloqueio`})]})]})]}):$.jsxs($.Fragment,{children:[$.jsx(`div`,{className:`admin-block-new-action`,children:$.jsx(`button`,{type:`button`,onClick:()=>{S(null),O(``),w(``),T(``),x(``),C(!0)},children:`＋ Novo bloqueio`})}),$.jsxs(`section`,{className:`admin-block-calendar-card`,children:[$.jsxs(`div`,{className:`admin-manual-month-calendar`,children:[$.jsxs(`div`,{className:`admin-manual-month-calendar__header`,children:[$.jsx(`button`,{type:`button`,"aria-label":`Mês anterior`,onClick:()=>b(e=>new Date(e.getFullYear(),e.getMonth()-1,1)),children:`‹`}),$.jsx(`strong`,{children:n.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,"aria-label":`Próximo mês`,onClick:()=>b(e=>new Date(e.getFullYear(),e.getMonth()+1,1)),children:`›`})]}),$.jsx(`div`,{className:`admin-manual-month-calendar__weekdays`,children:[`DOM`,`SEG`,`TER`,`QUA`,`QUI`,`SEX`,`SÁB`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsx(`div`,{className:`admin-manual-month-calendar__grid`,children:E(_(n)).map((e,t)=>e?(()=>{let t=e<D(new Date),n=r===e;return $.jsx(`button`,{type:`button`,disabled:t,"aria-pressed":n,className:n?`is-selected`:t?`is-past`:``,onClick:()=>y(e),children:new Date(e+`T12:00:00`).getDate()},e)})():$.jsx(`span`,{className:`is-empty`},`block-calendar-empty-`+t))})]}),$.jsx(`strong`,{className:`admin-block-selected-date`,children:K(r)})]}),$.jsxs(`section`,{className:`admin-block-day-list`,"aria-label":`Bloqueios em `+K(r),children:[i&&$.jsx(`p`,{className:`admin-block-error`,role:`alert`,children:i}),t.filter(e=>e.block_date===r).sort((e,t)=>String(e.start_time).localeCompare(String(t.start_time))).length?t.filter(e=>e.block_date===r).sort((e,t)=>String(e.start_time).localeCompare(String(t.start_time))).map(e=>$.jsxs(`article`,{className:`admin-block-day-card`,children:[$.jsxs(`div`,{className:`admin-block-day-card__details`,children:[$.jsxs(`strong`,{children:[String(e.start_time).slice(0,5),`–`,String(e.end_time).slice(0,5)]}),$.jsx(`span`,{children:e.reason||`Horário bloqueado`})]}),$.jsxs(`div`,{className:`admin-block-day-card__actions`,children:[$.jsx(`button`,{type:`button`,onClick:()=>d(e),children:`Editar`}),v?.id===e.id?$.jsxs(`div`,{className:`admin-block-inline-confirm`,role:`group`,"aria-label":`Confirmar cancelamento do bloqueio`,children:[$.jsx(`span`,{children:`Cancelar bloqueio?`}),$.jsx(`button`,{type:`button`,disabled:l,onClick:()=>k(null),children:`Voltar`}),$.jsx(`button`,{type:`button`,disabled:l,onClick:()=>void h(),children:l?`Cancelando...`:`Confirmar`})]}):$.jsx(`button`,{type:`button`,onClick:()=>void o(e),children:`Cancelar bloqueio`})]})]},e.id)):$.jsx(`p`,{className:`admin-block-day-empty`,children:`Nenhum bloqueio nesta data.`})]})]})})})}var la=e();function ua({admin:e}){let{clientAnamnesis:t,clientEditError:n,editClientEmail:r,editClientMusicTaste:i,editClientName:a,editClientPhone:o,editingClient:s,isLoadingClientAnamnesis:c,isSavingClient:l,saveClientChanges:d,setEditClientEmail:f,setEditClientMusicTaste:p,setEditClientName:m,setEditClientPhone:h,setEditingClient:g,updateClientAnamnesisField:_}=e;return s&&document.getElementById(`admin-client-flow-${encodeURIComponent(s.key)}`)&&la.createPortal($.jsx(`div`,{className:`admin-modal-backdrop admin-client-flow-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&g(null)},children:$.jsxs(`section`,{className:`admin-client-editor`,children:[$.jsx(`button`,{className:`admin-modal__close`,type:`button`,onClick:()=>g(null),children:`×`}),$.jsx(`h2`,{children:`Editar cadastro`}),$.jsxs(`label`,{children:[`Nome`,$.jsx(`input`,{value:a,onChange:e=>m(e.target.value)})]}),$.jsxs(`label`,{children:[`Telefone`,$.jsx(`input`,{value:o,onChange:e=>h(u(e.target.value)),maxLength:15,inputMode:`numeric`})]}),$.jsxs(`label`,{children:[`E-mail`,$.jsx(`input`,{type:`email`,value:r,onChange:e=>f(e.target.value)})]}),$.jsxs(`label`,{children:[`Gosto musical`,$.jsx(`textarea`,{value:i,onChange:e=>p(e.target.value),placeholder:`Ex.: pagode, sertanejo, pop, anos 80...`,rows:3,maxLength:500})]}),$.jsxs(`section`,{className:`admin-anamnesis-card`,children:[$.jsx(`div`,{className:`admin-anamnesis-card__header`,children:$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Saúde e cuidados`}),$.jsx(`h3`,{children:`Ficha de anamnese`})]})}),c?$.jsx(`p`,{className:`admin-anamnesis-card__loading`,children:`Carregando ficha...`}):$.jsxs(`div`,{className:`admin-anamnesis-card__questions`,children:[$.jsxs(`label`,{children:[$.jsx(`span`,{children:`1. Profissão`}),$.jsx(`input`,{value:t.profession,onChange:e=>_(`profession`,e.target.value),placeholder:`Digite a profissão`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`2. Horário de trabalho`}),$.jsx(`input`,{value:t.workSchedule,onChange:e=>_(`workSchedule`,e.target.value),placeholder:`Ex.: 08:00 às 18:00`,maxLength:120})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`3. Data de nascimento`}),$.jsx(`input`,{type:`text`,inputMode:`numeric`,value:t.birthDate,onChange:e=>_(`birthDate`,M(e.target.value)),placeholder:`Ex.: 15/08/1990`,maxLength:10})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`3. Indicação`}),$.jsx(`input`,{value:t.referral,onChange:e=>_(`referral`,e.target.value),placeholder:`Digite a resposta`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`5. Tem diabetes?`}),$.jsx(`input`,{value:t.diabetes,onChange:e=>_(`diabetes`,e.target.value),placeholder:`Ex.: Sim / Não`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`6. É bariátrica?`}),$.jsx(`input`,{value:t.bariatric,onChange:e=>_(`bariatric`,e.target.value),placeholder:`Ex.: Sim / Não`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`7. Faz quimioterapia?`}),$.jsx(`input`,{value:t.chemotherapy,onChange:e=>_(`chemotherapy`,e.target.value),placeholder:`Ex.: Sim / Não`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`8. Tireoide`}),$.jsx(`input`,{value:t.thyroid,onChange:e=>_(`thyroid`,e.target.value),placeholder:`Digite a resposta`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`9. Tem o hábito de roer as unhas?`}),$.jsx(`input`,{value:t.nailBiting,onChange:e=>_(`nailBiting`,e.target.value),placeholder:`Ex.: Sim / Não`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`10. Tem alergias?`}),$.jsx(`input`,{value:t.allergies,onChange:e=>_(`allergies`,e.target.value),placeholder:`Informe quais, se houver`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`12. Usa medicamentos contínuos?`}),$.jsx(`input`,{value:t.continuousMedication,onChange:e=>_(`continuousMedication`,e.target.value),placeholder:`Informe quais, se houver`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`13. Usa materiais de limpeza?`}),$.jsx(`input`,{value:t.cleaningProducts,onChange:e=>_(`cleaningProducts`,e.target.value),placeholder:`Ex.: Sim / Não`})]})]})]}),n&&$.jsx(`p`,{className:`admin-reschedule__message`,children:n}),$.jsx(`button`,{className:`admin-primary-button`,type:`button`,disabled:l,onClick:()=>void d(),children:l?`Salvando...`:`Salvar cadastro`})]})}),document.getElementById(`admin-client-flow-${encodeURIComponent(s.key)}`))}function da({admin:e}){let{appointmentConfirmation:t,canRestoreCancelledAppointment:n,clearCancelledAppointmentFromHistory:r,clearingCancelledAppointmentId:i,closeClientHistory:a,confirmClearCancelledAppointment:o,deleteNailRecord:s,deletingNailRecordId:c,getAdminAppointmentDisplayStatusLabel:l,getAppointmentStatusLabel:u,handleNailCameraSelection:d,isLoadingNailRecords:f,isSavingNailRecord:p,nailRecordError:m,nailRecordFilePreviews:h,nailRecordNotes:g,nailRecords:_,nailRecordSuccess:v,openAppointmentFromClientHistory:y,removeNailRecordFile:b,resetNailRecordForm:x,saveNailRecord:S,selectedClient:C,setAppointmentConfirmation:w,setAppointmentToRestore:T,setNailRecordError:E,setNailRecordNotes:D,setNailRecordSuccess:O,setShowNailRecordForm:k,showNailRecordForm:A}=e;return C&&document.getElementById(`admin-client-flow-${encodeURIComponent(C.key)}`)&&la.createPortal($.jsx(`div`,{className:`admin-modal-backdrop admin-client-flow-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&a()},children:$.jsxs(`section`,{className:`admin-client-history`,children:[$.jsx(`button`,{className:`admin-modal__close`,type:`button`,onClick:a,children:`×`}),$.jsxs(`h2`,{children:[`Histórico de `,C.name]}),$.jsxs(`p`,{children:[$.jsx(nn,{phone:C.phone}),` • `,C.email||`E-mail não informado`]}),$.jsxs(`section`,{className:`admin-client-history__section`,children:[$.jsxs(`div`,{className:`admin-client-history__section-header`,children:[$.jsxs(`div`,{children:[$.jsx(`h3`,{children:`Registros das unhas`}),$.jsx(`p`,{children:`Fotos e observações ficam vinculadas ao perfil da cliente com data e hora do registro.`})]}),$.jsx(`button`,{className:`admin-nail-record__new-button`,type:`button`,onClick:()=>{k(e=>!e),E(``),O(``)},children:A?`Fechar registro`:`Registrar estado da unha`})]}),A&&$.jsxs(`div`,{className:`admin-nail-form`,children:[$.jsxs(`div`,{className:`admin-nail-form__camera-actions`,children:[$.jsxs(`label`,{className:`admin-nail-form__file-button is-camera`,children:[`📷 Abrir câmera`,$.jsx(`input`,{type:`file`,accept:`image/*`,capture:`environment`,onChange:d})]}),$.jsxs(`label`,{className:`admin-nail-form__file-button`,children:[`Escolher da galeria`,$.jsx(`input`,{type:`file`,accept:`image/*`,multiple:!0,onChange:d})]})]}),$.jsx(`p`,{className:`admin-nail-form__hint`,children:`Você pode adicionar até 6 fotos por registro. No celular, “Abrir câmera” solicita a câmera traseira quando o navegador oferece suporte.`}),h.length>0&&$.jsx(`div`,{className:`admin-nail-form__previews`,children:h.map((e,t)=>$.jsxs(`div`,{className:`admin-nail-form__preview`,children:[$.jsx(`img`,{src:e.url,alt:`Foto selecionada ${t+1}`}),$.jsx(`button`,{type:`button`,"aria-label":`Remover foto ${t+1}`,onClick:()=>b(t),children:`×`})]},`${e.file.name}-${e.file.lastModified}-${t}`))}),$.jsxs(`label`,{children:[$.jsx(`strong`,{children:`Observação sobre a unha`}),$.jsx(`textarea`,{value:g,onChange:e=>D(e.target.value),placeholder:`Ex.: pequena fissura no indicador direito, unha fragilizada, descolamento pré-existente...`,maxLength:1500})]}),m&&$.jsx(`p`,{className:`admin-nail-form__message is-error`,children:m}),$.jsxs(`div`,{className:`admin-nail-form__actions`,children:[$.jsx(`button`,{className:`save`,type:`button`,disabled:p,onClick:()=>void S(),children:p?`Salvando registro...`:`Salvar registro`}),$.jsx(`button`,{className:`cancel`,type:`button`,disabled:p,onClick:x,children:`Cancelar`})]})]}),v&&$.jsx(`p`,{className:`admin-nail-form__message is-success`,children:v}),f?$.jsx(`div`,{className:`admin-nail-records__loading`,children:`Carregando registros das unhas...`}):_.length?$.jsx(`div`,{className:`admin-nail-records`,children:_.map(e=>$.jsxs(`article`,{className:`admin-nail-record`,children:[$.jsxs(`div`,{className:`admin-nail-record__top`,children:[$.jsx(`strong`,{children:`Registro fotográfico`}),$.jsxs(`div`,{className:`admin-nail-record__top-actions`,children:[$.jsx(`span`,{children:new Date(e.created_at).toLocaleString(`pt-BR`,{day:`2-digit`,month:`2-digit`,year:`numeric`,hour:`2-digit`,minute:`2-digit`})}),$.jsx(`button`,{type:`button`,className:`admin-nail-record__delete`,disabled:c===e.id,onClick:()=>void s(e),children:c===e.id?`Excluindo...`:`Excluir`})]})]}),$.jsx(`p`,{className:`admin-nail-record__notes`,children:e.notes||`Sem observação informada.`}),e.photos.length>0&&$.jsx(`div`,{className:`admin-nail-record__photos`,children:e.photos.map((e,t)=>e.signedUrl?$.jsx(`a`,{href:e.signedUrl,target:`_blank`,rel:`noopener noreferrer`,title:`Abrir foto em tamanho maior`,children:$.jsx(`img`,{src:e.signedUrl,alt:`Registro da unha ${t+1}`})},e.id):null)})]},e.id))}):$.jsx(`div`,{className:`admin-nail-records__empty`,children:`Nenhum registro da unha salvo para esta cliente.`})]}),$.jsxs(`section`,{className:`admin-client-history__section`,children:[$.jsx(`div`,{className:`admin-client-history__section-header`,children:$.jsxs(`div`,{children:[$.jsx(`h3`,{children:`Histórico de atendimentos`}),$.jsx(`p`,{children:`Agendamentos registrados para esta cliente.`})]})}),$.jsx(`div`,{className:`admin-client-history__list`,children:C.appointments.map(e=>{let a=e.status===`cancelled`,s=e.status===`confirmed`||e.status===`pending`,c=e.status===`pending`||e.status===`confirmed`,d=e.status===`completed`,f=i===e.id,p=a||s;return $.jsxs(`article`,{id:`admin-appointment-card-${e.id}`,className:[a?`is-cancelled-cleanable`:``,s?`is-confirmed-deletable`:``,c?`is-scheduled-status`:``,d?`is-completed-status`:``,f?`is-clearing`:``].filter(Boolean).join(` `),role:p?`button`:void 0,tabIndex:p?0:void 0,onClick:()=>{a?r(e):s&&y(e)},onKeyDown:t=>{!p||t.key!==`Enter`&&t.key!==` `||(t.preventDefault(),a?r(e):s&&y(e))},children:[$.jsxs(`div`,{children:[$.jsx(`strong`,{children:e.service_name}),$.jsxs(`span`,{children:[K(e.appointment_date),` `,`às`,` `,String(e.start_time).slice(0,5)]})]}),a?$.jsxs(`div`,{className:`admin-client-history__cancelled-action`,children:[$.jsx(`strong`,{children:f?`Limpando...`:`Cancelado`}),n(e)&&$.jsx(`button`,{type:`button`,className:`admin-restore-completed-button admin-client-history__compact-action admin-client-history__restore-button`,disabled:f,onClick:t=>{t.stopPropagation(),T(e)},children:`Restaurar como realizado`}),$.jsx(`button`,{type:`button`,className:`admin-client-history__compact-action admin-client-history__clear-button`,disabled:f,onClick:t=>{t.stopPropagation(),r(e)},children:`Toque para limpar`})]}):s?$.jsxs(`div`,{className:`admin-client-history__confirmed-action`,children:[$.jsx(`strong`,{children:l(e)}),$.jsx(`button`,{className:`admin-client-history__compact-action admin-client-history__edit-button`,type:`button`,onClick:t=>{t.stopPropagation(),y(e)},children:`Editar agendamento`})]}):$.jsx(`span`,{children:u(e.status)}),t?.appointment.id===e.id&&t.kind===`clear-cancelled`&&$.jsxs(`div`,{className:`admin-appointment-confirmation`,role:`alertdialog`,"aria-label":`Confirmar exclusão do agendamento cancelado`,onClick:e=>e.stopPropagation(),onKeyDown:e=>e.stopPropagation(),children:[$.jsxs(`p`,{children:[`Remover do histórico o agendamento cancelado de `,K(e.appointment_date),` às `,String(e.start_time).slice(0,5),`?`]}),$.jsxs(`div`,{children:[$.jsx(`button`,{type:`button`,disabled:f,onClick:()=>w(null),children:`Voltar`}),$.jsx(`button`,{type:`button`,disabled:f,onClick:()=>void o(e),children:f?`Excluindo...`:`Excluir do histórico`})]})]})]},e.id)})})]})]})}),document.getElementById(`admin-client-flow-${encodeURIComponent(C.key)}`))}function eo({admin:e}){let{adminClientProfiles:t,adminNow:n,beginAppointmentSwap:r,chooseFirstSwapAppointment:i,chooseSecondSwapAppointment:a,clientAppointmentFilter:o,clientCategoryCount:s,clientPendingRemoval:c,clients:l,clientSearch:d,closeAppointmentSwap:f,confirmAppointmentCession:p,confirmAppointmentSwap:m,createAdminClient:h,deleteClient:g,deletingClientKey:_,expandedClientCardKey:v,filteredClients:y,getAppointmentStatusLabel:b,getSwappableAppointments:x,isCreatingClient:S,isSwapping:C,newClientEmail:w,newClientError:T,newClientName:E,newClientPhone:D,newClientSuccess:O,normalizeClientPhone:k,openClientEditor:A,openClientHistory:M,openNailRecordForClient:N,openPasswordReset:ee,openSwapClientAppointments:te,setAdminClientProfiles:P,setAdminView:F,setAgendaDate:I,setAppointmentSearch:L,setClientAppointmentFilter:R,setClientPendingRemoval:ne,setClientSearch:z,setExpandedClientCardKey:B,setNewClientEmail:re,setNewClientError:V,setNewClientName:H,setNewClientPhone:U,setNewClientSuccess:W,setPendingAppointmentNavigationId:G,setShowClientCreateForm:ie,setSwapClientSearch:ae,showClientCreateForm:oe,swapClientCandidates:se,swapClientSearch:le,swapError:q,swapFirstAppointment:J,swapFirstClient:X,swapSecondAppointment:ue,swapSecondClient:Z,swapStep:Q}=e;return $.jsxs(`section`,{className:`admin-clients admin-clients--redesigned`,children:[$.jsxs(`div`,{className:`admin-clients__toolbar`,children:[$.jsx(`div`,{className:`admin-clients__header`,children:$.jsxs(`div`,{children:[$.jsx(`span`,{className:`admin-clients__eyebrow`,children:`Painel administrativo`}),$.jsx(`h2`,{children:`Clientes`})]})}),$.jsx(`button`,{className:`admin-clients__new-button`,type:`button`,"aria-expanded":oe,onClick:()=>{ie(e=>!e),V(``),W(``)},children:oe?`× Cancelar`:`+ Nova cliente`})]}),O&&$.jsx(`p`,{className:`admin-clients__create-success`,role:`status`,children:O}),oe&&$.jsxs(`form`,{className:`admin-client-create-form`,onSubmit:e=>void h(e),children:[$.jsx(`div`,{className:`admin-client-create-form__heading`,children:$.jsxs(`div`,{children:[$.jsx(`h3`,{children:`Nova cliente`}),$.jsx(`p`,{children:`Cadastre os dados básicos. Ela poderá criar o acesso depois com o mesmo telefone.`})]})}),$.jsxs(`label`,{children:[`Nome completo`,$.jsx(`input`,{autoFocus:!0,value:E,onChange:e=>H(e.target.value),autoComplete:`name`,placeholder:`Nome da cliente`,required:!0})]}),$.jsxs(`label`,{children:[`Telefone / WhatsApp`,$.jsx(`input`,{value:D,onChange:e=>U(u(e.target.value)),autoComplete:`tel`,inputMode:`numeric`,maxLength:15,placeholder:`(00) 00000-0000`,required:!0})]}),$.jsxs(`label`,{children:[`E-mail `,$.jsx(`span`,{children:`(opcional)`}),$.jsx(`input`,{type:`email`,value:w,onChange:e=>re(e.target.value),autoComplete:`email`,placeholder:`cliente@email.com`})]}),T&&$.jsx(`p`,{className:`admin-client-create-form__error`,role:`alert`,children:T}),$.jsxs(`div`,{className:`admin-client-create-form__actions`,children:[$.jsx(`button`,{type:`button`,onClick:()=>ie(!1),disabled:S,children:`Cancelar`}),$.jsx(`button`,{type:`submit`,disabled:S,children:S?`Salvando...`:`Cadastrar cliente`})]})]}),$.jsxs(`div`,{className:`admin-clients__metrics`,"aria-label":`Resumo de clientes`,children:[$.jsxs(`button`,{type:`button`,className:`admin-clients__metric${o===`all`?` is-active`:``}`,"aria-pressed":o===`all`,onClick:()=>R(`all`),children:[$.jsx(`span`,{children:`Clientes cadastradas`}),$.jsx(`strong`,{children:l.length}),$.jsx(`small`,{children:`Total de perfis cadastrados`})]}),$.jsxs(`button`,{type:`button`,className:`admin-clients__metric${o===`with`?` is-active`:``}`,"aria-pressed":o===`with`,onClick:()=>R(`with`),children:[$.jsx(`span`,{children:`Com agendamento`}),$.jsx(`strong`,{children:l.filter(e=>!!e.nextAppointment).length}),$.jsx(`small`,{children:`Presentes na agenda`})]}),$.jsxs(`button`,{type:`button`,className:`admin-clients__metric${o===`without`?` is-active`:``}`,"aria-pressed":o===`without`,onClick:()=>R(`without`),children:[$.jsx(`span`,{children:`Sem agendamento`}),$.jsx(`strong`,{children:l.filter(e=>!e.nextAppointment).length}),$.jsx(`small`,{children:`Sem horário futuro`})]})]}),$.jsxs(`div`,{className:`admin-clients__list-panel`,children:[$.jsxs(`div`,{className:`admin-clients__list-toolbar`,children:[$.jsxs(`span`,{children:[s,` `,s===1?`cliente cadastrada`:`clientes cadastradas`]}),$.jsxs(`label`,{className:`admin-clients__search`,children:[$.jsx(`span`,{"aria-hidden":`true`,children:`⌕`}),$.jsx(`input`,{id:`admin-clients-search`,value:d,onChange:e=>z(e.target.value),placeholder:`Buscar nome ou telefone`,"aria-label":`Buscar nome ou telefone`})]})]}),$.jsxs(`div`,{className:`admin-clients__table-head`,children:[$.jsx(`span`,{children:`Cliente`}),$.jsx(`span`,{children:`Telefone`})]}),$.jsx(`div`,{className:`admin-clients__grid`,children:y.map(e=>{let o=ra(e,n),s=e.appointments.filter(e=>e.status!==`cancelled`&&e.status!==`no-show`&&(e.status===`completed`||Y(e).getTime()<=n.getTime())).length,l=e.appointments.filter(e=>e.status!==`cancelled`&&e.status!==`no-show`&&e.status!==`completed`&&Y(e).getTime()>n.getTime()).length,u=e.appointments.filter(e=>e.status===`cancelled`).length,d=v===e.key;return $.jsx(`article`,{className:`admin-client-card admin-client-card--collapsible${d?` is-expanded`:``}`,id:`admin-client-card-${encodeURIComponent(e.key)}`,role:`button`,tabIndex:0,"aria-expanded":d,onClick:()=>B(t=>t===e.key?null:e.key),onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),B(t=>t===e.key?null:e.key))},children:d?$.jsxs($.Fragment,{children:[$.jsxs(`div`,{className:`admin-client-card__top`,children:[$.jsx(`div`,{className:`admin-client-card__photo-column`,children:(()=>{let n=t.find(t=>k(t.phone??``)===k(e.phone));return n?$.jsx(j,{profileId:n.id,name:e.name,path:n.profile_photo_path,editable:!0,viewable:!0,onSaved:e=>P(t=>t.map(t=>t.id===n.id?{...t,profile_photo_path:e}:t)),size:56}):$.jsx(j,{profileId:`unavailable`,name:e.name,size:56})})()}),$.jsxs(`div`,{children:[$.jsx(`h3`,{children:e.name}),$.jsx(`a`,{href:`https://wa.me/${ce(e.phone)}`,target:`_blank`,rel:`noopener noreferrer`,onClick:e=>e.stopPropagation(),children:e.phone}),$.jsx(`span`,{children:e.email||`E-mail não informado`})]})]}),$.jsxs(`div`,{className:`admin-client-card__metrics`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Atendimentos realizados`}),$.jsx(`strong`,{children:s})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Atendimentos agendados`}),$.jsx(`strong`,{children:l})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Atendimentos cancelados`}),$.jsx(`strong`,{children:u})]})]}),e.nextAppointment&&$.jsxs(`div`,{className:`admin-client-card__next`,role:`button`,tabIndex:0,"aria-label":`Abrir agendamento de ${e.name} em ${K(e.nextAppointment.appointment_date)} às ${String(e.nextAppointment.start_time).slice(0,5)}`,onClick:t=>{t.stopPropagation(),L(``),I(e.nextAppointment.appointment_date),G(e.nextAppointment.id),F(`agenda`)},onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),t.stopPropagation(),L(``),I(e.nextAppointment.appointment_date),G(e.nextAppointment.id),F(`agenda`))},children:[$.jsx(`span`,{children:`Próximo`}),$.jsxs(`strong`,{children:[K(e.nextAppointment.appointment_date),` `,`às`,` `,String(e.nextAppointment.start_time).slice(0,5)]}),$.jsx(`small`,{children:e.nextAppointment.service_name})]}),$.jsxs(`div`,{className:`admin-client-card__actions`,onClick:e=>e.stopPropagation(),children:[$.jsxs(`button`,{type:`button`,onClick:()=>M(e),children:[$.jsx(`span`,{className:`admin-client-card__action-icon`,"aria-hidden":`true`,children:`◷`}),$.jsx(`span`,{className:`admin-client-card__action-copy`,children:$.jsx(`strong`,{children:`Ver histórico`})})]}),$.jsxs(`button`,{type:`button`,className:`is-nail-record`,onClick:()=>N(e),children:[$.jsx(`span`,{className:`admin-client-card__action-icon`,"aria-hidden":`true`,children:`✧`}),$.jsx(`span`,{className:`admin-client-card__action-copy`,children:$.jsx(`strong`,{children:`Registrar estado da unha`})})]}),$.jsxs(`button`,{type:`button`,className:`is-secondary`,onClick:()=>A(e),children:[$.jsx(`span`,{className:`admin-client-card__action-icon`,"aria-hidden":`true`,children:`✎`}),$.jsx(`span`,{className:`admin-client-card__action-copy`,children:$.jsx(`strong`,{children:`Editar cadastro`})})]}),$.jsxs(`button`,{type:`button`,onClick:()=>ee(e),children:[$.jsx(`span`,{className:`admin-client-card__action-icon`,"aria-hidden":`true`,children:`↻`}),$.jsx(`span`,{className:`admin-client-card__action-copy`,children:$.jsx(`strong`,{children:`Redefinir senha`})})]}),$.jsxs(`button`,{type:`button`,className:`is-secondary`,disabled:C,onClick:()=>X?.key===e.key&&Q?f():r(e),children:[$.jsx(`span`,{className:`admin-client-card__action-icon`,"aria-hidden":`true`,children:`⇄`}),$.jsx(`span`,{className:`admin-client-card__action-copy`,children:$.jsx(`strong`,{children:X?.key===e.key&&Q?`Cancelar troca`:`Trocar com`})})]}),$.jsx(`button`,{type:`button`,className:`is-danger`,disabled:_===e.key,onClick:()=>ne(e),children:_===e.key?`Excluindo...`:$.jsxs($.Fragment,{children:[$.jsx(`span`,{className:`admin-client-card__action-icon`,"aria-hidden":`true`,children:`−`}),$.jsx(`span`,{className:`admin-client-card__action-copy`,children:$.jsx(`strong`,{children:`Remover da lista`})})]})}),c?.key===e.key&&$.jsxs(`div`,{className:`admin-client-remove-confirm`,role:`alertdialog`,"aria-label":`Confirmar remoção de ${e.name}`,children:[$.jsxs(`p`,{children:[`Remover `,$.jsx(`strong`,{children:e.name}),` da lista? O histórico financeiro e os agendamentos serão preservados.`]}),$.jsxs(`div`,{children:[$.jsx(`button`,{type:`button`,onClick:()=>ne(null),children:`Cancelar`}),$.jsx(`button`,{type:`button`,disabled:_===e.key,onClick:()=>void g(e),children:_===e.key?`Removendo...`:`Confirmar remoção`})]})]})]}),$.jsx(`div`,{className:`admin-client-flow-anchor`,id:`admin-client-flow-${encodeURIComponent(e.key)}`,children:Q&&X?.key===e.key&&$.jsxs(`section`,{className:`admin-client-swap-flow`,"aria-labelledby":`swap-appointments-title`,onClick:e=>e.stopPropagation(),children:[$.jsxs(`div`,{className:`admin-client-swap-flow__header`,children:[$.jsxs(`div`,{children:[$.jsx(`h3`,{id:`swap-appointments-title`,children:`Trocar horário`}),$.jsx(`p`,{children:Q===`first`?`Escolha qual agendamento de ${X.name} será alterado.`:Q===`client`?`Agora escolha a cliente que receberá o horário de ${X.name}.`:Q===`second`?`Escolha qual agendamento de ${Z?.name??`outra cliente`} será trocado com o horário de ${X.name}.`:Q===`cede-confirm`?`${Z?.name??`A cliente selecionada`} não tem agendamento futuro. O horário será cedido a ela.`:`Confira os dois horários antes de confirmar a troca.`})]}),$.jsx(`button`,{className:`admin-modal__close`,type:`button`,disabled:C,"aria-label":`Fechar troca`,onClick:()=>f(),children:`×`})]}),$.jsxs(`div`,{className:`admin-client-swap-flow__body`,children:[Q===`first`&&$.jsxs(`div`,{className:`admin-client-swap-flow__choices`,children:[x(X).map(e=>$.jsxs(`button`,{type:`button`,className:`admin-swap-card`,onClick:()=>i(e),children:[$.jsxs(`strong`,{children:[K(e.appointment_date),` às `,String(e.start_time).slice(0,5)]}),$.jsxs(`span`,{children:[e.service_name,` · `,b(e.status)]})]},e.id)),x(X).length===0&&$.jsx(`p`,{children:`Essa cliente não possui agendamento futuro elegível para trocar.`})]}),Q===`client`&&$.jsxs($.Fragment,{children:[$.jsxs(`label`,{className:`admin-client-swap-search`,children:[$.jsx(`span`,{"aria-hidden":`true`,children:`⌕`}),$.jsx(`input`,{value:le,onChange:e=>ae(e.target.value),placeholder:`Buscar cliente por nome ou telefone`,"aria-label":`Buscar cliente por nome ou telefone`,autoComplete:`off`})]}),$.jsxs(`div`,{className:`admin-client-picker__results`,children:[se.map(e=>$.jsxs(`button`,{type:`button`,onClick:()=>te(e),children:[$.jsx(`strong`,{children:e.name}),$.jsxs(`small`,{children:[e.phone,x(e).length===0?` · Sem agendamento futuro`:` · ${x(e).length} horário(s) para trocar`]})]},e.key)),se.length===0&&$.jsx(`p`,{className:`admin-client-swap-search__empty`,children:`Nenhuma cliente encontrada.`})]})]}),Q===`second`&&Z&&$.jsx(`div`,{className:`admin-client-swap-flow__choices`,children:x(Z).map(e=>$.jsxs(`button`,{type:`button`,className:`admin-swap-card`,onClick:()=>a(e,Z),children:[$.jsxs(`strong`,{children:[K(e.appointment_date),` às `,String(e.start_time).slice(0,5)]}),$.jsxs(`span`,{children:[e.service_name,` · `,b(e.status)]})]},e.id))}),Q===`confirm`&&Z&&J&&ue&&$.jsxs($.Fragment,{children:[$.jsxs(`div`,{className:`admin-swap-confirm-card`,children:[$.jsx(`strong`,{children:`Horários selecionados`}),$.jsxs(`p`,{children:[X.name,`: `,K(J.appointment_date),` às `,String(J.start_time).slice(0,5),` · `,J.service_name]}),$.jsxs(`p`,{children:[Z.name,`: `,K(ue.appointment_date),` às `,String(ue.start_time).slice(0,5),` · `,ue.service_name]})]}),$.jsxs(`div`,{className:`admin-swap-confirm-card`,children:[$.jsx(`strong`,{children:`Depois da troca`}),$.jsxs(`p`,{children:[X.name,` ficará com `,K(ue.appointment_date),` às `,String(ue.start_time).slice(0,5),`.`]}),$.jsxs(`p`,{children:[Z.name,` ficará com `,K(J.appointment_date),` às `,String(J.start_time).slice(0,5),`.`]})]}),$.jsxs(`div`,{className:`admin-client-swap-flow__actions`,children:[$.jsx(`button`,{type:`button`,className:`is-secondary`,onClick:()=>f(),children:`Cancelar`}),$.jsx(`button`,{type:`button`,className:`admin-primary-button`,disabled:C,onClick:()=>void m(),children:C?`Trocando...`:`Confirmar troca`})]})]}),Q===`cede-confirm`&&Z&&J&&$.jsxs($.Fragment,{children:[$.jsxs(`div`,{className:`admin-swap-confirm-card`,children:[$.jsx(`strong`,{children:`Cessão de horário`}),$.jsxs(`p`,{children:[X.name,` cederá `,K(J.appointment_date),` às `,String(J.start_time).slice(0,5),` · `,J.service_name,` para `,Z.name,`.`]}),$.jsxs(`p`,{children:[X.name,` ficará sem esse agendamento e `,Z.name,` passará a ocupar o horário.`]})]}),$.jsxs(`div`,{className:`admin-client-swap-flow__actions`,children:[$.jsx(`button`,{type:`button`,className:`is-secondary`,onClick:()=>f(),children:`Cancelar`}),$.jsx(`button`,{type:`button`,className:`admin-primary-button`,disabled:C,onClick:()=>void p(),children:C?`Transferindo...`:`Confirmar cessão`})]})]}),q&&$.jsx(`p`,{className:`admin-form-error`,role:`alert`,children:q})]})]})})]}):$.jsxs(`div`,{className:`admin-client-card__compact-summary`,children:[$.jsx(j,{profileId:t.find(t=>k(t.phone??``)===k(e.phone))?.id??`unavailable`,name:e.name,path:t.find(t=>k(t.phone??``)===k(e.phone))?.profile_photo_path,size:42}),$.jsxs(`div`,{className:`admin-client-card__compact-main`,children:[$.jsx(`h3`,{children:e.name}),o&&$.jsx(`a`,{className:`admin-client-card__compact-whatsapp`,href:o,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Abrir WhatsApp de ${e.name} com mensagem de manutenção`,onClick:e=>e.stopPropagation(),children:`WhatsApp`})]}),$.jsx(`span`,{className:`admin-client-card__compact-phone`,children:e.phone||`Telefone não informado`})]})},e.key)})})]})]})}function to({admin:e}){let{financeAppointmentCount:t,financeMonth:n,financeMonthLabel:r,financeMonthOptions:i,financeMonthPickerOpen:a,financeReceivableCents:o,financeReceivedCents:s,financeServiceSummary:c,setFinanceMonth:l,setFinanceMonthPickerOpen:u}=e;return $.jsxs(`section`,{className:`admin-finance admin-finance-redesign`,children:[$.jsx(`div`,{className:`admin-finance-toolbar admin-finance-toolbar--centered`,children:$.jsxs(`div`,{className:`admin-finance-month-select`,children:[$.jsxs(`button`,{type:`button`,className:a?`is-open`:``,"aria-expanded":a,onClick:()=>u(e=>!e),children:[r,$.jsx(`span`,{"aria-hidden":`true`,children:`⌄`})]}),a&&$.jsx(`div`,{className:`admin-finance-month-options`,role:`listbox`,"aria-label":`Escolher mês`,children:i.map(e=>$.jsx(`button`,{type:`button`,role:`option`,"aria-selected":n===e.value,className:n===e.value?`is-selected`:``,onClick:()=>{l(e.value),u(!1)},children:e.label},e.value))})]})}),$.jsxs(`section`,{className:`admin-finance-metrics`,"aria-label":`Resumo financeiro de `+r,children:[$.jsxs(`article`,{className:`admin-finance-metric`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Valor recebido`}),$.jsx(`i`,{children:`R$`})]}),$.jsx(`strong`,{children:f(s)}),$.jsx(`small`,{children:`Atendimentos realizados`})]}),$.jsxs(`article`,{className:`admin-finance-metric`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Valor a receber`}),$.jsx(`i`,{children:`◷`})]}),$.jsx(`strong`,{children:f(o)}),$.jsx(`small`,{children:`Atendimentos agendados`})]}),$.jsxs(`article`,{className:`admin-finance-metric`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Agendamentos do mês`}),$.jsx(`i`,{children:`✿`})]}),$.jsx(`strong`,{children:t}),$.jsx(`small`,{children:`Realizados e agendados`})]})]}),$.jsxs(`section`,{className:`admin-finance-services-card`,children:[$.jsxs(`div`,{className:`admin-finance-services-card__heading`,children:[$.jsx(`h2`,{children:`Resumo por serviço`}),$.jsx(`span`,{children:r})]}),c.length?c.map(e=>$.jsxs(`article`,{className:`admin-finance-service-row`,children:[$.jsxs(`div`,{children:[$.jsx(`strong`,{children:e.serviceName}),$.jsxs(`span`,{children:[e.completedCount,` realizado(s) · `,e.scheduledCount,` agendado(s)`]})]}),$.jsx(`strong`,{children:f(e.completedCents+e.scheduledCents)})]},e.serviceName)):$.jsx(`p`,{className:`admin-finance-empty`,children:`Nenhum agendamento neste mês.`})]})]})}function no({admin:e}){let{addMonthsToAgendaMonth:t,isLoading:n,monthlyAgendaAppointments:r,monthlyAgendaDates:i,monthlyAgendaMonthLabel:a,monthlyPersonalBlocksByDate:o,renderAdminAgendaEntry:s,setMonthlyAgendaMonth:c}=e;return $.jsxs(`section`,{className:`admin-month-agenda`,children:[$.jsxs(`div`,{className:`admin-month-agenda__header`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Agenda mensal`}),$.jsx(`strong`,{children:a})]}),$.jsxs(`div`,{className:`admin-month-agenda__nav`,children:[$.jsx(`button`,{type:`button`,"aria-label":`Mês anterior`,onClick:()=>c(e=>t(e,-1)),children:`←`}),$.jsx(`button`,{className:`admin-month-agenda__today`,type:`button`,onClick:()=>c(_(new Date).slice(0,7)),children:`Mês atual`}),$.jsx(`button`,{type:`button`,"aria-label":`Próximo mês`,onClick:()=>c(e=>t(e,1)),children:`→`})]})]}),n?$.jsx(`div`,{className:`admin-loading`,children:`Carregando...`}):i.length?$.jsx(`div`,{className:`admin-month-agenda__days`,children:i.map(e=>$.jsxs(`section`,{className:`admin-month-agenda__day`,children:[$.jsx(`div`,{className:`admin-month-agenda__day-header`,children:$.jsx(`strong`,{children:K(e)})}),$.jsx(`div`,{className:`admin-card-list`,children:z(r.filter(t=>t.appointment_date===e),o.filter(t=>t.block_date===e)).map(s)})]},e))}):$.jsx(`div`,{className:`admin-empty`,children:`Nenhum agendamento ou compromisso bloqueado neste mês.`})]})}function ro({admin:e}){let{adminClientProfiles:t,adminServices:n,adminView:r,createManualAppointment:i,filteredManualBookingClients:a,getManualMonthCalendarCells:o,getWaitlistAvailableTimes:s,inviteWaitlistClient:c,isSavingManualAppointment:l,manualAppointmentConflicts:u,manualCalendarMonth:d,manualClientSearch:f,manualDate:p,manualDisplayedTimes:m,manualError:h,manualSelectedService:g,manualServiceName:v,manualSuccess:y,manualTime:b,manualVisibleWeekDates:x,manualWeekReferenceDate:S,moveManualBookingWeek:C,openAdminDashboardView:w,openManualMonthCalendar:T,selectedManualClient:E,selectManualBookingDate:D,setManualCalendarMonth:O,setManualClientSearch:k,setManualError:A,setManualServiceName:j,setManualTime:M,setSelectedManualClient:N,setShowManualForm:te,showManualForm:P,showManualMonthCalendar:F}=e;return $.jsx(`section`,{className:`admin-content-section`,children:$.jsxs(`section`,{className:`admin-new-appointment${r===`new`?` admin-new-appointment--new`:``}`,children:[r===`waiting`&&$.jsx($.Fragment,{children:$.jsx(ea,{profiles:t,services:n,onBook:c,onGetAvailableTimes:s})}),(r===`new`||P&&r===`waiting`&&E)&&$.jsxs(`form`,{id:`admin-shared-booking`,className:`admin-manual-booking`,onSubmit:i,children:[$.jsxs(`section`,{className:`admin-manual-booking__section`,children:[$.jsx(`span`,{className:`admin-manual-booking__step`,children:`1`}),$.jsxs(`div`,{className:`admin-manual-booking__content`,children:[$.jsx(`h3`,{children:`Buscar cliente`}),$.jsx(`p`,{children:`Digite o nome ou telefone e selecione uma cliente cadastrada.`}),$.jsxs(`div`,{className:`admin-client-picker`,children:[$.jsx(`input`,{value:f,onChange:e=>{k(e.target.value),N(null),A(``)},placeholder:`Buscar por nome ou telefone`,autoComplete:`off`}),f.trim()&&!E&&$.jsx(`div`,{className:`admin-client-picker__results`,children:a.length?a.map(e=>$.jsxs(`button`,{type:`button`,onClick:()=>{N(e),k(e.name),A(``)},children:[$.jsx(`span`,{className:`admin-client-picker__avatar`,children:e.name.split(/\s+/).slice(0,2).map(e=>e[0]).join(``).toUpperCase()}),$.jsxs(`span`,{children:[$.jsx(`strong`,{children:e.name}),$.jsxs(`small`,{children:[e.phone,e.email?` • ${e.email}`:``]})]})]},e.key)):$.jsx(`div`,{className:`admin-client-picker__empty`,children:`Nenhuma cliente encontrada.`})})]}),E&&$.jsx(di,{name:E.name,phone:E.phone,email:E.email,onChange:()=>{N(null),k(``)}})]})]}),$.jsxs(`section`,{className:`admin-manual-booking__section`,children:[$.jsx(`span`,{className:`admin-manual-booking__step`,children:`2`}),$.jsxs(`div`,{className:`admin-manual-booking__content`,children:[$.jsx(`h3`,{children:`Serviço`}),$.jsx(ee,{variant:`minimal`,services:n.map(e=>({id:Number(e.id),name:e.name})),value:String(n.find(e=>e.name===v)?.id??``),onChange:e=>{let t=n.find(t=>String(t.id)===e),r=t?.name??``;j(r),A(``),b&&t&&u(p,b,t.duration_minutes)&&(M(``),A(`Esse horário não comporta a duração do serviço escolhido. Selecione outro horário.`))}})]})]}),$.jsxs(`section`,{className:`admin-manual-booking__section`,children:[$.jsx(`span`,{className:`admin-manual-booking__step`,children:`3`}),$.jsx(`div`,{className:`admin-manual-booking__content`,children:$.jsxs(`div`,{className:`admin-manual-week-picker`,children:[$.jsxs(`div`,{className:`admin-manual-week-picker__top`,children:[$.jsxs(`div`,{className:`admin-manual-week-picker__month`,children:[$.jsx(`strong`,{children:new Date(`${S}T12:00:00`).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,onClick:T,children:`📅`})]}),$.jsxs(`div`,{className:`admin-manual-week-picker__navs`,children:[$.jsx(`button`,{type:`button`,onClick:()=>C(-1),children:`‹`}),$.jsx(`button`,{type:`button`,onClick:()=>C(1),children:`›`})]})]}),F&&$.jsxs(`div`,{className:`admin-manual-month-calendar admin-month-calendar--same-size`,children:[$.jsxs(`div`,{className:`admin-manual-month-calendar__header`,children:[$.jsx(`button`,{type:`button`,onClick:()=>O(e=>new Date(e.getFullYear(),e.getMonth()-1,1)),children:`‹`}),$.jsx(`strong`,{children:d.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,onClick:()=>O(e=>new Date(e.getFullYear(),e.getMonth()+1,1)),children:`›`})]}),$.jsx(`div`,{className:`admin-manual-month-calendar__weekdays`,children:[`DOM`,`SEG`,`TER`,`QUA`,`QUI`,`SEX`,`SÁB`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsx(`div`,{className:`admin-manual-month-calendar__grid`,children:o().map((e,t)=>{if(!e)return $.jsx(`span`,{className:`is-empty`},`empty-${t}`);let n=e<_(new Date);return $.jsx(`button`,{type:`button`,disabled:n,className:`${p===e?`is-selected`:``}${n?` is-past`:``}`,onClick:()=>D(e),children:new Date(`${e}T12:00:00`).getDate()},e)})})]}),$.jsx(`div`,{className:`admin-manual-week-days admin-manual-week-days--seven`,children:x.map(e=>{let t=new Date(`${e}T12:00:00`),n=e<_(new Date);return $.jsxs(`button`,{type:`button`,disabled:n,className:`admin-manual-week-day${p===e?` is-selected`:``}${n?` is-past`:``}`,onClick:()=>D(e),children:[$.jsx(`span`,{children:t.toLocaleDateString(`pt-BR`,{weekday:`short`}).replace(`.`,``)}),$.jsx(`strong`,{children:String(t.getDate()).padStart(2,`0`)})]},e)})})]})})]}),$.jsxs(`section`,{className:`admin-manual-booking__section`,children:[$.jsx(`span`,{className:`admin-manual-booking__step`,children:`4`}),$.jsxs(`div`,{className:`admin-manual-booking__content`,children:[$.jsx(`h3`,{children:`Horário disponível`}),$.jsx(`p`,{children:g?`Duração do serviço: ${g.duration_minutes} min.`:``}),$.jsx(`div`,{className:`admin-manual-times`,children:m.map(e=>$.jsx(`button`,{type:`button`,className:b===e?`is-selected`:``,onClick:()=>{M(e),A(``)},children:e},e))}),!m.length&&$.jsx(`div`,{className:`admin-manual-times__empty`,children:`Nenhum horário disponível para este serviço neste dia.`})]})]}),$.jsxs(`div`,{className:`admin-manual-booking__summary`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Cliente`}),$.jsx(`strong`,{children:E?.name||`Selecione a cliente`})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Serviço`}),$.jsx(`strong`,{children:v||`Selecione o serviço`})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Data`}),$.jsx(`strong`,{children:p?K(p):`Selecione o dia`})]}),$.jsxs(`div`,{children:[$.jsx(`span`,{children:`Horário`}),$.jsx(`strong`,{children:b||`Selecione o horário`})]})]}),$.jsxs(`div`,{className:`admin-manual-booking__actions`,children:[$.jsx(`button`,{className:`admin-manual-form__save`,type:`submit`,disabled:l||!E||!b,children:l?`Criando...`:`Salvar agendamento`}),$.jsx(`button`,{className:`admin-manual-form__cancel`,type:`button`,disabled:l,onClick:()=>{r===`new`?w(`agenda`):te(!1)},children:r===`new`?`Voltar à agenda`:`Cancelar`})]}),h&&$.jsx(`p`,{className:`admin-manual-form__error`,children:h}),y&&$.jsx(`p`,{className:`admin-manual-form__success`,children:y})]})]})})}function io({admin:e}){let{isSavingPasswordReset:t,passwordResetAuthorized:n,passwordResetClient:r,passwordResetConfirmation:i,passwordResetError:a,passwordResetPassword:o,passwordResetVisible:s,saveClientPasswordReset:c,setPasswordResetAuthorized:l,setPasswordResetClient:u,setPasswordResetConfirmation:d,setPasswordResetPassword:f,setPasswordResetVisible:p}=e;return r&&document.getElementById(`admin-client-flow-${encodeURIComponent(`profile:${r.id}`)}`)&&la.createPortal($.jsx(`div`,{className:`admin-modal-backdrop admin-client-flow-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&!t&&u(null)},children:$.jsxs(`section`,{className:`admin-password-reset`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`admin-password-reset-title`,children:[$.jsxs(`div`,{className:`admin-modal__header`,children:[$.jsxs(`div`,{children:[$.jsx(`h2`,{id:`admin-password-reset-title`,children:`Redefinir senha`}),$.jsx(`p`,{children:`Defina uma nova senha para a conta existente.`})]}),$.jsx(`button`,{className:`admin-modal__close`,type:`button`,disabled:t,"aria-label":`Fechar`,onClick:()=>u(null),children:`×`})]}),$.jsxs(`p`,{children:[$.jsx(`strong`,{children:`Cliente:`}),` `,r.full_name]}),$.jsxs(`p`,{children:[$.jsx(`strong`,{children:`E-mail:`}),` `,r.email||`E-mail não informado`]}),$.jsxs(`form`,{onSubmit:e=>void c(e),children:[$.jsxs(`label`,{children:[`Nova senha`,$.jsx(`input`,{type:s?`text`:`password`,autoComplete:`new-password`,value:o,onChange:e=>f(e.target.value),required:!0})]}),$.jsxs(`label`,{children:[`Confirmar nova senha`,$.jsx(`input`,{type:s?`text`:`password`,autoComplete:`new-password`,value:i,onChange:e=>d(e.target.value),required:!0})]}),$.jsx(`button`,{className:`is-secondary`,type:`button`,onClick:()=>p(e=>!e),children:s?`Ocultar senha`:`Mostrar senha`}),$.jsxs(`label`,{className:`admin-password-reset__authorization`,children:[$.jsx(`input`,{type:`checkbox`,checked:n,onChange:e=>l(e.target.checked),required:!0}),` Confirmo que a cliente solicitou ou autorizou esta redefinição.`]}),a&&$.jsx(`p`,{className:`admin-password-reset__error`,role:`alert`,children:a}),$.jsxs(`div`,{className:`admin-password-reset__actions`,children:[$.jsx(`button`,{type:`submit`,disabled:t||!n,children:t?`Salvando...`:`Salvar nova senha`}),$.jsx(`button`,{type:`button`,className:`is-secondary`,disabled:t,onClick:()=>u(null),children:`Cancelar`})]})]})]})}),document.getElementById(`admin-client-flow-${encodeURIComponent(`profile:${r.id}`)}`))}function ao({admin:e}){let{adminServices:t,createScheduleEntry:n,filteredScheduleEntryClients:r,isCreatingScheduleEntry:i,isSavingScheduleConfig:a,scheduleConfigCalendarMonth:o,scheduleConfigDate:s,scheduleConfigError:c,scheduleConfigSuccess:l,scheduleEntryClient:u,scheduleEntryClientSearch:d,scheduleEntryServiceId:f,scheduleEntryTime:h,selectScheduleConfigDate:g,setIsCreatingScheduleEntry:v,setScheduleConfigCalendarMonth:y,setScheduleConfigError:b,setScheduleConfigSuccess:S,setScheduleEntryClient:C,setScheduleEntryClientSearch:w,setScheduleEntryServiceId:T,setScheduleEntryTime:D}=e;return $.jsx(`section`,{className:`admin-settings admin-schedule-page`,children:i?$.jsxs(`section`,{className:`admin-schedule-entry-page`,children:[$.jsx(`button`,{type:`button`,className:`admin-schedule-entry-page__back`,onClick:()=>{v(!1),b(``)},children:`‹ Voltar`}),$.jsx(`span`,{className:`admin-settings__eyebrow`,children:`CONFIGURAÇÃO DE HORÁRIOS`}),$.jsx(`h2`,{children:`Criar horário`}),l&&$.jsx(`p`,{className:`admin-settings__message admin-settings__message--success`,role:`status`,children:l}),$.jsxs(`section`,{className:`admin-schedule-entry-card`,children:[$.jsxs(`div`,{className:`admin-schedule-entry-field`,children:[$.jsx(`span`,{children:`Data`}),$.jsxs(`div`,{className:`admin-manual-month-calendar admin-month-calendar--same-size`,children:[$.jsxs(`div`,{className:`admin-manual-month-calendar__header`,children:[$.jsx(`button`,{type:`button`,"aria-label":`Mês anterior`,onClick:()=>y(e=>new Date(e.getFullYear(),e.getMonth()-1,1)),children:`‹`}),$.jsx(`strong`,{children:o.toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}),$.jsx(`button`,{type:`button`,"aria-label":`Próximo mês`,onClick:()=>y(e=>new Date(e.getFullYear(),e.getMonth()+1,1)),children:`›`})]}),$.jsx(`div`,{className:`admin-manual-month-calendar__weekdays`,children:[`DOM`,`SEG`,`TER`,`QUA`,`QUI`,`SEX`,`SÁB`].map(e=>$.jsx(`span`,{children:e},e))}),$.jsx(`div`,{className:`admin-manual-month-calendar__grid`,children:E(_(o)).map((e,t)=>e?(()=>{let t=e<_(new Date);return $.jsx(`button`,{type:`button`,disabled:t,"aria-pressed":s===e,className:s===e?`is-selected`:t?`is-past`:``,onClick:()=>g(e),children:new Date(e+`T12:00:00`).getDate()},e)})():$.jsx(`span`,{className:`is-empty`},`schedule-entry-empty-`+t))})]}),$.jsx(`strong`,{className:`admin-schedule-entry-selected-date`,children:new Date(s+`T12:00:00`).toLocaleDateString(`pt-BR`,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`})})]}),$.jsxs(`div`,{className:`admin-schedule-entry-field`,children:[$.jsx(`span`,{children:`Horário`}),$.jsx(sa,{label:`Horário`,value:h,onChange:D,disabled:a})]}),$.jsxs(`div`,{className:`admin-schedule-entry-field`,children:[$.jsxs(`label`,{htmlFor:`schedule-entry-client-search`,children:[`Cliente `,$.jsx(`small`,{children:`(opcional)`})]}),u?$.jsxs(`div`,{className:`admin-schedule-entry-selected-client`,children:[$.jsxs(`div`,{children:[$.jsx(`strong`,{children:u.name}),$.jsx(`small`,{children:u.phone})]}),$.jsx(`button`,{type:`button`,onClick:()=>{C(null),T(``)},children:`Trocar`})]}):$.jsxs($.Fragment,{children:[$.jsx(`input`,{id:`schedule-entry-client-search`,value:d,onChange:e=>w(e.target.value),placeholder:`Horário aberto · buscar cliente pelo nome ou telefone`,autoComplete:`off`}),r.length>0&&$.jsx(`div`,{className:`admin-schedule-entry-client-results`,children:r.map(e=>$.jsxs(`button`,{type:`button`,onClick:()=>{C(e),w(``)},children:[e.name,$.jsx(`small`,{children:e.phone})]},e.key))})]})]}),u&&$.jsxs(`div`,{className:`admin-schedule-entry-field`,children:[$.jsxs(`label`,{htmlFor:`schedule-entry-service`,children:[`Serviço `,$.jsx(`small`,{children:`(obrigatório quando houver cliente)`})]}),$.jsxs(`select`,{id:`schedule-entry-service`,value:f,onChange:e=>T(e.target.value),children:[$.jsx(`option`,{value:``,children:`Selecione o serviço`}),t.map(e=>$.jsx(`option`,{value:String(e.id),children:e.name},e.id))]})]}),$.jsx(`p`,{className:`admin-schedule-entry-note`,children:u?`O horário será criado como agendamento vinculado à cliente selecionada.`:`Sem cliente selecionada, será criado um horário aberto.`}),c&&$.jsx(`p`,{className:`admin-settings__message admin-settings__message--error`,role:`alert`,children:c}),$.jsxs(`div`,{className:`admin-schedule-entry-actions`,children:[$.jsx(`button`,{type:`button`,className:`admin-schedule-entry-actions__secondary`,onClick:()=>{v(!1),b(``)},children:`Cancelar`}),$.jsx(`button`,{type:`button`,disabled:a||!h||!!u&&!f,onClick:()=>void n(),children:a?`Criando...`:u?`Criar agendamento`:`Criar horário`})]})]})]}):$.jsxs($.Fragment,{children:[l&&$.jsx(`p`,{className:`admin-settings__message admin-settings__message--success`,role:`status`,children:l}),$.jsxs(`section`,{className:`admin-schedule-overview-card`,children:[$.jsxs(`div`,{className:`admin-schedule-overview-card__top`,children:[$.jsxs(`div`,{children:[$.jsx(`h3`,{children:`Disponibilidade regular`}),$.jsx(`p`,{children:`Segunda a sexta e sábado`})]}),$.jsx(`button`,{type:`button`,onClick:()=>{v(!0),b(``),S(``)},children:`＋ Novo horário`})]}),$.jsxs(`div`,{className:`admin-schedule-overview-day`,children:[$.jsx(`strong`,{children:`Segunda a sexta`}),$.jsx(`div`,{className:`admin-schedule-overview-times`,children:p.filter((e,t)=>t%4==0||t===13||t===p.length-1).map(e=>$.jsx(`span`,{children:x(e)},e))})]}),$.jsxs(`div`,{className:`admin-schedule-overview-day`,children:[$.jsx(`strong`,{children:`Sábado`}),$.jsx(`div`,{className:`admin-schedule-overview-times`,children:m.filter((e,t)=>t%4==0||t===m.length-1).map(e=>$.jsx(`span`,{children:x(e)},e))})]}),$.jsx(`p`,{className:`admin-schedule-overview-footnote`,children:`Os horários criados por data aparecem no calendário e ficam disponíveis para agendamento.`})]})]})})}function oo({admin:e}){let{adminServices:t,deleteAdminService:n,deletingServiceId:r,editingServiceId:i,openServiceEditor:a,resetServiceForm:o,saveServiceFromForm:s,savingServiceId:c,serviceAvailabilitySavingId:l,serviceFormDuration:u,serviceFormName:d,serviceFormPrice:p,servicePendingDeleteId:m,setServiceFormDuration:h,setServiceFormName:g,setServiceFormPrice:_,setServicePendingDeleteId:v,setSettingsError:y,setSettingsSuccess:b,setShowServiceForm:x,settingsError:S,settingsSuccess:C,showServiceForm:w,toggleServiceAvailability:T}=e;return $.jsxs(`section`,{className:`admin-settings admin-service-manager admin-service-manager--redesigned`,children:[$.jsxs(`div`,{className:`admin-service-page-heading`,children:[$.jsx(`h2`,{children:`Configuração de serviços`}),!w&&$.jsx(`button`,{type:`button`,onClick:()=>{o(),y(``),b(``),x(!0)},children:`＋ Novo serviço`})]}),S&&$.jsx(`p`,{className:`admin-settings__message admin-settings__message--error`,role:`alert`,children:S}),C&&$.jsx(`p`,{className:`admin-settings__message admin-settings__message--success`,role:`status`,children:C}),w&&$.jsxs(`section`,{id:`admin-service-form`,className:`admin-service-entry`,children:[$.jsxs(`div`,{className:`admin-service-entry__heading`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:i===null?`NOVO SERVIÇO`:`EDITAR SERVIÇO`}),$.jsx(`h3`,{children:i===null?`Novo serviço`:`Editar serviço`})]}),$.jsx(`button`,{type:`button`,className:`admin-service-entry__close`,disabled:c!==null,onClick:o,"aria-label":`Fechar cadastro`,children:`×`})]}),$.jsxs(`div`,{className:`admin-service-entry__fields`,children:[$.jsxs(`label`,{children:[$.jsx(`span`,{children:`Nome do serviço`}),$.jsx(`input`,{type:`text`,value:d,onChange:e=>g(e.target.value),placeholder:`Ex.: Esmaltação em Gel`})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`Valor (R$)`}),$.jsxs(`div`,{className:`admin-service-entry__price`,children:[$.jsx(`span`,{children:`R$`}),$.jsx(`input`,{type:`text`,inputMode:`decimal`,value:p,onChange:e=>_(e.target.value.replace(/[^0-9,.]/g,``)),placeholder:`0,00`})]})]}),$.jsxs(`label`,{children:[$.jsx(`span`,{children:`Duração (minutos)`}),$.jsxs(`div`,{className:`admin-service-entry__duration`,children:[$.jsx(`input`,{type:`number`,min:`1`,step:`1`,value:u,onChange:e=>h(e.target.value),placeholder:`90`}),$.jsx(`span`,{children:`minutos`})]})]})]}),$.jsxs(`div`,{className:`admin-service-entry__actions`,children:[$.jsx(`button`,{type:`button`,className:`is-secondary`,disabled:c!==null,onClick:o,children:`Cancelar`}),$.jsx(`button`,{type:`button`,className:`admin-service-entry__save`,disabled:c!==null,onClick:()=>void s(),children:c===null?i===null?`Adicionar serviço`:`Salvar alterações`:`Salvando...`})]})]}),$.jsxs(`section`,{className:`admin-service-list-section`,children:[$.jsxs(`div`,{className:`admin-service-list-section__heading`,children:[$.jsxs(`div`,{children:[$.jsx(`span`,{children:`SERVIÇOS CADASTRADOS`}),$.jsx(`h3`,{children:`Serviços disponíveis`})]}),$.jsx(`strong`,{children:t.length})]}),$.jsx(`div`,{className:`admin-service-cards`,children:t.map(e=>{let t=/reparo/i.test(e.name)?`REPARO`:`ESMALTAÇÃO`;return $.jsxs(`article`,{className:`admin-service-card`,children:[$.jsx(`span`,{className:`admin-service-card__category`,children:t}),$.jsx(`h3`,{children:e.name}),$.jsxs(`p`,{children:[`Duração · `,I(e.duration_minutes)]}),$.jsxs(`div`,{className:`admin-service-card__footer`,children:[$.jsx(`strong`,{children:f(e.price_cents)}),$.jsx(`span`,{className:`admin-service-card__status${e.is_active?` is-active`:``}`,children:e.is_active?`Disponível`:`Indisponível`})]}),$.jsxs(`div`,{className:`admin-service-card__actions`,children:[$.jsx(`button`,{type:`button`,onClick:()=>a(e),children:`Editar`}),$.jsx(`button`,{type:`button`,disabled:l===e.id,"aria-label":`${e.is_active?`Desativar`:`Ativar`} ${e.name}`,onClick:()=>void T(e),children:l===e.id?`Salvando...`:`Disponibilidade`}),$.jsx(`button`,{type:`button`,className:`is-delete`,disabled:r===e.id,onClick:()=>v(t=>t===e.id?null:e.id),children:r===e.id?`Excluindo...`:`Excluir`})]}),m===e.id&&$.jsxs(`div`,{className:`admin-service-delete-confirm`,children:[$.jsx(`span`,{children:`Excluir este serviço? Ele deixará de aparecer para as clientes.`}),$.jsx(`button`,{type:`button`,onClick:()=>v(null),disabled:r===e.id,children:`Cancelar`}),$.jsx(`button`,{type:`button`,onClick:()=>void n(e),disabled:r===e.id,children:r===e.id?`Excluindo...`:`Confirmar exclusão`})]})]},e.id)})})]})]})}function so(){let e=ei(),{adminView:t,appointmentToRestore:n,email:r,handleLogin:i,isAuthenticated:a,isCheckingSession:o,isLoggingIn:s,isRestoringAppointment:c,isSelectedAppointmentEditorInline:l,loginError:u,panelError:d,panelSuccess:f,password:p,passwordResetClient:m,passwordResetError:h,passwordResetSuccess:g,renderSelectedAppointmentEditor:_,restoreCancelledAppointment:v,scrollAdminToTop:y,selectedAdminAppointment:b,setAppointmentToRestore:x,setEmail:S,setPassword:C,setPasswordResetError:w,showAdminBackToTop:T}=e;return o?$.jsxs(`main`,{className:`admin-page`,children:[$.jsx(`style`,{children:ci+oi+si+ti+ni+ri+ai+ii}),$.jsx(`style`,{children:`.admin-manual-week-days, .admin-agenda-date-picker__week-days { display:none !important; } .admin-manual-month-calendar { display:block !important; } .admin-manual-week-picker__month button, .admin-manual-week-picker__top > .admin-manual-week-picker__navs { display:none !important; }`}),$.jsx(`div`,{className:`admin-login`,children:$.jsx(`div`,{className:`admin-loading`,children:`Verificando acesso...`})})]}):a?$.jsxs(`main`,{className:`admin-page`,children:[$.jsx(`style`,{children:ci+oi+si+ti+ni+ri+ai+ii}),$.jsx(`style`,{children:`.admin-manual-week-days, .admin-agenda-date-picker__week-days { display:none !important; } .admin-manual-month-calendar { display:block !important; } .admin-manual-week-picker__month button, .admin-manual-week-picker__top > .admin-manual-week-picker__navs { display:none !important; }`}),$.jsxs(`section`,{className:`admin-panel`,children:[$.jsx(ui,{admin:e}),$.jsx(`div`,{id:`admin-active-content`,className:`admin-active-content-anchor`,"aria-hidden":`true`}),$.jsx(oa,{admin:e}),d&&$.jsx(`p`,{className:`admin-panel__error`,children:d}),f&&$.jsx(`p`,{className:`admin-panel__success`,children:f}),t===`notifications`?$.jsx(aa,{admin:e}):t===`month`?$.jsx(no,{admin:e}):t===`finance`?$.jsx(to,{admin:e}):t===`schedule`?$.jsx(ao,{admin:e}):t===`settings`?$.jsx(oo,{admin:e}):t===`clients`?$.jsx(eo,{admin:e}):t===`new`||t===`waiting`?$.jsx(ro,{admin:e}):t===`blocks`?$.jsx(ca,{admin:e}):null,T&&$.jsx(`button`,{className:`admin-back-to-top`,type:`button`,onClick:y,"aria-label":`Voltar ao topo do painel`,title:`Voltar ao topo`,children:`↑`}),b&&!l&&_(),g&&$.jsx(`div`,{className:`admin-password-reset__toast`,role:`status`,children:g}),h&&!m&&$.jsxs(`div`,{className:`admin-password-reset__toast`,role:`alert`,children:[h,$.jsx(`button`,{type:`button`,onClick:()=>w(``),children:`×`})]}),$.jsx(io,{admin:e}),$.jsx(da,{admin:e}),n&&$.jsx(`div`,{className:`admin-modal-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&!c&&x(null)},children:$.jsxs(`section`,{className:`admin-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`restore-appointment-title`,children:[$.jsxs(`div`,{className:`admin-modal__header`,children:[$.jsxs(`div`,{children:[$.jsx(`h2`,{id:`restore-appointment-title`,children:`Restaurar atendimento?`}),$.jsx(`p`,{children:`Este atendimento foi cancelado. Deseja restaurá-lo como realizado?`})]}),$.jsx(`button`,{className:`admin-modal__close`,type:`button`,disabled:c,onClick:()=>x(null),children:`×`})]}),$.jsxs(`div`,{className:`admin-modal__body`,children:[$.jsx(`p`,{children:`Ele voltará a contar no histórico, nos indicadores e no financeiro conforme as regras normais de um atendimento realizado.`}),$.jsxs(`div`,{className:`admin-modal__actions`,children:[$.jsx(`button`,{className:`close`,type:`button`,disabled:c,onClick:()=>x(null),children:`Cancelar`}),$.jsx(`button`,{className:`admin-primary-button`,type:`button`,disabled:c,onClick:()=>void v(),children:c?`Restaurando...`:`Restaurar como realizado`})]})]})]})}),$.jsx(ua,{admin:e})]})]}):$.jsxs(`main`,{className:`admin-page`,children:[$.jsx(`style`,{children:ci+oi+si+ti+ni+ri+ai+ii}),$.jsx(`style`,{children:`.admin-manual-week-days, .admin-agenda-date-picker__week-days { display:none !important; } .admin-manual-month-calendar { display:block !important; } .admin-manual-week-picker__month button, .admin-manual-week-picker__top > .admin-manual-week-picker__navs { display:none !important; }`}),$.jsx(`div`,{className:`admin-login`,children:$.jsxs(`form`,{className:`admin-login__card`,onSubmit:i,children:[$.jsxs(`div`,{className:`admin-login__brand`,children:[$.jsx(`img`,{className:`admin-login__logo`,src:`/demo/logo-mirian.png?v=3`,alt:`Logo Mirian Silva Nail Design`}),$.jsxs(`div`,{children:[$.jsx(`strong`,{children:`Mirian Silva`}),$.jsx(`span`,{children:`Painel administrativo`})]})]}),$.jsx(`h1`,{children:`Acesso da Mirian`}),$.jsx(`p`,{children:`Entre com o e-mail e a senha cadastrados no Supabase.`}),u&&$.jsx(`p`,{className:`admin-login__error`,children:u}),$.jsxs(`div`,{className:`admin-field`,children:[$.jsx(`label`,{htmlFor:`admin-email`,children:`E-mail`}),$.jsx(`input`,{id:`admin-email`,type:`email`,value:r,onChange:e=>S(e.target.value),required:!0})]}),$.jsxs(`div`,{className:`admin-field`,children:[$.jsx(`label`,{htmlFor:`admin-password`,children:`Senha`}),$.jsx(`input`,{id:`admin-password`,type:`password`,value:p,onChange:e=>C(e.target.value),required:!0})]}),$.jsx(`button`,{className:`admin-primary-button`,type:`submit`,disabled:s,children:s?`Entrando...`:`Entrar no painel`})]})})]})}export{so as AdminPanel};