const find=s=>document.querySelector(s), search=find('#busca'),qr=find('#qr'),pad=find('canvas');
if(search)search.oninput=()=>document.querySelectorAll('tr:not(:first-child)').forEach(r=>r.hidden=!r.innerText.toLowerCase().includes(search.value.toLowerCase())&&!r.textContent.toLowerCase().includes(search.value.toLowerCase()));
if(qr){const code=qrcode(0,'M');code.addData(qr.href);code.make();qr.insertAdjacentHTML('afterbegin',code.createImgTag(5,20));}
document.querySelectorAll('.print').forEach(b=>b.onclick=()=>window.print());
if(pad){
 const ctx=pad.getContext('2d'), field=find('[name=desenho]');
 let down=false;
 function point(e){const b=pad.getBoundingClientRect();return [(e.clientX-b.left)*600/b.width,(e.clientY-b.top)*200/b.height]}
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);down=true;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(...point(e))};
 pad.onpointermove=e=>{if(down){ctx.lineTo(...point(e));ctx.stroke();field.value=pad.toDataURL()}};
 pad.onpointerup=pad.onpointercancel=()=>down=false;
 find('#limpar').onclick=()=>{ctx.clearRect(0,0,600,200);field.value=''};
}
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',()=>{
 f.querySelectorAll('[data-item]').forEach(el=>{if(!Number(el.value))el.disabled=true})
}));
const photo=find('[name=foto]');
if(photo)photo.onchange=async()=>{
 const file=photo.files[0];if(!file)return;
 const btn=photo.form.querySelector('button:not([type])');btn.disabled=true;
 try{
 const bitmap=await createImageBitmap(file),scale=Math.min(1,1280/Math.max(bitmap.width,bitmap.height));
 const c=document.createElement('canvas');c.width=bitmap.width*scale;c.height=bitmap.height*scale;
 c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);
 const jpg=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.82));
 const dt=new DataTransfer();dt.items.add(new File([jpg],'foto.jpg',{type:'image/jpeg'}));photo.files=dt.files;
 }finally{btn.disabled=false}
};
