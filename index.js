let myLeads =[]
let oldleads=[]

const inputEl=document.getElementById("input-el")
const inputbtn =document.getElementById("input-btn")
const ulEl=document.getElementById("ul-el")
const btn=document.getElementById("btn")
const leadsfromlocalstorage= JSON.parse(localStorage.getItem("myleads"))

if (leadsfromlocalstorage){
 myLeads = leadsfromlocalstorage
render(myLeads)
}
function render(leads){ 
let listitems=""
    for (let i=0;i<leads.length;i++){
      //listitems +="<li><a target='_blank' href='"+ myLeads[i] + "'>"+ myLeads[i] + "</a></li> "
         listitems +=`\
         <li>
         <a target='_blank' href='${leads[i]}'>
         ${leads[i]}
         </a>
         </li>
         `


    }
ulEl.innerHTML = listitems
}

btn.addEventListener("dblclick",function(){
  console.log("deletebtn!")
  localStorage.clear()
  myLeads=[]
  render(myLeads)
})

inputbtn.addEventListener("click",function(){
myLeads.push(inputEl.value)
inputEl.value=""
localStorage.setItem("myleads",JSON.stringify(myLeads))
render(myLeads)
})
