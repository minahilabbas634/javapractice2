let myLeads =[]
const inputEl=document.getElementById("input-el")
const inputbtn =document.getElementById("input-btn")
const ulEl=document.getElementById("ul-el")
console.log(ulEl)
inputbtn.addEventListener("click",function(){
myLeads.push(inputEl.value)
inputEl.value=""
renderleads()
})
function renderleads(){ 
let listitems=""
    for (let i=0;i<myLeads.length;i++){
      //listitems +="<li><a target='_blank' href='"+ myLeads[i] + "'>"+ myLeads[i] + "</a></li> "
         listitems +=`
         <li>
         <a target='_blank' href='${myLeads[i]}'>
         ${myLeads[i]}
         </a>
         </li>
         `


    }
ulEl.innerHTML = listitems
}