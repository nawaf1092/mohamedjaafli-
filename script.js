
function load() {
let div = document.getElementById("languages");
data.forEach(lang => {
let box = `<div class="card">
<h2>${lang.name}</h2>`;

lang.codes.forEach(c => {
box += `<h4>${c.title}</h4>
<pre>${c.code}</pre>
<button onclick="copyText('${c.code.replace(/\n/g,"\\n")}')">نسخ</button>`;
});

box += "</div>";
div.innerHTML += box;
});
}

function copyText(text){
navigator.clipboard.writeText(text);
alert("تم النسخ!");
}

function searchCode(){
let q = document.getElementById("search").value.toLowerCase();
document.querySelectorAll(".card").forEach(c=>{
c.style.display = c.innerText.toLowerCase().includes(q) ? "block":"none";
});
}

window.onload = load;
