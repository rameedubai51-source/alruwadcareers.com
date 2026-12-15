(function(){
const C = window.ALRUWAD;
const T = {
 ne:{
  nav_home:"गृहपृष्ठ", nav_careers:"रोजगारीका अवसरहरू", nav_apply:"आवेदन दिनुहोस्", nav_interview:"Online Interview", nav_contact:"सम्पर्क", nav_cta:"जागिरका लागि आवेदन दिनुहोस्",
  hero_eyebrow:"Al Ruwad KBN Human Resources LLC · Ajman, UAE",
  hero_h1:"नेपालबाट UAE सम्म, रोजगारीको <span>नयाँ अवसर।</span>",
  hero_p:"Al Ruwad KBN Human Resources LLC मा आफ्नो सीप, अनुभव र योग्यताअनुसार रोजगारीका अवसरहरू खोज्नुहोस्।",
  hero_note:"रोजगारी, भिसा वा तलबको ग्यारेन्टी छैन। हरेक चरण वास्तविक जागिर, रोजगारदाताको आवश्यकता र लागू हुने UAE तथा नेपालका नियममा निर्भर हुन्छ।",
  q1_k:"जागिर खोज्नुहोस्", q1_h:"नेपालबाट UAE मा रोजगारी खोज्नुहोस्।",
  q1_p:"आफ्नो सीप, योग्यता र अनुभवअनुसार UAE मा उपलब्ध रोजगारीका अवसरहरू नेपाली भाषामै हेर्नुहोस्।",
  q1_l1:"उपलब्ध जागिरहरू हेर्नुहोस्", q1_l2:"जागिरको प्रकारअनुसार खोज्नुहोस्", q1_l3:"आवश्यक योग्यता हेर्नुहोस्", q1_l4:"पुष्टि भएको तलब (भएमा)", q1_l5:"जागिर रहने स्थान", q1_l6:"आवेदन निर्देशन नेपालीमा",
  q1_b:"जागिर खोज्नुहोस्",
  q2_k:"Apply Online – घरबाटै आवेदन", q2_h:"अब घरमै बसेर Online Job Apply गर्नुहोस्।",
  q2_p:"नेपालबाटै आफ्नो विवरण भर्नुहोस्, CV Upload गर्नुहोस् र उपलब्ध रोजगारीका लागि आवेदन दिनुहोस्।",
  q2_l1:"उम्मेदवार दर्ता", q2_l2:"नाम र सम्पर्क विवरण", q2_l3:"CV / Resume Upload", q2_l4:"जागिर छनोट", q2_l5:"शिक्षा र अनुभव", q2_l6:"आवेदन पेश गर्नुहोस्", q2_l7:"आवेदनको अवस्था हेर्नुहोस्",
  q2_b:"Apply Online",
  q3_k:"Book Online Interview", q3_h:"नेपालमै बसेर Online Interview दिनुहोस्।",
  q3_p:"Al Ruwad KBN Human Resources LLC को Recruitment Team सँग Online Interview Schedule गर्नुहोस् र आफ्नो करियरको अर्को कदम अगाडि बढाउनुहोस्।",
  q3_l1:"उपलब्ध मिति र समय छान्नुहोस्", q3_l2:"नेपाल र UAE को समय एकैसाथ", q3_l3:"इमेलमा पुष्टि", q3_l4:"सुरक्षित भिडियो लिङ्क", q3_l5:"Interview को अवस्था हेर्नुहोस्",
  q3_b:"Book Online Interview",
  how_t:"नेपालबाट आवेदन कसरी दिने?", how_s:"प्रत्येक चरण वास्तविक जागिर, रोजगारदाताको आवश्यकता, योग्यता तथा UAE र नेपालका लागू नियममा निर्भर हुन्छ।",
  st1:"प्रोफाइल दर्ता गर्नुहोस्।", st2:"आफ्नो CV Upload गर्नुहोस्।", st3:"उपलब्ध जागिर छान्नुहोस्।", st4:"आवेदन पेश गर्नुहोस्।",
  st5:"Online Interview दिनुहोस्।", st6:"आधिकारिक छनोट सूचनाको प्रतीक्षा गर्नुहोस्।", st7:"लागू हुने कागजात र भिसा प्रक्रिया पूरा गर्नुहोस्।", st8:"UAE मा काम सुरु गर्ने तयारी गर्नुहोस्।",
  faq_t:"बारम्बार सोधिने प्रश्नहरू",
  faq1q:"के CV पठाएपछि जागिर पक्का हुन्छ?", faq1a:"होइन। CV वा आवेदन पठाउनुले जागिर, भिसा वा तलबको ग्यारेन्टी गर्दैन। छनोट रोजगारदाताको आवश्यकता र योग्यतामा निर्भर हुन्छ।",
  faq2q:"Interview कुन समयमा हुन्छ?", faq2a:"Interview को समय नेपाल (Asia/Kathmandu) र UAE (Asia/Dubai) दुवै समयमा देखाइन्छ। UAE समय नेपालभन्दा १ घण्टा १५ मिनेट पछाडि छ।",
  faq3q:"कम्पनीको लाइसेन्स विवरण के हो?", faq3a:"Trade License No. 133994, जारी गर्ने निकाय: Government of Ajman – Department of Economic Development।",
  contact_t:"सम्पर्क जानकारी", c_phone:"फोन", c_email:"इमेल", c_addr:"ठेगाना", c_wa:"WhatsApp मा सन्देश पठाउनुहोस्",
  foot_tag:"EMPOWERING GROWTH, CONNECTING TALENT", foot_links:"छिटो लिङ्कहरू", foot_contact:"सम्पर्क", foot_lic:"Trade License No. 133994 · Gov. of Ajman – Department of Economic Development",
  /* careers */
  car_h:"रोजगारीका अवसरहरू", car_p:"पुष्टि भएका र हाल उपलब्ध जागिरहरू मात्र यहाँ देखाइन्छ।",
  f_all:"सबै", f_hospitality:"होटल/हस्पिटालिटी", f_construction:"निर्माण", f_cleaning:"सफाइ", f_driving:"ड्राइभिङ", f_security:"सुरक्षा", f_technical:"प्राविधिक", f_office:"कार्यालय", f_other:"अन्य",
  car_empty:"हाल कुनै नयाँ रोजगारीका अवसर उपलब्ध छैनन्। नयाँ अवसरका लागि आफ्नो CV दर्ता गर्नुहोस्।",
  car_empty_b:"CV दर्ता गर्नुहोस्", car_loading:"लोड हुँदैछ…", car_error:"जागिरको सूची लोड गर्न सकिएन। कृपया पछि फेरि प्रयास गर्नुहोस्।",
  j_loc:"स्थान", j_exp:"अनुभव", j_edu:"शिक्षा", j_sal:"तलब", j_hours:"काम गर्ने समय", j_vac:"रिक्त पद", j_dead:"अन्तिम मिति", j_apply:"Apply Now",
  /* apply */
  ap_h:"Apply Online – घरबाटै आवेदन दिनुहोस्", ap_p:"आजै आफ्नो करियर यात्रा सुरु गर्नुहोस्।",
  ap_warn:"CV वा आवेदन पठाउनुले रोजगारी, भिसा वा तलबको ग्यारेन्टी गर्दैन।",
  ap_notconf:"यो फारम अहिले सक्रिय छैन — वेबसाइटको backend जडान भइसकेको छैन। आवेदन पठाउन कृपया सिधै सम्पर्क गर्नुहोस्।",
  l_name:"पूरा नाम", l_phone:"मोबाइल नम्बर (देश कोडसहित)", l_email:"इमेल", l_nat:"राष्ट्रियता", l_country:"हालको देश", l_city:"हालको सहर",
  l_job:"इच्छित जागिर / पद", l_job_any:"— छान्नुहोस् —", l_job_general:"सामान्य CV दर्ता (कुनै खास जागिर होइन)",
  l_edu:"शिक्षा", l_exp:"कार्य अनुभव", l_skills:"सीप", l_salary:"अपेक्षित तलब (वैकल्पिक)", l_cv:"CV / Resume (PDF, DOC, DOCX)", l_pw:"पासवर्ड (आवेदन हेर्न)",
  l_consent:"मैले दिएको विवरण सही छ र Al Ruwad KBN ले भर्तीको प्रयोजनका लागि मेरो विवरण प्रयोग गर्न मञ्जुर गर्दछु।",
  cv_hint:"अधिकतम साइज:", submit_app:"आवेदन पेश गर्नुहोस्", submit_wait:"पठाउँदै…",
  ok_app:"तपाईंको आवेदन प्राप्त भयो। सन्दर्भ नम्बर:", err_generic:"पठाउन सकिएन। कृपया पुनः प्रयास गर्नुहोस्।",
  err_cv_size:"CV को साइज धेरै ठूलो छ।", err_cv_type:"CV PDF, DOC वा DOCX मात्र हुनुपर्छ।", err_required:"कृपया सबै आवश्यक विवरण भर्नुहोस्।",
  track_t:"आवेदनको अवस्था हेर्नुहोस्", track_ref:"सन्दर्भ नम्बर", track_b:"अवस्था हेर्नुहोस्", track_none:"यो सन्दर्भ नम्बर र इमेल मिलेन।",
  /* interview */
  iv_h:"Online Interview Book गर्नुहोस्", iv_p:"नेपालमै बसेर Recruitment Team सँग Online Interview Schedule गर्नुहोस्।",
  iv_notconf:"Interview booking अहिले सक्रिय छैन — scheduling, इमेल र भिडियो प्रणाली अझै जडान भएको छैन। कुनै नक्कली समय वा लिङ्क देखाइँदैन।",
  iv_ref:"आवेदनको सन्दर्भ नम्बर", iv_ref_hint:"पहिले आवेदन दिनुहोस्; सन्दर्भ नम्बर इमेलमा पठाइन्छ।",
  iv_slots:"उपलब्ध समय छान्नुहोस्", iv_noslots:"हाल कुनै उपलब्ध समय छैन। कृपया पछि फेरि हेर्नुहोस्।", iv_book:"Interview Book गर्नुहोस्",
  iv_uae:"UAE", iv_nepal:"नेपाल", iv_ok:"Interview अनुरोध प्राप्त भयो। इमेलमा पुष्टि पठाइनेछ।", iv_taken:"यो समय अब उपलब्ध छैन। कृपया अर्को समय छान्नुहोस्।",
  iv_need_apply:"पहिले आवेदन पेश गर्नुहोस्", iv_pick:"कृपया समय छान्नुहोस्।",
  iv_side_t:"Interview कसरी हुन्छ?", iv_side_1:"आवेदन पेश गर्नुहोस् र सन्दर्भ नम्बर पाउनुहोस्।", iv_side_2:"उपलब्ध समय छानेर अनुरोध पठाउनुहोस्।", iv_side_3:"HR टोलीले पुष्टि गरेपछि इमेलमा सुरक्षित भिडियो लिङ्क आउँछ।", iv_side_4:"तोकिएको समयमा लिङ्कबाट जोडिनुहोस्।",
  home_back:"← गृहपृष्ठ"
 },
 en:{
  nav_home:"Home", nav_careers:"Careers", nav_apply:"Apply", nav_interview:"Online Interview", nav_contact:"Contact", nav_cta:"Apply for Jobs",
  hero_eyebrow:"Al Ruwad KBN Human Resources LLC · Ajman, UAE",
  hero_h1:"Connecting Nepali Talent with <span>Opportunities in the UAE.</span>",
  hero_p:"Explore employment opportunities in the UAE according to your skills, experience and qualifications with Al Ruwad KBN Human Resources LLC.",
  hero_note:"No guarantee of employment, visa or salary. Each stage depends on the actual job, employer requirements, and applicable UAE and Nepal regulations.",
  q1_k:"Find Jobs", q1_h:"Find Jobs in the UAE from Nepal.",
  q1_p:"Browse available UAE job opportunities matched to your skills, qualifications and experience — with instructions in Nepali.",
  q1_l1:"Browse available jobs", q1_l2:"Search by job category", q1_l3:"View job requirements", q1_l4:"Salary where verified", q1_l5:"Job location", q1_l6:"Application instructions in Nepali",
  q1_b:"Find Jobs",
  q2_k:"Apply Online", q2_h:"Apply for jobs online, from home.",
  q2_p:"Fill in your details from Nepal, upload your CV and apply for available positions.",
  q2_l1:"Candidate registration", q2_l2:"Name and contact details", q2_l3:"Upload CV / Resume", q2_l4:"Select job position", q2_l5:"Education and experience", q2_l6:"Submit application", q2_l7:"Track application status",
  q2_b:"Apply Online",
  q3_k:"Book Online Interview", q3_h:"Attend an online interview from Nepal.",
  q3_p:"Schedule an online interview with the Al Ruwad KBN Human Resources LLC recruitment team and take the next step in your career.",
  q3_l1:"Choose an available date and time", q3_l2:"Nepal and UAE time side by side", q3_l3:"Email confirmation", q3_l4:"Secure video interview link", q3_l5:"Track interview status",
  q3_b:"Book Online Interview",
  how_t:"How to apply from Nepal", how_s:"Each stage depends on the actual job, employer requirements, eligibility, and applicable UAE and Nepal regulations.",
  st1:"Register your profile.", st2:"Upload your CV.", st3:"Choose an available job.", st4:"Submit your application.",
  st5:"Attend an online interview.", st6:"Wait for the official selection update.", st7:"Complete applicable documentation and visa procedures.", st8:"Prepare for employment in the UAE.",
  faq_t:"Frequently asked questions",
  faq1q:"Does sending a CV guarantee a job?", faq1a:"No. Submitting a CV or application does not guarantee employment, a visa or a salary. Selection depends on employer requirements and your qualifications.",
  faq2q:"What time are interviews held?", faq2a:"Interview times are shown in both Nepal (Asia/Kathmandu) and UAE (Asia/Dubai) time. UAE time is 1 hour 15 minutes behind Nepal.",
  faq3q:"What are the company's licence details?", faq3a:"Trade License No. 133994, issued by the Government of Ajman – Department of Economic Development.",
  contact_t:"Contact information", c_phone:"Phone", c_email:"Email", c_addr:"Address", c_wa:"Message us on WhatsApp",
  foot_tag:"EMPOWERING GROWTH, CONNECTING TALENT", foot_links:"Quick links", foot_contact:"Contact", foot_lic:"Trade License No. 133994 · Gov. of Ajman – Department of Economic Development",
  car_h:"Careers – Latest Vacancies", car_p:"Only genuine, currently available vacancies are listed here.",
  f_all:"All", f_hospitality:"Hospitality", f_construction:"Construction", f_cleaning:"Cleaning", f_driving:"Driving", f_security:"Security", f_technical:"Technical", f_office:"Office", f_other:"Other",
  car_empty:"No current openings. Please register your CV for future opportunities.",
  car_empty_b:"Register your CV", car_loading:"Loading…", car_error:"Could not load vacancies. Please try again later.",
  j_loc:"Location", j_exp:"Experience", j_edu:"Education", j_sal:"Salary", j_hours:"Working hours", j_vac:"Vacancies", j_dead:"Deadline", j_apply:"Apply Now",
  ap_h:"Apply Online", ap_p:"Start your career journey with us today.",
  ap_warn:"Submitting a CV or application does not guarantee employment, a visa or a salary.",
  ap_notconf:"This form is not active yet — the website backend has not been connected. Please contact us directly to apply.",
  l_name:"Full name", l_phone:"Mobile number (with country code)", l_email:"Email", l_nat:"Nationality", l_country:"Current country", l_city:"Current city",
  l_job:"Preferred job / position", l_job_any:"— Select —", l_job_general:"General CV registration (no specific job)",
  l_edu:"Education", l_exp:"Work experience", l_skills:"Skills", l_salary:"Expected salary (optional)", l_cv:"CV / Resume (PDF, DOC, DOCX)", l_pw:"Password (to view your application)",
  l_consent:"I confirm the details are correct and agree that Al Ruwad KBN may use them for recruitment purposes.",
  cv_hint:"Maximum size:", submit_app:"Submit application", submit_wait:"Sending…",
  ok_app:"Your application was received. Reference:", err_generic:"Could not submit. Please try again.",
  err_cv_size:"The CV file is too large.", err_cv_type:"CV must be PDF, DOC or DOCX.", err_required:"Please fill in all required fields.",
  track_t:"Track your application", track_ref:"Reference number", track_b:"Check status", track_none:"No match for that reference and email.",
  iv_h:"Book an Online Interview", iv_p:"Schedule an online interview with our recruitment team from wherever you are.",
  iv_notconf:"Interview booking is not active yet — scheduling, email and video are not connected. No fake slots or links are shown.",
  iv_ref:"Application reference", iv_ref_hint:"Apply first; the reference number is sent to you by email.",
  iv_slots:"Choose an available time", iv_noslots:"No slots are available right now. Please check again later.", iv_book:"Book interview",
  iv_uae:"UAE", iv_nepal:"Nepal", iv_ok:"Interview request received. A confirmation will be emailed to you.", iv_taken:"That slot is no longer available. Please choose another.",
  iv_need_apply:"Submit an application first", iv_pick:"Please choose a time slot.",
  iv_side_t:"How the interview works", iv_side_1:"Submit an application and get a reference number.", iv_side_2:"Pick an available slot and send the request.", iv_side_3:"After HR confirms, a secure video link is emailed to you.", iv_side_4:"Join through the link at the scheduled time.",
  home_back:"← Home"
 }
};
let lang = (function(){try{return localStorage.getItem('lang')||'ne'}catch(e){return 'ne'}})();
const t = k => (T[lang][k]||T.en[k]||k);
window.t = t; window.getLang = () => lang;

function apply(){
  document.documentElement.lang = lang==='ne'?'ne':'en';
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{el.innerHTML=t(el.dataset.i18nHtml)});
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
  document.dispatchEvent(new CustomEvent('langchange'));
}
function setLang(l){lang=l;try{localStorage.setItem('lang',l)}catch(e){};apply()}

function layout(){
  const page = document.body.dataset.page;
  const nav = [['index.html','nav_home','home'],['careers.html','nav_careers','careers'],['apply.html','nav_apply','apply'],['interview.html','nav_interview','interview'],['index.html#contact','nav_contact','contact']];
  document.getElementById('site-header').innerHTML = `
  <header class="site-header"><div class="container nav">
    <a class="brand" href="index.html"><img src="assets/logo.png" alt="Al Ruwad KBN logo" width="44" height="44"><span>AL RUWAD KBN<small>HUMAN RESOURCES LLC</small></span></a>
    <button class="menu-btn" id="menuBtn" type="button" aria-label="Menu" aria-controls="navLinks" aria-expanded="false">☰</button>
    <nav class="nav-links" id="navLinks" aria-label="Main">
      ${nav.map(n=>`<a href="${n[0]}" class="${n[2]===page?'active':''}" data-i18n="${n[1]}"></a>`).join('')}
      <a class="cta" href="apply.html" data-i18n="nav_cta"></a>
      <div class="lang" role="group" aria-label="Language"><button data-l="ne">नेपाली</button><button data-l="en">English</button></div>
    </nav></div></header>`;
  document.getElementById('site-footer').innerHTML = `
  <footer><div class="container"><div class="fgrid">
    <div><div class="brand"><img src="assets/logo.png" alt="" width="44" height="44"><span>AL RUWAD KBN<small>HUMAN RESOURCES LLC</small></span></div>
      <p class="foot-tag" data-i18n="foot_tag"></p></div>
    <div><h4 data-i18n="foot_links"></h4><ul>${nav.map(n=>`<li><a href="${n[0]}" data-i18n="${n[1]}"></a></li>`).join('')}</ul></div>
    <div><h4 data-i18n="foot_contact"></h4><ul>
      <li><a href="tel:${C.PHONE_TEL}">${C.PHONE_DISPLAY}</a></li>
      <li><a href="mailto:${C.EMAIL}">${C.EMAIL}</a></li>
      <li>${C.ADDRESS}</li></ul></div></div>
    <p class="copy" data-i18n="foot_lic"></p></div></footer>`;
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
  const mb=document.getElementById('menuBtn'), nl=document.getElementById('navLinks');
  const setMenu=o=>{nl.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'✕':'☰'};
  mb.addEventListener('click',()=>setMenu(!nl.classList.contains('open')));
  nl.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nl.classList.contains('open')){setMenu(false);mb.focus()}});
  document.addEventListener('click',e=>{if(nl.classList.contains('open')&&!e.target.closest('.site-header'))setMenu(false)});
  window.matchMedia('(min-width:961px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
}

/* API helper – returns {ok,data,status}; never fabricates results */
window.api = async function(path,opts){
  if(!C.API_BASE) return {ok:false,notConfigured:true};
  try{
    const r = await fetch(C.API_BASE.replace(/\/$/,'')+path,opts);
    let data=null; try{data=await r.json()}catch(e){}
    return {ok:r.ok,status:r.status,data};
  }catch(e){return {ok:false,network:true}}
};

/* shows Nepal + UAE time for a UTC ISO string */
window.fmtBoth = function(iso){
  const d=new Date(iso), o={weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:true};
  return {uae:new Intl.DateTimeFormat(lang==='ne'?'ne-NP':'en-GB',{...o,timeZone:'Asia/Dubai'}).format(d),
          nepal:new Intl.DateTimeFormat(lang==='ne'?'ne-NP':'en-GB',{...o,timeZone:'Asia/Kathmandu'}).format(d)};
};
window.esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

document.addEventListener('DOMContentLoaded',()=>{layout();apply();document.dispatchEvent(new CustomEvent('ready'))});
})();
