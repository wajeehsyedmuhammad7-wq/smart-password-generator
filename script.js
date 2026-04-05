function generatePasswords(){

let weak = createPassword(8)
let medium = createPassword(10)
let strong = createPassword(14)
let superStrong = createPassword(20)

let html = createCard(weak,"Weak","red","Not Recommended","seconds")
html += createCard(medium,"Medium","orange","","minutes")
html += createCard(strong,"Strong","yellow","Recommended","years")
html += createCard(superStrong,"Super Strong","limegreen","Best Choice","centuries")

document.getElementById("passwordList").innerHTML = html

}

function createCard(password,strength,color,label,time){

return `
<div class="passwordCard">

<p><b>Password:</b> ${password}</p>

<div class="strengthBar">
<div class="strengthFill" style="width:${getWidth(strength)};background:${color};"></div>
</div>

<p>Strength: ${strength} ${label}</p>

<p>Estimated time to crack: ${time}</p>

<button onclick="copyPassword('${password}')">Copy</button>

</div>
`
}

function getWidth(strength){

if(strength==="Weak") return "25%"
if(strength==="Medium") return "50%"
if(strength==="Strong") return "75%"
if(strength==="Super Strong") return "100%"

}

function createPassword(length){

let chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()"

let password=""

for(let i=0;i<length;i++){

password+=chars[Math.floor(Math.random()*chars.length)]

}

return password

}

function copyPassword(pass){

navigator.clipboard.writeText(pass)

alert("Password copied!")

}