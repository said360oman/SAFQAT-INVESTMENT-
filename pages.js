const route=new URLSearchParams(location.search).get('page')
function extra(){
 const url=key=>'?page='+key+'&lang='+(ar?'ar':'en')
 let nav=document.querySelector('nav')
 let home=url('home')
 for(const el of document.querySelectorAll('header a')) el.href=home+el.getAttribute('href')
 const oman=tr('About Oman','عن عُمان'),news=tr('Business news','أخبار الأعمال')
 nav.innerHTML='<a href="'+home+'">'+tr('Home','الرئيسية')+'</a>'+nav.innerHTML+'<a href="'+url('oman')+'">'+oman+'</a><a href="'+url('news')+'">'+news+'</a>'
 if(route!=='oman'&&route!=='news')return
 document.querySelectorAll('main,.stats,section').forEach(el=>el.remove())
 const panel=document.createElement('div')
 panel.className='feature'
 document.querySelector('header').after(panel)
 const link=(href,name)=>'<a class="source" target="_blank" rel="noopener" href="'+href+'">'+name+'</a>'
 const title=route==='oman'?oman:news
 document.title=title+' | '+tr('Safqat Investment','صفقات للإستثمار')
 panel.innerHTML='<div class="tag">'+tr('Safqat Investment','صفقات للإستثمار')+'</div><h1>'+title+'</h1>'
 if(route==='news'){
 const items=approvedReports.filter(x=>x.approved===true&&x.ar?.headline&&x.en?.headline&&x.en.summary&&x.ar.summary&&x.date&&x.publisher&&/^https:\/\//.test(x.url)).slice(0,5)
 panel.innerHTML+='<p>'+tr('Selected reports on property, investment and trade in Oman. Each story links to its original source.','تقارير مختارة عن العقارات والاستثمار والتجارة في سلطنة عُمان، مع رابط للمصدر الأصلي لكل خبر.')+'</p>'
 if(!items.length)panel.innerHTML+='<div class="empty">'+tr('The first edition is in preparation.','العدد الأول قيد الإعداد.')+'</div>'
 for(const x of items){
 let story=tr(x.en,x.ar)
 const photo=x.photo
 const caption=photo?tr(photo.en,photo.ar):''
 const image=photo?'<figure><a href="'+photo.source+'" target="_blank" rel="noopener"><img src="'+photo.file+'" alt="'+caption+'"></a><figcaption>'+caption+(photo.illustrative?tr(' (illustrative)',' (صورة توضيحية)'):'')+'<br>'+link(photo.source,'<bdi>'+photo.credit+'</bdi>')+(photo.code?' / '+link('https://creativecommons.org/licenses/'+photo.code+'/',photo.license):'')+'</figcaption></figure>':''
 panel.innerHTML+='<article class="'+(photo?'report':'')+'">'+image+'<div><time datetime="'+x.date+'">'+new Date(x.date+'T12:00:00Z').toLocaleDateString(ar?'ar-OM':'en-GB',{dateStyle:'long'})+'</time><h2>'+story.headline+'</h2><p>'+story.summary+'</p>'+link(x.url,tr('Verify source · ','تحقق من المصدر · ')+x.publisher)+'</div></article>'
 }
 panel.innerHTML+=link(url('oman'),oman)
 return
 }
 const sections={heritage:tr('Heritage & culture','التراث والثقافة'),ports:tr('Ports','الموانئ'),industry:tr('Industry','الصناعة'),events:tr('Oman Convention & Exhibition Centre','مركز عُمان للمؤتمرات والمعارض'),city:tr('Sultan Haitham City','مدينة السلطان هيثم')}
 const ids=[...new Set(features.map(x=>x.group))]
 panel.innerHTML+='<div class="guide">'+ids.map(id=>'<a href="#'+id+'">'+sections[id]+'</a>').join('')+'</div>'+ids.map(id=>'<div class="album" id="'+id+'"><h2>'+sections[id]+'</h2><div class="photos">'+features.filter(x=>x.group===id).map(x=>'<figure><a href="'+x.file+'" target="_blank"><img src="'+x.file+'" alt="'+tr(...x.h)+'"></a><figcaption><h3>'+tr(...x.h)+'</h3><p>'+tr(...x.s)+'</p>'+link(x.url,tr(...x.by))+(x.code?' · '+link(x.source,x.credit)+' · '+link('https://creativecommons.org/licenses/'+x.code+'/',x.license)+' · '+tr('cropped','اقتصاص'):'')+'</figcaption></figure>').join('')+'</div></div>').join('')+link(url('news'),news)
}
