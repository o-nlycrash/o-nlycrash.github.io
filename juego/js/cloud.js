/* Nube del juego: inicio de sesión con Google + respaldo del personaje (Firebase del proyecto Ciudad OnlyCrash).
   La configuración de Firebase es pública (la seguridad está en las reglas). Si algo falla, el juego sigue guardando en el navegador. */
const CFG={apiKey:"AIzaSyC-jg-0ZUwjVeDyP_8EWNSMPf6KNDFaXyQ",authDomain:"ciudad-onlycrash.firebaseapp.com",projectId:"ciudad-onlycrash",appId:"1:973301798555:web:22b39f9461658c0aa7183e",databaseURL:"https://ciudad-onlycrash-default-rtdb.firebaseio.com"};
const V='10.14.1',B='https://www.gstatic.com/firebasejs/'+V+'/';
window.CLOUD={user:null,ready:false,err:'',last:0,busy:false,_d:0,_cb:[],on(f){this._cb.push(f)},dirty(){this._d=1},
  async signIn(){throw new Error('nube no disponible')},async push(){return false},async pull(){return null},async signOut(){}};
function fire(){CLOUD._cb.forEach(f=>{try{f(CLOUD.user)}catch(e){}})}
try{
  const [A,AU,FS,DB,FN]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js'),import(B+'firebase-database.js'),import(B+'firebase-functions.js').catch(()=>null)]);
  const app=A.initializeApp(CFG,'tibia2'),auth=AU.getAuth(app),db=FS.getFirestore(app);
  CLOUD.ready=true;
  /* en línea: todos entran como invitados anónimos (si no hay sesión) para verse en tiempo real */
  CLOUD.uid=()=>auth.currentUser?auth.currentUser.uid:null;
  auth.authStateReady().then(async()=>{if(!auth.currentUser){try{await AU.signInAnonymously(auth)}catch(e){CLOUD.rtErr=(e&&e.code)||String(e)}}
    try{CLOUD.rt={db:DB.getDatabase(app),DB}}catch(e){CLOUD.rtErr=(e&&e.code)||String(e)}
    window.dispatchEvent(new Event('rt-ready'))});
  const ref=()=>FS.doc(db,'tibia2',auth.currentUser.uid);
  AU.onAuthStateChanged(auth,u=>{CLOUD.user=u&&!u.isAnonymous?{uid:u.uid,name:u.displayName||'',email:u.email||''}:null;fire()});
  CLOUD.signIn=async()=>{const p=new AU.GoogleAuthProvider();try{ONL.leave()}catch(e){}
    try{await AU.signInWithPopup(auth,p)}catch(e){
      if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'))return AU.signInWithRedirect(auth,p);
      if(e&&(e.code==='auth/popup-closed-by-user'||e.code==='auth/cancelled-popup-request'))return false;
      CLOUD.err=(e&&e.code)||String(e);throw e}
    return true};
  CLOUD.signOut=async()=>{await AU.signOut(auth)};
  /* guarda el personaje en la nube: devuelve true si se pudo */
  CLOUD.push=async(json,meta)=>{if(!auth.currentUser||CLOUD.user===null)return false;
    try{CLOUD.busy=true;await FS.setDoc(ref(),{d:json,t:Date.now(),n:(meta&&meta.n)||'',lv:(meta&&meta.lv)||1});CLOUD.last=Date.now();CLOUD._d=0;CLOUD.err='';return true}
    catch(e){CLOUD.err=(e&&e.code)||String(e);return false}finally{CLOUD.busy=false}};
  CLOUD.pull=async()=>{if(!auth.currentUser)return null;try{const s=await FS.getDoc(ref());CLOUD.err='';return s.exists()?s.data():null}catch(e){CLOUD.err=(e&&e.code)||String(e);return null}};
  /* tienda (dinero real, Stripe Checkout): el servidor decide el precio; aquí solo se pide el pago y se leen las compras */
  CLOUD.buy=async(pack,nick)=>{if(!CLOUD.user||!FN)throw new Error('sin sesión');const f=FN.httpsCallable(FN.getFunctions(app,'us-central1'),'crearPago');const r=await f({pack,nick});return r.data.url};
  CLOUD.shopSync=async()=>{if(!CLOUD.user||!auth.currentUser)return null;try{if(FN){try{await FN.httpsCallable(FN.getFunctions(app,'us-central1'),'revisarPagos')()}catch(e){}}const s=await FS.getDoc(FS.doc(db,'tienda2',auth.currentUser.uid));return s.exists()?(s.data().prem||[]):[]}catch(e){return null}};
  /* perfil del juego anterior (colección players, solo lectura, del mismo usuario de Google) */
  CLOUD.oldProfile=async()=>{if(!CLOUD.user||!auth.currentUser)return null;try{const s=await FS.getDoc(FS.doc(db,'players',auth.currentUser.uid));return s.exists()?s.data():null}catch(e){CLOUD.err=(e&&e.code)||String(e);return null}};
  try{await AU.getRedirectResult(auth)}catch(e){}
}catch(e){CLOUD.err='offline';CLOUD.ready=false}
window.dispatchEvent(new Event('cloud-ready'));
