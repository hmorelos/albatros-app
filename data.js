// data.js - Datos iniciales
const DIAS=["Do","Lu","Ma","Mi","Ju","Vi","Sa"];
const MESES=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const COLORES=["#185FA5","#3B6D11","#993556","#854F0B","#533AB7","#0F6E56","#A32D2D","#444441","#185F5F","#6B3B11"];
const COLORES_L=["#E6F1FB","#EAF3DE","#FBEAF0","#FAEEDA","#EEEDFE","#E1F5EE","#FCEBEB","#F1EFE8","#E1F5F5","#FAF0E6"];
const COL_ORIG={airbnb:"#E8393A",directo:"#185FA5",mary:"#0F6E56",alejandra:"#993556",gestor:"#854F0B",otro:"#533AB7"};
const COL_LAB={airbnb:"Rojo (Airbnb)",directo:"Azul (Directo)",mary:"Verde (Mary)",alejandra:"Rosa (Alejandra)",gestor:"Naranja (Gestor)",otro:"Morado (Otro)"};
const LOGO_B64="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";
const DB_URL="https://script.google.com/macros/s/AKfycbyFF9LLIj9mf7AlumGRecBoUvrJr9AjVeKireu141wSe4gRrYa4mgLNWfu2lJdZvMjr/exec";
const PDF_URL="https://script.google.com/macros/s/AKfycbwQGyi981UZPiJS1-2MNL802YOfPIwSr4e4HkwDQCGIj5OyF1WrZ1QfCFVptP0lOZnz/exec";
const ICAL_BASE="https://hmorelos.github.io/albatros-app/";
const ICAL_UPDT="https://script.google.com/macros/s/AKfycbzedB-wel8IpQ5bF-ebFiNWF4ZNHOPMAODma6hCJkoIBvwrLxfMZbZx6j_5l2UQmKCinw/exec";
const REGL_DEF="https://docs.google.com/document/d/1nDyiRlUJ-Qn-MQCehdVszYFPwVovZ3W1WineLMSrG78/edit?usp=sharing";
const UBI_DEF="https://goo.gl/maps/aUSMKCMqsLnVWdFi9";
const ETQS=["{nombre}","{telefono}","{fecha_entrada}","{fecha_salida}","{dpto}","{depto_nombre}","{personas}","{ubicacion}","{reglamento}","{wifi}","{wifi_pass}","{monto}","{deposito}"];
const SYNC_TAB_MAP={deps_v6:"departamentos",rsvp_v6:"reservas",egr_v6:"egresos",apart_v6:"apartados",usr_v6:"usuarios",tpl_v6:"templates",cfg_v6:"config"};
const PENDING_SYNC_KEY="alb_pending_sync_v1";
const SYNC_BACKOFF_MS=[800,1600,3200];
const RSVP_CHUNK_SIZE=12;
const RSVP_CHUNK_DELAY_MS=120;
const CHUNK_SYNC_DEFAULT=true;
const DEFAULT_USERS=[{user:"Hector",pass:"Ruiz Morelos",rol:"admin"}];
const DEFAULT_TEMPLATES={
  huesped:"Buen dia {nombre} confirmamos tu reserva del {fecha_entrada} al {fecha_salida}, pueden pasar a recoger las llaves del dpto {dpto} en la caseta de vigilancia, check in 3 PM, check out 11 AM.\n\nUBICACION {ubicacion}\nREGLAMENTO {reglamento}\nWiFi: {wifi} | Pass: {wifi_pass}",
  llaves:"Llegada proxima - {depto_nombre}\nHuesped: {nombre}\nEntrada: {fecha_entrada}\nSalida: {fecha_salida}\nPersonas: {personas}\n\nFavor tener el departamento listo.",
  admin:"Nueva llegada - {depto_nombre}\nHuesped: {nombre}\nEntrada: {fecha_entrada}\nSalida: {fecha_salida}\nPersonas: {personas}\n\nFavor coordinar acceso.",
  apartado:"Hola {nombre}, tu fecha del {fecha_entrada} al {fecha_salida} en {depto_nombre} quedo apartada por 24 hrs. Confirma a la brevedad.",
  liberado:"Hola {nombre}, la fecha del {fecha_entrada} al {fecha_salida} en {depto_nombre} fue liberada por vencimiento. Si aun tienes interes contactanos.",
  aseo:"Resumen de aseo\n\n{detalle}\n\nTotal: ${total}"
};
const DEFAULT_CFG={aseo16:250,aseo30:300};
var syncWriteQueue=Promise.resolve();

function ld(k,d){try{return JSON.parse(localStorage.getItem(k)||"null")||d;}catch(e){return d;}}
function getPendingSync(){try{return JSON.parse(localStorage.getItem(PENDING_SYNC_KEY)||"{}")||{};}catch(e){return {};}}
function hasPendingSync(k){return Object.prototype.hasOwnProperty.call(getPendingSync(),k);}
function setPendingSync(k){var pending=getPendingSync();pending[k]={ts:Date.now()};try{localStorage.setItem(PENDING_SYNC_KEY,JSON.stringify(pending));}catch(e){}}
function clearPendingSync(k){var pending=getPendingSync();if(!Object.prototype.hasOwnProperty.call(pending,k))return;delete pending[k];try{localStorage.setItem(PENDING_SYNC_KEY,JSON.stringify(pending));}catch(e){}}
function reservaValida(r){
  return !!(r&&typeof r==="object"&&r.id&&r.dep&&r.huesped&&typeof r.entrada==="string"&&typeof r.salida==="string");
}
function mergeReservasByUpdatedAt(remote,local){
  var map={};
  function stamp(r){return r&&r.updatedAt?new Date(r.updatedAt).getTime():(r&&r.creado?new Date(r.creado).getTime():0);}
  (Array.isArray(remote)?remote:[]).forEach(function(r){if(reservaValida(r))map[r.id]=r;});
  (Array.isArray(local)?local:[]).forEach(function(r){
    if(!reservaValida(r))return;
    var cur=map[r.id];
    if(!cur||stamp(r)>=stamp(cur))map[r.id]=r;
  });
  return Object.keys(map).map(function(k){return map[k];});
}
function reservasRemotasValidas(remote){
  return Array.isArray(remote);
}
function normalizeUsers(list){
  if(!Array.isArray(list)||!list.length)return DEFAULT_USERS.slice();
  var valid=list.filter(function(user){
    return user&&typeof user.user==="string"&&user.user.trim()&&typeof user.pass==="string"&&user.pass.trim();
  });
  return valid.length?valid:DEFAULT_USERS.slice();
}
function normalizeTemplates(value){
  if(!value||typeof value!=="object"||Array.isArray(value))return Object.assign({},DEFAULT_TEMPLATES);
  var out=Object.assign({},DEFAULT_TEMPLATES);
  Object.keys(DEFAULT_TEMPLATES).forEach(function(key){
    var v=value[key];
    if(typeof v==="string"&&v.trim())out[key]=v;
  });
  return out;
}
function normalizeCfg(value){
  if(!value||typeof value!=="object"||Array.isArray(value))return Object.assign({},DEFAULT_CFG);
  var out=Object.assign({},DEFAULT_CFG);
  if(value.aseo16!==undefined){var a16=parseFloat(value.aseo16);if(!isNaN(a16))out.aseo16=a16;}
  if(value.aseo30!==undefined){var a30=parseFloat(value.aseo30);if(!isNaN(a30))out.aseo30=a30;}
  return out;
}
function normalizePendingSyncState(pending){
  if(!pending||typeof pending!=="object")return {};
  var clean={};
  Object.keys(pending).forEach(function(key){
    if(!SYNC_TAB_MAP[key])return;
    var item=pending[key];
    if(item&&typeof item.ts==="number")clean[key]={ts:item.ts};
    else clean[key]={ts:Date.now()};
  });
  return clean;
}
function bootstrapLocalState(){
  try{
    var users=normalizeUsers(ld("usr_v6",DEFAULT_USERS));
    localStorage.setItem("usr_v6",JSON.stringify(users));
  }catch(e){}
  try{
    var pending=normalizePendingSyncState(getPendingSync());
    localStorage.setItem(PENDING_SYNC_KEY,JSON.stringify(pending));
  }catch(e){}
  try{
    var templates=normalizeTemplates(ld("tpl_v6",DEFAULT_TEMPLATES));
    localStorage.setItem("tpl_v6",JSON.stringify(templates));
  }catch(e){}
  try{
    var config=normalizeCfg(ld("cfg_v6",DEFAULT_CFG));
    localStorage.setItem("cfg_v6",JSON.stringify(config));
  }catch(e){}
}
bootstrapLocalState();
function delay(ms){return new Promise(function(resolve){setTimeout(resolve,ms);});}
async function backendReservasCoinciden(expected){
  try{
    var resp=await fetch(DB_URL+"?action=getAll");
    if(!resp.ok)return false;
    var all=await resp.json();
    if(!reservasRemotasValidas(all.reservas))return false;
    var remote=all.reservas;
    if(remote.length!==expected.length)return false;
    var map={};
    remote.forEach(function(r){if(r&&r.id)map[r.id]=r;});
    for(var i=0;i<expected.length;i++){
      var e=expected[i],r=map[e&&e.id];
      if(!r)return false;
      if((r.updatedAt||"")!==(e.updatedAt||""))return false;
      if((r.entrada||"")!==(e.entrada||""))return false;
      if((r.salida||"")!==(e.salida||""))return false;
      if((r.huesped||"")!==(e.huesped||""))return false;
    }
    return true;
  }catch(e){return false;}
}
function setSyncBar(msg,bg,color,hideMs){
  var bar=document.getElementById("sync-bar");
  if(!bar)return;
  bar.textContent=msg;
  bar.style.display="block";
  bar.style.background=bg||"var(--ig)";
  bar.style.color=color||"var(--i)";
  if(setSyncBar._t)clearTimeout(setSyncBar._t);
  if(hideMs){
    setSyncBar._t=setTimeout(function(){bar.style.display="none";},hideMs);
  }
}
// ===== Reservas: la hoja (base de datos) manda =====
// La app ya no sube su lista completa. Guarda solo los cambios hechos en este
// dispositivo (alta, edicion, borrado) y, al sincronizar, lee primero la hoja,
// aplica encima esos cambios y sube el resultado. Asi, lo que se corrija
// directo en la hoja no se pierde.
const RSVP_SNAP_KEY="alb_rsvp_snap_v1"; // ultima copia leida de la hoja
const RSVP_OPS_KEY="alb_rsvp_ops_v1";   // cambios locales aun no subidos
function rsvpStamp(r){return r&&r.updatedAt?new Date(r.updatedAt).getTime():(r&&r.creado?new Date(r.creado).getTime():0);}
function getRsvpOps(){
  var o=ld(RSVP_OPS_KEY,null);
  if(!o||typeof o!=="object")o={};
  if(!o.up||typeof o.up!=="object"||Array.isArray(o.up))o.up={};
  if(!Array.isArray(o.del))o.del=[];
  return o;
}
function setRsvpOps(o){try{localStorage.setItem(RSVP_OPS_KEY,JSON.stringify(o));}catch(e){}}
function rsvpOpsVacias(o){return !Object.keys(o.up).length&&!o.del.length;}
function setRsvpSnap(list){try{localStorage.setItem(RSVP_SNAP_KEY,JSON.stringify(list));}catch(e){}}
// Candado: si a la hoja le faltan varias reservas que ya tenia la ultima vez (y que este dispositivo no borro),
// se considera incompleta (por ejemplo, una subida cortada) y no se toma como buena ni se escribe encima.
var HOJA_MAX_FALTANTES=3;
function hojaIncompleta(remote,ops){
  var snap=ld(RSVP_SNAP_KEY,null);
  if(!Array.isArray(snap)||!Array.isArray(remote))return false;
  var ids={};remote.forEach(function(r){if(r&&r.id)ids[r.id]=true;});
  var borradas=(ops&&Array.isArray(ops.del))?ops.del:[];
  var faltan=snap.filter(function(r){return r&&r.id&&!ids[r.id]&&borradas.indexOf(r.id)<0;});
  return faltan.length>HOJA_MAX_FALTANTES;
}
function avisarHojaIncompleta(){
  setSyncBar("La hoja de reservas parece incompleta. No se guardo nada para no borrar reservas. Avisa antes de seguir.","var(--dg)","var(--d)");
}
function registrarCambiosRsvp(list){
  var snap=ld(RSVP_SNAP_KEY,null);
  if(!Array.isArray(snap))return; // aun no se ha leido la hoja: no se registra nada para no pisarla
  var ops=getRsvpOps(),now=new Date().toISOString(),snapMap={},localIds={};
  snap.forEach(function(r){if(r&&r.id)snapMap[r.id]=r;});
  (Array.isArray(list)?list:[]).forEach(function(r){
    if(!reservaValida(r))return;
    localIds[r.id]=true;
    var s=snapMap[r.id];
    if(s&&JSON.stringify(s)===JSON.stringify(r))return;
    // El cambio siempre queda mas nuevo que lo que hay en la hoja, aunque la hoja traiga una hora adelantada
    if(!s||(s.updatedAt||"")===(r.updatedAt||""))r.updatedAt=new Date(Math.max(Date.parse(now),rsvpStamp(s)+1000)).toISOString();
    ops.up[r.id]=JSON.parse(JSON.stringify(r));
    ops.del=ops.del.filter(function(id){return id!==r.id;});
  });
  Object.keys(snapMap).forEach(function(id){
    if(!localIds[id]){delete ops.up[id];if(ops.del.indexOf(id)<0)ops.del.push(id);}
  });
  setRsvpOps(ops);
}
function applyRsvpOps(remote,ops){
  var order=[],map={};
  (Array.isArray(remote)?remote:[]).forEach(function(r){if(reservaValida(r)&&!map[r.id]){map[r.id]=r;order.push(r.id);}});
  Object.keys(ops.up).forEach(function(id){
    var op=ops.up[id],cur=map[id];
    if(!reservaValida(op))return;
    if(!cur){map[id]=op;order.push(id);}
    else if(rsvpStamp(op)>=rsvpStamp(cur))map[id]=op;
  });
  ops.del.forEach(function(id){delete map[id];});
  return order.filter(function(id){return map[id];}).map(function(id){return map[id];});
}
var rsvpSyncTimer=null;
function sv(k,v){
  if(k==="rsvp_v6")registrarCambiosRsvp(v);
  try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}
  if(SYNC_TAB_MAP[k])setPendingSync(k);
  if(k==="rsvp_v6"){
    if(rsvpSyncTimer)clearTimeout(rsvpSyncTimer);
    rsvpSyncTimer=setTimeout(function(){rsvpSyncTimer=null;syncTab("rsvp_v6",null,{quiet:true});},1500);
  }
}
async function syncReservas(opts){
  opts=opts||{};
  var quiet=!!opts.quiet;
  var ops=getRsvpOps();
  if(rsvpOpsVacias(ops)){clearPendingSync("rsvp_v6");return true;}
  if(opts.keepalive)return false; // al cerrar la app no se sube: los cambios quedan guardados para la siguiente vez
  if(!quiet)setSyncBar("Guardando cambios...","var(--ig)","var(--i)");
  try{
    var ok=false,merged=null,incompleta=false;
    for(var attempt=0;attempt<SYNC_BACKOFF_MS.length;attempt++){
      if(attempt>0)await delay(SYNC_BACKOFF_MS[attempt-1]);
      var resp=await fetch(DB_URL+"?action=getAll");
      if(!resp.ok)continue;
      var all=await resp.json();
      if(!reservasRemotasValidas(all.reservas))continue;
      // Nunca se escribe encima de una hoja incompleta
      if(hojaIncompleta(all.reservas,ops)){incompleta=true;continue;}
      incompleta=false;
      merged=applyRsvpOps(all.reservas,ops);
      // Un solo envio: el servidor reescribe la hoja completa en una sola operacion.
      // (Antes se mandaba en paquetes de 12 y, si el celular pausaba la app a medias, la hoja quedaba incompleta.)
      var res=await sendSyncRequest("reservas",merged,false);
      if(!res.ok)continue;
      await delay(650);
      if(!(await backendReservasCoinciden(merged)))continue;
      ok=true;break;
    }
    if(!ok&&incompleta){avisarHojaIncompleta();return false;}
    if(!ok)throw new Error("Verificacion remota fallida");
    // Quitar de pendientes solo lo que se subio; lo editado durante la subida se queda
    var ops2=getRsvpOps();
    Object.keys(ops.up).forEach(function(id){if(ops2.up[id]&&JSON.stringify(ops2.up[id])===JSON.stringify(ops.up[id]))delete ops2.up[id];});
    ops2.del=ops2.del.filter(function(id){return ops.del.indexOf(id)<0;});
    setRsvpOps(ops2);
    setRsvpSnap(merged);
    rsvps=applyRsvpOps(merged,ops2);
    try{localStorage.setItem("rsvp_v6",JSON.stringify(rsvps));}catch(e){}
    if(rsvpOpsVacias(ops2))clearPendingSync("rsvp_v6");
    if(!quiet)setSyncBar("Cambios sincronizados","var(--sg)","var(--s)",1800);
    return true;
  }catch(e){
    if(!quiet)setSyncBar("No se pudo sincronizar. Los cambios quedaron guardados en este dispositivo y se subiran despues.","var(--wg)","var(--w)");
    return false;
  }
}
function chunkList(list,size){
  var out=[];
  var step=Math.max(1,size||1);
  for(var i=0;i<list.length;i+=step)out.push(list.slice(i,i+step));
  return out;
}
function chunkSyncEnabled(){
  try{
    var flag=localStorage.getItem("alb_chunk_sync_v1");
    if(flag===null)return CHUNK_SYNC_DEFAULT;
    return flag==="1";
  }catch(e){return CHUNK_SYNC_DEFAULT;}
}
async function postSyncPayload(payload,keepalive){
  var raw=JSON.stringify(payload);
  try{
    if(keepalive&&navigator.sendBeacon){
      var beaconOk=navigator.sendBeacon(DB_URL,raw);
      if(beaconOk)return {ok:true,status:202};
    }
    await fetch(DB_URL,{method:"POST",mode:"no-cors",keepalive:!!keepalive,body:raw});
    return {ok:true,status:0,opaque:true};
  }catch(e){}
  return {ok:false,status:0,statusText:"Network error"};
}
async function sendSyncRequest(tab,data,keepalive){
  return postSyncPayload({tab:tab,data:data},keepalive);
}
async function sendReservasInChunks(data,keepalive){
  if(!Array.isArray(data))return {ok:false,status:0,statusText:"Datos invalidos"};
  var chunks=chunkList(data,RSVP_CHUNK_SIZE);
  var totalChunks=chunks.length;
  var start=await postSyncPayload({action:"replaceRowsStart",tab:"reservas",totalRows:data.length,totalChunks:totalChunks},keepalive);
  if(!start.ok)return start;
  for(var i=0;i<chunks.length;i++){
    var part=await postSyncPayload({action:"replaceRowsChunk",tab:"reservas",chunkIndex:i+1,totalChunks:totalChunks,rows:chunks[i]},keepalive);
    if(!part.ok)return part;
    if(i<chunks.length-1)await delay(RSVP_CHUNK_DELAY_MS);
  }
  return postSyncPayload({action:"replaceRowsCommit",tab:"reservas",totalRows:data.length,totalChunks:totalChunks},keepalive);
}
async function runSyncTab(k,v,opts){
  const t=SYNC_TAB_MAP[k];if(!t)return false;
  opts=opts||{};
  if(k==="rsvp_v6")return syncReservas(opts);
  var verify=opts.verify!==false;
  var keepalive=!!opts.keepalive;
  var quiet=!!opts.quiet;
  var useChunked=opts.chunked===true||chunkSyncEnabled();
  var canClearPending=!(k==="rsvp_v6"&&!verify);
  setPendingSync(k);
  if(!quiet)setSyncBar("Guardando cambios...","var(--ig)","var(--i)");
  try{
    var ok=false;
    for(var attempt=0;attempt<SYNC_BACKOFF_MS.length;attempt++){
      if(attempt>0)await delay(SYNC_BACKOFF_MS[attempt-1]);
      var current=v;
      if(!opts.useProvidedData){
        current=ld(k,null);
        if(current===null||current===undefined){clearPendingSync(k);return true;}
      }
      if(k==="rsvp_v6"&&Array.isArray(current)){
        current=current.filter(reservaValida);
      }
      var usedChunks=false;
      if(useChunked&&k==="rsvp_v6"&&Array.isArray(current)&&current.length>RSVP_CHUNK_SIZE){
        var chunkRes=await sendReservasInChunks(current,keepalive);
        if(chunkRes.ok){
          usedChunks=true;
          await delay(700);
          if(!(await backendReservasCoinciden(current))){
            usedChunks=false;
          }
        }
      }
      if(!usedChunks){
        const res=await sendSyncRequest(t,current,keepalive);
        if(!res.ok)throw new Error("HTTP "+res.status);
      }
      if(verify&&k==="rsvp_v6"){
        await delay(650);
        if(await backendReservasCoinciden(current)){ok=true;break;}
      } else {
        ok=true;break;
      }
    }
    if(!ok)throw new Error("Verificacion remota fallida");
    if(canClearPending)clearPendingSync(k);
    if(!quiet)setSyncBar("Cambios sincronizados","var(--sg)","var(--s)",1800);
    return true;
  }catch(e){
    if(!quiet)setSyncBar("No se pudo sincronizar. Los cambios quedaron solo en este dispositivo.","var(--wg)","var(--w)");
    return false;
  }
}
function syncTab(k,v,opts){
  const t=SYNC_TAB_MAP[k];if(!t)return Promise.resolve(false);
  opts=opts||{};
  setPendingSync(k);
  syncWriteQueue=syncWriteQueue.catch(function(){return false;}).then(function(){
    return runSyncTab(k,v,opts);
  });
  return syncWriteQueue;
}
async function retryPendingSync(){
  var pending=getPendingSync(),keys=Object.keys(pending);
  for(var i=0;i<keys.length;i++){
    var k=keys[i],v=ld(k,null);
    if(v===null||v===undefined){clearPendingSync(k);continue;}
    await syncTab(k,v,{useProvidedData:true});
  }
}
function flushPendingSync(){
  var pending=getPendingSync(),keys=Object.keys(pending);
  for(var i=0;i<keys.length;i++){
    var k=keys[i],v=ld(k,null);
    if(v===null||v===undefined){clearPendingSync(k);continue;}
    syncTab(k,v,{verify:false,keepalive:true,quiet:true,useProvidedData:true});
  }
}
async function cargarSheets(){
  const bar=document.getElementById("sync-bar");if(bar){bar.textContent="Sincronizando...";bar.style.display="block";bar.style.background="var(--ig)";bar.style.color="var(--i)";}
  try{
    const r=await fetch(DB_URL+"?action=getAll");const all=await r.json();
    if(Array.isArray(all.departamentos)&&!hasPendingSync("deps_v6"))deps=all.departamentos.map(function(d){return normDep(d);});
    var hojaRota=false;
    if(reservasRemotasValidas(all.reservas)&&hojaIncompleta(all.reservas,getRsvpOps())){
      // La hoja trae muchas menos reservas que la ultima vez: no se toma como buena ni se sube nada
      hojaRota=true;
      avisarHojaIncompleta();
    } else if(reservasRemotasValidas(all.reservas)){
      // La hoja manda; encima solo se aplican los cambios de este dispositivo que no se han subido
      var remotas=all.reservas.filter(reservaValida);
      setRsvpSnap(remotas);
      rsvps=applyRsvpOps(remotas,getRsvpOps());
    } else if(all.reservas!==undefined){
      setSyncBar("Backend invalido: reservas no regreso una lista.","var(--wg)","var(--w)");
    }
    if(Array.isArray(all.egresos)&&!hasPendingSync("egr_v6"))egrs=all.egresos;
    if(Array.isArray(all.apartados)&&!hasPendingSync("apart_v6"))aparts=all.apartados;
    if(Array.isArray(all.usuarios)&&!hasPendingSync("usr_v6"))usrs=normalizeUsers(all.usuarios);
    if(all.templates!==undefined&&!hasPendingSync("tpl_v6"))tpls=normalizeTemplates(all.templates);
    if(all.config!==undefined&&!hasPendingSync("cfg_v6"))cfg=normalizeCfg(all.config);
    ["deps_v6","rsvp_v6","egr_v6","apart_v6","usr_v6","tpl_v6","cfg_v6"].forEach(function(k){
      var mk={deps_v6:deps,rsvp_v6:rsvps,egr_v6:egrs,apart_v6:aparts,usr_v6:usrs,tpl_v6:tpls,cfg_v6:cfg};
      try{localStorage.setItem(k,JSON.stringify(mk[k]));}catch(e){}
    });
    if(hojaRota){
      avisarHojaIncompleta();
    } else if(Object.keys(getPendingSync()).length){
      setSyncBar("Hay cambios pendientes por sincronizar en este dispositivo.","var(--wg)","var(--w)");
    } else if(bar)bar.style.display="none";
  }catch(e){
    if(bar){bar.textContent="Sin conexion - usando datos locales";bar.style.background="var(--wg)";bar.style.color="var(--w)";setTimeout(function(){bar.style.display="none";},3000);}
  }
}

var deps=ld("deps_v6",[
  {id:"dep1",nom:"Albatros 16",num:"16",dir:"Albatros 16, Manzanillo, Colima",color:"#185FA5",colorL:"#E6F1FB",ical:"",icalF:[],icalS:null,ubi:UBI_DEF,acceso:"Pasar a recoger las llaves en la caseta de vigilancia. Check in a partir de las 3 PM, check out antes de las 11 AM.",telL:"",telA:"",wifi:"Albatros 16",wpass:"Ixtapa16",regl:REGL_DEF},
  {id:"dep2",nom:"Albatros 30",num:"30",dir:"Albatros 30, Manzanillo, Colima",color:"#3B6D11",colorL:"#EAF3DE",ical:"",icalF:[],icalS:null,ubi:UBI_DEF,acceso:"Pasar a recoger las llaves en la caseta de vigilancia. Check in a partir de las 3 PM, check out antes de las 11 AM.",telL:"",telA:"",wifi:"Albatros 30",wpass:"Ixtapa30",regl:REGL_DEF}
]);
var rsvps=ld("rsvp_v6",[]).filter(reservaValida);
var egrs=ld("egr_v6",[]);
var aparts=ld("apart_v6",[]);
var usrs=normalizeUsers(ld("usr_v6",DEFAULT_USERS));
var tpls=normalizeTemplates(ld("tpl_v6",DEFAULT_TEMPLATES));
var cfg=normalizeCfg(ld("cfg_v6",DEFAULT_CFG));

var HISTORICAS=[
  {id:"h1",huesped:"Guillermo Gaytan",telefono:"526563546756",dep:"dep1",personas:6,entrada:"2026-07-03",salida:"2026-07-06",precio:1204.28,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h2",huesped:"Raul Gutierrez Quintanilla",telefono:"524424067215",dep:"dep2",personas:9,entrada:"2026-07-06",salida:"2026-07-10",precio:2100.00,deposito:0,origen:"directo",colorReserva:"#185FA5",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h3",huesped:"Raul Gutierrez Alvarez",telefono:"524424067215",dep:"dep1",personas:6,entrada:"2026-07-06",salida:"2026-07-10",precio:1400.00,deposito:0,origen:"directo",colorReserva:"#185FA5",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h4",huesped:"Hernan Ruiz Morelos",telefono:"524427485277",dep:"dep2",personas:9,entrada:"2026-07-10",salida:"2026-07-14",precio:0.01,deposito:0,origen:"directo",colorReserva:"#185FA5",pago:"liquidada",anticipo:0,notas:"Uso familiar",mensajes:{},correo:""},
  {id:"h5",huesped:"Hernan Ruiz Morelos",telefono:"524427485277",dep:"dep1",personas:6,entrada:"2026-07-10",salida:"2026-07-14",precio:0.10,deposito:0,origen:"directo",colorReserva:"#185FA5",pago:"liquidada",anticipo:0,notas:"Uso familiar",mensajes:{},correo:""},
  {id:"h6",huesped:"Rodrigo Sanchez Anguiano",telefono:"525555092940",dep:"dep2",personas:9,entrada:"2026-07-14",salida:"2026-07-18",precio:1775.02,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h7",huesped:"Ernesto Lopez",telefono:"524432731925",dep:"dep1",personas:6,entrada:"2026-07-15",salida:"2026-07-16",precio:1196.16,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h8",huesped:"Sara Mota Mora",telefono:"+524494482368",dep:"dep1",personas:6,entrada:"2026-07-16",salida:"2026-07-19",precio:1413.98,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h9",huesped:"Lizeth Gomez Aguilar",telefono:"524522106728",dep:"dep2",personas:9,entrada:"2026-07-18",salida:"2026-07-21",precio:5427.86,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h10",huesped:"Moises Lopez Fonseca",telefono:"524439441314",dep:"dep1",personas:6,entrada:"2026-07-19",salida:"2026-07-20",precio:1213.25,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h11",huesped:"Alejandra Morelos Borja",telefono:"524433902013",dep:"dep2",personas:9,entrada:"2026-07-20",salida:"2026-07-24",precio:300.00,deposito:0,origen:"alejandra",colorReserva:"#993556",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h12",huesped:"Liliana Marusa Castillo Bugallo",telefono:"525625470442",dep:"dep1",personas:6,entrada:"2026-07-20",salida:"2026-07-22",precio:2844.72,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h13",huesped:"Sandra Moyao",telefono:"527471213394",dep:"dep2",personas:7,entrada:"2026-07-22",salida:"2026-07-24",precio:1815.60,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h14",huesped:"Carla Esquivel",telefono:"527321113143",dep:"dep1",personas:6,entrada:"2026-07-22",salida:"2026-07-24",precio:1204.71,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h15",huesped:"Imelda Guadalupe Cruz Vizcaino",telefono:"523317930779",dep:"dep1",personas:6,entrada:"2026-07-24",salida:"2026-07-26",precio:5729.64,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h16",huesped:"Karina Sanchez Munoz",telefono:"523338094204",dep:"dep2",personas:9,entrada:"2026-07-24",salida:"2026-07-28",precio:2115.95,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h17",huesped:"Daniela Yuritxi Mendez Bernal",telefono:"524691420746",dep:"dep2",personas:9,entrada:"2026-07-28",salida:"2026-07-31",precio:2154.48,deposito:0,origen:"airbnb",colorReserva:"#E8393A",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""},
  {id:"h18",huesped:"Fernando Esquivias Vargas",telefono:"524611007174",dep:"dep1",personas:6,entrada:"2026-07-29",salida:"2026-08-01",precio:1400.00,deposito:0,origen:"directo",colorReserva:"#185FA5",pago:"liquidada",anticipo:0,notas:"",mensajes:{},correo:""}
];

function cargarHistoricas(){
  if(ld("hist_v1",false))return;
  HISTORICAS.forEach(function(h){
    if(!rsvps.find(function(r){return r.huesped===h.huesped&&r.entrada===h.entrada&&r.dep===h.dep;}))
      rsvps.push(h);
  });
  sv("rsvp_v6",rsvps);
  sv("hist_v1",true);
}

// MIGRACIÓN de estructura anterior a la nueva — corre ANTES de renderizar
(function migrarDeps(){
  var necesita=deps.find(function(d){return (d.nombre&&!d.nom)||(!d.nom);});
  if(!necesita)return;
  deps=deps.map(function(d){
    var id=d.id||"";
    return {
      id:id,
      nom:d.nombre||d.nom||"",
      num:d.num||"",
      dir:d.direccion||d.dir||"",
      color:d.color||"#185FA5",
      colorL:d.colorLight||d.colorL||"#E6F1FB",
      ical:d.icalUrl||d.ical||"",
      icalF:d.icalFechas||d.icalF||[],
      icalS:d.icalSync||d.icalS||null,
      ubi:d.ubicacion||d.ubi||UBI_DEF,
      acceso:d.acceso||"",
      telL:d.telLlaves||d.telL||"",
      telA:d.telAdmin||d.telA||"",
      wifi:d.wifi||"",
      wpass:d.wifiPass||d.wpass||"",
      regl:d.reglamento||d.regl||REGL_DEF
    };
  });
  localStorage.setItem("deps_v6",JSON.stringify(deps));
})();

// Auto-asignar iCal de GitHub para dep1 y dep2
(function asignarIcal(){
  var cambio=false;
  deps.forEach(function(d){
    if(d.id==="dep1"&&!d.ical){d.ical=ICAL_BASE+"albatros16.ics";cambio=true;}
    if(d.id==="dep2"&&!d.ical){d.ical=ICAL_BASE+"albatros30.ics";cambio=true;}
  });
  if(cambio)localStorage.setItem("deps_v6",JSON.stringify(deps));
})();

function normDep(d){
  if(!d)return d;
  d.nom=d.nom||d.nombre||"";
  d.dir=d.dir||d.direccion||"";
  d.colorL=d.colorL||d.colorLight||"#E6F1FB";
  d.ical=d.ical||d.icalUrl||"";
  d.icalAirbnb=d.icalAirbnb||"";
  if(!d.icalAirbnb&&d.ical&&/airbnb\.|\/calendar\/ical\//i.test(d.ical))d.icalAirbnb=d.ical;
  d.icalF=d.icalF||d.icalFechas||[];
  d.icalS=d.icalS||d.icalSync||null;
  d.ubi=d.ubi||d.ubicacion||UBI_DEF;
  d.telL=d.telL||d.telLlaves||"";
  d.telA=d.telA||d.telAdmin||"";
  d.wpass=d.wpass||d.wifiPass||"";
  d.regl=d.regl||d.reglamento||REGL_DEF;
  if(d.id==="dep1"&&!d.ical)d.ical=ICAL_BASE+"albatros16.ics";
  if(d.id==="dep2"&&!d.ical)d.ical=ICAL_BASE+"albatros30.ics";
  return d;
}
deps=deps.map(normDep);

// MIGRACION: mover links Airbnb del campo antiguo `ical` al nuevo `icalAirbnb`
(function migrarIcalAirbnb(){
  var cambio=false;
  deps.forEach(function(d){
    if(!d.icalAirbnb&&d.ical&&/airbnb\.|\/calendar\/ical\//i.test(d.ical)){
      d.icalAirbnb=d.ical;
      cambio=true;
    }
  });
  if(cambio)localStorage.setItem("deps_v6",JSON.stringify(deps));
})();
