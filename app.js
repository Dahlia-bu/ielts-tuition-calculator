const COURSES = [
  {id:"IELTS_OFF_PRE",mode:"offline",name:"Pre IELTS",weeks:9,sessions:27,hours:54,price:12900000},
  {id:"IELTS_OFF_4",mode:"offline",name:"Aim 4.0+",weeks:9,sessions:27,hours:54,price:15500000},
  {id:"IELTS_OFF_5",mode:"offline",name:"Aim 5.0+",weeks:9,sessions:27,hours:54,price:16500000},
  {id:"IELTS_OFF_6",mode:"offline",name:"Aim 6.0+",weeks:9,sessions:27,hours:54,price:18500000},
  {id:"IELTS_OFF_65",mode:"offline",name:"Aim 6.5+",weeks:9,sessions:27,hours:54,price:19000000},
  {id:"IELTS_OFF_7",mode:"offline",name:"Aim 7.0+",weeks:10,sessions:30,hours:60,price:20500000},
  {id:"IELTS_OFF_WS",mode:"offline",name:"Writing & Speaking",weeks:9,sessions:16,hours:48,price:19000000},
  {id:"IELTS_OFF_INT0",mode:"offline",name:"Intensive 0",weeks:8,sessions:40,hours:120,price:26500000},
  {id:"IELTS_OFF_INT1",mode:"offline",name:"Intensive 1",weeks:8,sessions:40,hours:120,price:28500000},
  {id:"IELTS_OFF_INT2",mode:"offline",name:"Intensive 2",weeks:8,sessions:40,hours:120,price:30500000},
  {id:"IELTS_ONL_PRE",mode:"online",name:"Pre IELTS",weeks:9,sessions:27,hours:54,price:11250000},
  {id:"IELTS_ONL_4",mode:"online",name:"Aim 4.0+",weeks:9,sessions:27,hours:54,price:12250000},
  {id:"IELTS_ONL_5",mode:"online",name:"Aim 5.0+",weeks:9,sessions:27,hours:54,price:13250000},
  {id:"IELTS_ONL_6",mode:"online",name:"Aim 6.0+",weeks:9,sessions:27,hours:54,price:14250000},
  {id:"IELTS_ONL_65",mode:"online",name:"Aim 6.5+",weeks:9,sessions:27,hours:54,price:14250000},
  {id:"IELTS_ONL_7",mode:"online",name:"Aim 7.0+",weeks:10,sessions:30,hours:60,price:15250000},
  {id:"IELTS_ONL_WS",mode:"online",name:"Writing & Speaking",weeks:9,sessions:16,hours:48,price:14250000},
  {id:"IELTS_ONL_INT0",mode:"online",name:"Intensive 0",weeks:8,sessions:40,hours:120,price:20750000},
  {id:"IELTS_ONL_INT1",mode:"online",name:"Intensive 1",weeks:8,sessions:40,hours:120,price:22250000},
  {id:"IELTS_ONL_INT2",mode:"online",name:"Intensive 2",weeks:8,sessions:40,hours:120,price:23750000}
];

const $ = id => document.getElementById(id);
const money = n => new Intl.NumberFormat("vi-VN",{maximumFractionDigits:0}).format(Math.max(0,Math.round(n||0))) + " đ";
let cart = [];

function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showToast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function formatDate(value){if(!value)return "—";const [y,m,d]=value.split("-");return `${d}/${m}/${y}`}
function updateCourseOptions(){
  const mode=$("studyMode").value;
  const list=COURSES.filter(c=>c.mode===mode);
  $("courseSelect").innerHTML=list.map(c=>`<option value="${c.id}">${c.name} — ${money(c.price)}</option>`).join("");
}
function addCourse(){
  const course=COURSES.find(c=>c.id===$("courseSelect").value);
  if(!course)return;
  if(cart.some(c=>c.id===course.id)){showToast("Khóa học này đã có trong lộ trình.");return}
  cart.push({...course,key:crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random())});
  render();
}
function removeCourse(key){cart=cart.filter(c=>c.key!==key);render()}
function calculate(){
  const subtotal=cart.reduce((sum,c)=>sum+c.price,0);
  const discount=cart.reduce((sum,c)=>sum+(c.mode==="offline"?3000000:2000000),0);
  const weeks=cart.reduce((sum,c)=>sum+c.weeks,0);
  const hours=cart.reduce((sum,c)=>sum+c.hours,0);
  return {subtotal,discount:Math.min(discount,subtotal),total:Math.max(0,subtotal-discount),weeks,hours};
}
function renderCart(){
  const body=$("cartRows");
  if(!cart.length){body.innerHTML='<tr class="empty-row"><td colspan="4">Chưa có khóa học nào. Hãy chọn khóa học phía trên.</td></tr>';return}
  body.innerHTML=cart.map(c=>`<tr><td><span class="course-name">${escapeHtml(c.name)}</span><span class="course-sub">IELTS ${c.mode==="offline"?"Offline":"Online"} · ${c.sessions} buổi</span></td><td>${c.weeks} tuần · ${c.hours} giờ</td><td>${money(c.price)}</td><td><button class="remove-btn" data-remove="${c.key}" aria-label="Xóa khóa học">×</button></td></tr>`).join("");
  body.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeCourse(b.dataset.remove)));
}
function renderStatement(){
  const result=calculate();
  const courses=cart.map(c=>`${c.name} (${c.mode==="offline"?"Offline":"Online"})`);
  $("statementStudent").textContent=$("studentName").value.trim()||"—";
  $("statementLevel").textContent=$("studentLevel").value.trim()||"—";
  $("statementCourses").textContent=courses.length?courses.join(" → "):"Chưa chọn khóa học";
  $("statementDuration").textContent=cart.length?`${result.weeks} tuần - ${result.hours} giờ`:"—";
  $("statementSubtotal").textContent=money(result.subtotal);
  $("statementDiscount").textContent=money(result.discount);
  $("statementTotal").textContent=money(result.total);
  $("statementExpiry").textContent=formatDate($("discountExpiry").value);
}
function render(){renderCart();renderStatement()}
function resetForm(){
  if(!confirm("Bạn muốn làm mới toàn bộ biểu mẫu hiện tại?"))return;
  ["studentName","studentPhone","studentLevel","discountExpiry"].forEach(id=>$(id).value="");
  $("studentType").value="new";
  $("consultDate").value=new Date().toISOString().slice(0,10);
  $("studyMode").value="offline";
  cart=[];
  updateCourseOptions();
  render();
  window.scrollTo({top:0,behavior:"smooth"});
  showToast("Đã làm mới biểu mẫu.");
}

$("studyMode").addEventListener("change",updateCourseOptions);
$("addCourse").addEventListener("click",addCourse);
["studentName","studentPhone","studentLevel","studentType","discountExpiry"].forEach(id=>$(id).addEventListener("input",renderStatement));
$("discountExpiry").addEventListener("change",renderStatement);
$("resetForm").addEventListener("click",resetForm);
$("consultDate").value=new Date().toISOString().slice(0,10);
updateCourseOptions();
render();
