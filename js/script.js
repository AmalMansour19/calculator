 var button=document.querySelectorAll(".btn")
 var buttonOP=document.querySelectorAll(".btn-operator")
 var ScreenResult=document.querySelector(".screen")

 var input=""
 button.forEach(function(item){
        item.onclick=function code1(){
        const value=item.textContent
        
        if(value=="CL"){
            input=""
            ScreenResult.textContent="0"
            return
        }
         if(value=="DL"){
            input=input.slice(0,-1)
            ScreenResult.textContent = input || "0"
            return
        }

         if(value=="="){
            if(input=="")return
            
            let result = eval(input)  
            ScreenResult.textContent = result
            input = result.toString()
            return
        }
            input += value
            ScreenResult.textContent = input

 }
 
 })
 