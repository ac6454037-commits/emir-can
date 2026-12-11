/* SİBERKALKAN book library interface */
let currentBookId=null;
const bookProgressKey="siberkalkan-book-progress-v1";
function renderBookLibrary(){
 const lang=languageSelect.value,books=window.SIBERKALKAN_BOOKS||[],grid=document.getElementById("bookGrid");
 if(!grid)return;
 const labels={tr:["İçerik hazırlanıyor","bölüm","İçindekileri gör"],ar:["المحتوى قيد الإعداد","فصول","عرض الفهرس"],en:["Content in development","chapters","View contents"],ru:["Материал готовится","глав","Оглавление"]}[lang]||["İçerik hazırlanıyor","bölüm","İçindekileri gör"];
 grid.innerHTML=books.map(book=>'<article class="book-card"><div class="book-card-head"><div class="book-card-icon">'+book.icon+'</div><div><h4>'+book.title[lang]+'</h4><div class="book-meta">'+book.level+'</div></div></div><p>'+book.description[lang]+'</p><div class="book-meta"><span class="book-status">● '+(book.chapterContent?({tr:'İlk bölüm yayımlandı',ar:'نُشر الفصل الأول',en:'Chapter 1 published',ru:'Глава 1 опубликована'}[lang]):labels[0])+'</span><span>'+book.chapters.length+' '+labels[1]+'</span></div><div class="book-progress"><span></span></div><div class="book-actions"><button class="btn secondary" data-open-book="'+book.id+'">'+labels[2]+'</button></div></article>').join("");
 grid.querySelectorAll("[data-open-book]").forEach(b=>b.addEventListener("click",()=>openBook(b.dataset.openBook)));
}
function openBook(id){
 const lang=languageSelect.value,book=(window.SIBERKALKAN_BOOKS||[]).find(b=>b.id===id);if(!book)return;
 currentBookId=id;document.getElementById("bookReader").classList.add("open");
 document.getElementById("readerTitle").textContent=book.title[lang];document.getElementById("readerSubtitle").textContent=book.description[lang];
 const saved=JSON.parse(localStorage.getItem(bookProgressKey)||"{}"),idx=Math.min(saved[id]||0,book.chapters.length-1);
 document.getElementById("bookToc").innerHTML=book.chapters.map((c,i)=>'<button data-chapter="'+i+'">'+(i+1)+'. '+c[lang]+'</button>').join("");
 document.querySelectorAll("[data-chapter]").forEach(b=>b.addEventListener("click",()=>showBookChapter(Number(b.dataset.chapter))));
 showBookChapter(idx);document.getElementById("bookReader").scrollIntoView({behavior:"smooth",block:"start"});
}
function showBookChapter(i){
 const lang=languageSelect.value,book=(window.SIBERKALKAN_BOOKS||[]).find(b=>b.id===currentBookId);if(!book)return;
 document.getElementById("chapterTitle").textContent=(i+1)+". "+book.chapters[i][lang];
 const messages={tr:"Bu bölümün ders içeriği hazırlanıyor. Açıldığında açıklamalar, örnekler, güvenli uygulamalar, alıştırmalar ve cevabı gösterilmeyen değerlendirme soruları içerecek.",ar:"يجري إعداد محتوى هذا الفصل. عند نشره سيتضمن شروحات وأمثلة وتطبيقات آمنة وتمارين وأسئلة تقييم دون إظهار الإجابات.",en:"This chapter's lesson content is being developed. It will include explanations, examples, safe practice, exercises, and assessments without displaying answers.",ru:"Материал главы готовится. Он будет включать объяснения, примеры, безопасную практику, упражнения и задания без показа ответов."};
 const article=document.querySelector(".book-content");const lesson=(i===0&&book.chapterContent)?book.chapterContent[lang]:null;if(lesson){article.innerHTML='<h4 id="chapterTitle"></h4><div class="lesson-body">'+lesson+'</div>';document.getElementById("chapterTitle").textContent=(i+1)+". "+book.chapters[i][lang];}else{document.getElementById("chapterMessage").textContent=messages[lang];}
 document.querySelectorAll("[data-chapter]").forEach(b=>b.classList.toggle("active",Number(b.textContent.split(".")[0])===i+1));
 const saved=JSON.parse(localStorage.getItem(bookProgressKey)||"{}");saved[currentBookId]=i;localStorage.setItem(bookProgressKey,JSON.stringify(saved));
}
document.getElementById("closeReader").addEventListener("click",()=>document.getElementById("bookReader").classList.remove("open"));
