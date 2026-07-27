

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
     if( inputValue.trim() === "") {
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
        
}
    
sendBtn.addEventListener("click", sendMassages)
 


// user rohim 
const chatBodyRohim = document.querySelector(".chat-bodyRohim")
const microphoneBtnR = document.querySelector(".microphoneBtnR") 
const sendBtnR = document.querySelector(".sendBtnR")
const inputElementR = document.querySelector(".inputElementR")


function buttonOlterner () {
    let input = inputElementR.value 
    if (input.trim() === "") { 
        microphoneBtnR.style.display = "block"
        sendBtnR.style.display = "none"
    } else {
        microphoneBtnR.style.display = "none"
        sendBtnR.style.display = "block"
    }
   
}
inputElementR.addEventListener("input",  buttonOlterner)

function messageFunction () {
    let inputValue = inputElementR.value
    let message = document.createElement("div") ;
    let messageText = document.createElement("span")
       messageText.textContent = inputValue 
       messageText.classList.add("messagesTextUser")
       message.appendChild(messageText)
       chatBodyRohim .appendChild(message)
       console.log("message")
       let checkScroll = chatBodyRohim.scrollTo({
        top : 300,
        behavior : "smooth",
       
       });
       console.log(checkScroll)

    //    inputElementR.value = ""
       inputElementR.focus()
}
 sendBtnR.addEventListener("click", messageFunction )  
    