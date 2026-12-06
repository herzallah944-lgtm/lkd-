(function(){
var C=window.CONFIG,PAGE=document.body.dataset.page;
var CATS={shawarma:'شاورما',grills:'مشويات',family:'وجبات عائلية'};
var $=function(s){return document.querySelector(s)};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var wa=function(t){return 'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t)};
var cart={};try{cart=JSON.parse(localStorage.getItem('nh_cart')||'{}')}catch(e){}
var save=function(){try{localStorage.setItem('nh_cart',JSON.stringify(cart))}catch(e){}};
var items=function(){return (window.MENU||[]).filter(function(m){return m.on!==false})};
var FL='<svg class="fl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/></svg>';
function chrome(){
 var h=$('#hdr');if(h)h.innerHTML='<header class="top"><a href="index.html" class="logo">'+FL+'<span>'+esc(C.name)+'</span></a><nav class="links" aria-label="التنقل"><a href="index.html">الرئيسية</a><a href="menu.html">المنيو</a><a href="about.html">من نحن</a><a href="contact.html">اتصل بنا</a></nav><a href="index.html#order" class="btn gold">اطلب الآن</a></header>';
 var f=$('#ftr');if(f)f.innerHTML='<footer class="ft" id="contact"><div><h3>'+esc(C.name)+'</h3>مشويات وشاورما على الحطب</div><div><h3>العنوان</h3>'+esc(C.address)+'</div><div><h3>ساعات العمل</h3>'+esc(C.hours)+'</div><div><h3>تواصل</h3><a class="gd" href="'+wa('السلام عليكم')+'" target="_blank" rel="noopener">واتساب</a> · <a class="gd" href="'+esc(C.instagram)+'" target="_blank" rel="noopener">إنستغرام</a></div><div class="cp">© '+esc(C.name)+' – جميع الحقوق محفوظة</div></footer>';

 if(h){var ic={home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',menu:'<path d="M5 3v8a3 3 0 0 0 3 3v7M8 3v6M11 3v8a3 3 0 0 1-3 3M17 21V3c-2 1-3 4-3 8h3"/>',about:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',contact:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',order:'<path d="M6 7h13l-1.5 9H8z"/><path d="M6 7L5 3H2M9 20.5h.01M17 20.5h.01"/>'};
 var tabs=[['index.html','home','الرئيسية'],['menu.html','menu','المنيو'],['index.html#order','order','اطلب'],['about.html','about','من نحن'],['contact.html','contact','اتصل بنا']];
 var n=document.createElement('nav');n.className='tabbar';n.setAttribute('aria-label','الأقسام');
 n.innerHTML=tabs.map(function(t){return '<a href="'+t[0]+'"'+(t[1]==PAGE?' class="on" aria-current="page"':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ic[t[1]]+'</svg>'+t[2]+'</a>'}).join('');
 document.body.appendChild(n);}
 document.querySelectorAll('#waQuick').forEach(function(a){a.href=wa('السلام عليكم، أود الاستفسار وطلب وجبة من '+C.name)});
}
function card(m){return '<article class="card dish"><span class="gd">'+CATS[m.cat]+'</span><h3>'+esc(m.name)+'</h3><p>'+esc(m.desc)+'</p><div class="pr"><b>'+m.price+' ₪</b><button class="btn gold" data-add="'+m.id+'">أضف للطلب</button></div></article>'}
var filter='all';
function renderHome(){
 var f=$('#filters');if(!f)return;
 f.innerHTML=[['all','الكل'],['shawarma','شاورما'],['grills','مشويات'],['family','وجبات عائلية']].map(function(x){return '<button class="chip'+(filter==x[0]?' on':'')+'" aria-pressed="'+(filter==x[0])+'" data-f="'+x[0]+'">'+x[1]+'</button>'}).join('');
 $('#grid').innerHTML=items().filter(function(m){return filter=='all'||m.cat==filter}).map(card).join('');
}
function renderCalc(){
 var r=$('#rows');if(!r)return;
 r.innerHTML=items().map(function(m){return '<div class="line"><div><b>'+esc(m.name)+'</b><br><small class="mu">'+m.price+' ₪ للواحدة</small></div><div class="row"><button class="qb" aria-label="تقليل" data-q="'+m.id+'" data-d="-1">−</button><b aria-live="polite" style="min-width:30px;text-align:center">'+(cart[m.id]||0)+'</b><button class="qb" aria-label="زيادة" data-q="'+m.id+'" data-d="1">+</button></div></div>'}).join('');
 var tot=0,ls=[];items().forEach(function(m){var q=cart[m.id]||0;if(q){tot+=q*m.price;ls.push({t:m.name+' × '+q,s:q*m.price})}});
 $('#lines').innerHTML=ls.length?ls.map(function(l){return '<div class="row between"><span>'+esc(l.t)+'</span><span>'+l.s+' ₪</span></div>'}).join(''):'<p class="mu">لم تضف أي وجبة بعد.</p>';
 $('#total').textContent=tot+' ₪';
 var a=$('#send');a.classList.toggle('dis',!ls.length);
 a.href=ls.length?wa('السلام عليكم، أود طلب:\n'+ls.map(function(l){return '- '+l.t+' = '+l.s+' ₪'}).join('\n')+'\nالمجموع: '+tot+' ₪'):'#';
}
function renderFull(){
 var f=$('#full');if(!f)return;
 f.innerHTML=Object.keys(CATS).map(function(k){var l=items().filter(function(m){return m.cat==k});return l.length?'<section class="stack"><h2 class="gd">'+CATS[k]+'</h2><div class="grid">'+l.map(card).join('')+'</div></section>':''}).join('');
}
function all(){renderHome();renderCalc();renderFull()}
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-f],[data-add],[data-q]');if(!t)return;
 if(t.dataset.f){filter=t.dataset.f;renderHome()}
 else if(t.dataset.add){cart[t.dataset.add]=(cart[t.dataset.add]||0)+1;save();t.textContent='تمت الإضافة ✓';renderCalc();setTimeout(function(){t.textContent='أضف للطلب'},900)}
 else if(t.dataset.q){cart[t.dataset.q]=Math.max(0,(cart[t.dataset.q]||0)+Number(t.dataset.d));save();renderCalc()}
});
function contact(){
 var f=$('#cf');if(!f)return;
 $('#cAddr').textContent=C.address;$('#cHours').textContent=C.hours;$('#cPhone').textContent='+'+C.whatsapp;
 f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);window.open(wa('الاسم: '+d.get('n')+'\nالهاتف: '+d.get('p')+'\n'+d.get('m')),'_blank')});
}
function dl(name,txt){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/javascript'}));a.download=name;a.click()}
function admin(){
 var tb=$('#atb');if(!tb)return;
 var list=JSON.parse(JSON.stringify(window.MENU||[]));
 function draw(){tb.innerHTML=list.map(function(m,i){return '<tr><td><input class="in" data-i="'+i+'" data-k="name" value="'+esc(m.name)+'" aria-label="الاسم"></td><td><select class="in" data-i="'+i+'" data-k="cat" aria-label="التصنيف">'+Object.keys(CATS).map(function(k){return '<option value="'+k+'"'+(m.cat==k?' selected':'')+'>'+CATS[k]+'</option>'}).join('')+'</select></td><td><input class="in" type="number" min="0" data-i="'+i+'" data-k="price" value="'+m.price+'" aria-label="السعر"></td><td><input class="in" data-i="'+i+'" data-k="desc" value="'+esc(m.desc)+'" aria-label="الوصف"></td><td><input type="checkbox" data-i="'+i+'" data-k="on"'+(m.on!==false?' checked':'')+' aria-label="متاح"></td><td><button class="btn" data-del="'+i+'">حذف</button></td></tr>'}).join('')}
 tb.addEventListener('input',function(e){var t=e.target,i=t.dataset.i;if(i==null)return;list[i][t.dataset.k]=t.type=='checkbox'?t.checked:(t.dataset.k=='price'?Number(t.value):t.value)});
 tb.addEventListener('click',function(e){var d=e.target.dataset.del;if(d!=null&&confirm('حذف هذه الوجبة؟')){list.splice(d,1);draw()}});
 $('#addItem').onclick=function(){list.push({id:'i'+Date.now(),cat:'shawarma',name:'وجبة جديدة',desc:'',price:0,on:true});draw()};
 $('#dlMenu').onclick=function(){dl('menu.js','window.MENU = '+JSON.stringify(list,null,2)+';\n')};
 var f=$('#cfg');['whatsapp','address','hours','instagram'].forEach(function(k){f.elements[k].value=C[k]||''});
 f.addEventListener('submit',function(e){e.preventDefault();var o=Object.assign({},C);['whatsapp','address','hours','instagram'].forEach(function(k){o[k]=f.elements[k].value});dl('config.js','window.CONFIG = '+JSON.stringify(o,null,2)+';\n')});
 draw();
}
chrome();all();contact();admin();
window.addEventListener('load',function(){var l=$('#loader');if(l){l.classList.add('done');setTimeout(function(){l.remove()},500)}});
setTimeout(function(){var l=$('#loader');if(l)l.classList.add('done')},3000);
})();
