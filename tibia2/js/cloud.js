/* Nube de Tibia 2.0: inicio de sesión con Google + respaldo del personaje (Firebase del proyecto Ciudad OnlyCrash).
   La configuración de Firebase es pública (la seguridad está en las reglas). Si algo falla, el juego sigue guardando en el navegador. */
const CFG={apiKey:"AIzaSyC-jg-0ZUwjVeDyP_8EWNSMPf6KNDFaXyQ",authDomain:"ciudad-onlycrash.firebaseapp.com",projectId:"ciudad-onlycrash",appId:"1:973301798555:web:22b39f9461658c0aa7183e"};
const V='10.14.1',B='https://www.gstatic.com/firebasejs/'+V+'/';
window.CLOUD={user:null,ready:false,err:'',last:0,busy:false,_d:0,_cb:[],on(f){this._cb.push(f)},dirty(){this._d=1},
  async signIn(){throw new Error('nube no disponible')},async push(){return false},async pull(){return null},async signOut(){}};
function fire(){CLOUD._cb.forEach(f=>{try{f(CLOUD.user)}catch(e){}})}
try{
  const [A,AU,FS]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);
  const app=A.initializeApp(CFG,'tibia2'),auth=AU.getAuth(app),db=FS.getFirestore(app);
  CLOUD.ready=true;
  const ref=()=>FS.doc(db,'tibia2',auth.currentUser.uid);
  AU.onAuthStateChanged(auth,u=>{CLOUD.user=u&&!u.isAnonymous?{uid:u.uid,name:u.displayName||'',email:u.email||''}:null;fire()});
  CLOUD.signIn=async()=>{const p=new AU.GoogleAuthProvider();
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
  try{await AU.getRedirectResult(auth)}catch(e){}
}catch(e){CLOUD.err='offline';CLOUD.ready=false}
window.dispatchEvent(new Event('cloud-ready'));
