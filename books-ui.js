/* SİBERKALKAN book library interface — stable reader rendering */
let currentBookId=null;
const bookProgressKey="siberkalkan-book-progress-v1";
const bookLang=()=>["tr","ar","en","ru"].includes(languageSelect?.value)?languageSelect.value:"tr";
const bookText=(obj,lang)=>obj?.[lang]??obj?.tr??"";
function renderBookLibrary(){
 const lang=bookLang(),books=window.SIBERKALKAN_BOOKS||[],grid=document.getElementById("bookGrid");
 if(!grid)return;
 const labels={tr:["İçerik hazırlanıyor","bölüm","İçindekileri gör","İlk bölüm yayımlandı"],ar:["المحتوى قيد الإعداد","فصول","عرض الفهرس","نُشر الفصل الأول"],en:["Content in development","chapters","View contents","Chapter 1 published"],ru:["Материал готовится","глав","Оглавление","Глава 1 опубликована"]}[lang];
 grid.innerHTML=books.map(book=>{
  const hasLesson=!!book.chapterContent;
  return '<article class="book-card"><div class="book-card-head"><div class="book-card-icon">'+(book.icon||"📘")+'</div><div><h4>'+bookText(book.title,lang)+'</h4><div class="book-meta">'+(book.level||"")+'</div></div></div><p>'+bookText(book.description,lang)+'</p><div class="book-meta"><span class="book-status">● '+(hasLesson?labels[3]:labels[0])+'</span><span>'+(book.chapters?.length||0)+' '+labels[1]+'</span></div><div class="book-actions"><button class="btn secondary" data-open-book="'+book.id+'">'+labels[2]+'</button></div></article>';
 }).join("");
 grid.querySelectorAll("[data-open-book]").forEach(button=>button.addEventListener("click",()=>openBook(button.dataset.openBook)));
}
function openBook(id){
 const lang=bookLang(),book=(window.SIBERKALKAN_BOOKS||[]).find(item=>item.id===id);
 if(!book||!Array.isArray(book.chapters)||!book.chapters.length)return;
 currentBookId=id;
 const reader=document.getElementById("bookReader");
 reader.classList.add("open");
 document.getElementById("readerTitle").textContent=bookText(book.title,lang);
 document.getElementById("readerSubtitle").textContent=bookText(book.description,lang);
 let saved={};try{saved=JSON.parse(localStorage.getItem(bookProgressKey)||"{}")||{};}catch(_){}
 const idx=Math.max(0,Math.min(Number(saved[id])||0,book.chapters.length-1));
 document.getElementById("bookToc").innerHTML=book.chapters.map((chapter,i)=>'<button type="button" data-chapter="'+i+'">'+(i+1)+'. '+bookText(chapter,lang)+'</button>').join("");
 document.querySelectorAll("#bookToc [data-chapter]").forEach(button=>button.addEventListener("click",()=>showBookChapter(Number(button.dataset.chapter))));
 showBookChapter(idx);
 reader.scrollIntoView({behavior:"smooth",block:"start"});
}
function showBookChapter(i){
 const lang=bookLang(),book=(window.SIBERKALKAN_BOOKS||[]).find(item=>item.id===currentBookId);
 if(!book||!book.chapters?.[i])return;
 const chapter=book.chapters[i];
 const lesson=(i===0&&book.chapterContent)?book.chapterContent[lang]||book.chapterContent.tr:null;
 const messages={
 tr:"Bu bölümün içeriği henüz yayımlanmadı. Yayımlandığında açıklamalar, örnekler, güvenli uygulamalar ve cevapları gösterilmeyen değerlendirme soruları burada yer alacak.",
 ar:"لم يُنشر محتوى هذا الفصل بعد. عند نشره ستجد هنا الشروحات والأمثلة والتطبيقات الآمنة وأسئلة التقييم دون عرض الإجابات.",
 en:"This chapter has not been published yet. Once ready, its explanations, examples, safe exercises, and assessments without displayed answers will appear here.",
 ru:"Материал этой главы ещё не опубликован. После подготовки здесь появятся объяснения, примеры, безопасные упражнения и задания без показа ответов."
 };
 const article=document.querySelector(".book-content");
 article.innerHTML='<h4 id="chapterTitle"></h4>'+(lesson?'<div class="lesson-body">'+lesson+'</div>':'<p id="chapterMessage"></p>');
 document.getElementById("chapterTitle").textContent=(i+1)+". "+bookText(chapter,lang);
 if(!lesson)document.getElementById("chapterMessage").textContent=messages[lang];
 document.querySelectorAll("#bookToc [data-chapter]").forEach(button=>button.classList.toggle("active",Number(button.dataset.chapter)===i));
 let saved={};try{saved=JSON.parse(localStorage.getItem(bookProgressKey)||"{}")||{};}catch(_){}
 saved[currentBookId]=i;localStorage.setItem(bookProgressKey,JSON.stringify(saved));
}
document.getElementById("closeReader")?.addEventListener("click",()=>document.getElementById("bookReader")?.classList.remove("open"));
