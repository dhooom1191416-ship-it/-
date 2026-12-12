
const ADMIN96_KEY='beit-salloum-admin-v96', CYCLE96_KEY='beit-salloum-cycle-v96';
let admin96Ops=[], admin96Problems=[], admin96StorageOK=true;
function admin96Read(key,otherwise){try{return JSON.parse(localStorage.getItem(key)||'null')??otherwise}catch(e){return otherwise}}
function admin96Write(key,val){try{localStorage.setItem(key,JSON.stringify(val));return true}catch(e){admin96StorageOK=false;return false}}
{const embedded=JSON.parse(document.getElementById('admin96-data').textContent), local=admin96Read(ADMIN96_KEY,[]);const seen=new Set();for(const op of [...embedded,...(Array.isArray(local)?local:[])])if(op&&typeof op.uid==='string'&&!seen.has(op.uid)){seen.add(op.uid);admin96Ops.push(op)}}
function admin96Fingerprint(q){const s=JSON.stringify(q);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)+':'+s.length;}
function admin96Apply(bank,names){for(const op of admin96Ops){if(!names.includes(op.cat))continue;const a=bank[op.cat]?.[op.p];if(!Array.isArray(a)){admin96Problems.push(op);continue;}if(op.type==='add'){a.push(op.q);continue}const i=a.findIndex(q=>admin96Fingerprint(q)===op.before);if(i<0){admin96Problems.push(op);continue;}if(op.type==='edit')a[i]=op.q;else if(op.type==='delete')a.splice(i,1);}}
