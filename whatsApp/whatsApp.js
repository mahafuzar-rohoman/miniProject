

// header section string 
function settingManu () {
    const settingList = document.querySelector(".settingList") 
    const settingBtn = document.querySelector(".settingBtn")

    settingBtn.addEventListener("click", function () {
        settingList.classList.toggle("settingListJs") 
    })
}
settingManu () 

// user typing messages section
const microphoneBtn = document.querySelector(".microphoneBtn")
const sendBtn = document.querySelector(".sendBtn")
const inputElement = document.querySelector(".typeMassages") 
const chatBody = document.querySelector(".userText") 


function button (  ) {
    let inputValue = inputElement.value 
     if( inputValue === "") {
        microphoneBtn.style.display = "block"
        sendBtn.style.display = "none"
     } else {
        microphoneBtn.style.display = "none"
         sendBtn.style.display = "block"
     }
    
}
inputElement.addEventListener("input", button)


// chat body 
function sendMassages () {
    let input = inputElement.value
    let div = document.createElement("div")
        div.classList.add("userTextDiv")
    let p = document.createElement("p")
        div.appendChild(p)
        p.textContent = input 
        chatBody.appendChild(div)
        p.classList.add("userTextStyle")
        inputElement.value = ""
        inputElement.focus()
        // inputElement.addEventListener("keydown", sendMassages)
}
    
sendBtn.addEventListener("click", sendMassages)
 
console.log(chatBody)