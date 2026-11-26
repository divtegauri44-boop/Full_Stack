const API='http://localhost:5000';
const form=document.querySelector('#dataForm'), output=document.querySelector('#output'), msg=document.querySelector('#msg');
async function load(){
 try{let url=API+'/api/books'; const search=document.querySelector('#search').value;
 if(search && 'Q02'==='Q01') url+='?search='+encodeURIComponent(search);
 const r=await fetch(url); const data=await r.json(); output.textContent=JSON.stringify(data,null,2);}
 catch(e){msg.textContent='Start backend and MongoDB first.';}
}
document.querySelector('#load').onclick=load;
form.onsubmit=async e=>{e.preventDefault();let data=Object.fromEntries(new FormData(form).entries());
 for(const k of Object.keys(data)) if(['marks','price','amount','quantity','capacity'].includes(k)) data[k]=Number(data[k]);
 try{
 let url=API+'/api/books', method='POST';
url=API+'/api/cart'; data.kind='cart';
let r=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});let result=await r.json();msg.textContent=result.message||'Saved';output.textContent=JSON.stringify(result,null,2);form.reset();load();
 }catch(err){msg.textContent='Error: '+err.message;}
};
