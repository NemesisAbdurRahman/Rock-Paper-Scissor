let arr=["ROCK","SCISSOR","PAPER"];
document.body.style.background="white";
let you=0;
let comp_count=0;

let div=document.createElement("div");
let times=document.createElement("h1");
let name=document.createElement("h1");
let comp_times=document.createElement("h1");
let comp_name=document.createElement("h1");
    name.innerText="You";
    times.innerText=0;
        comp_name.innerText="Computer";
        comp_times.innerText=0;
    div.append(times);
    div.append(name);
        div.append(comp_times);
        div.append(comp_name);


                div.style.background="IndianRed";
                div.style.display = "flex";
div.style.justifyContent = "space-around";
div.style.alignItems = "center";
div.style.padding = "10px";

let h1=document.createElement("h1");
let h2=document.createElement("h1");
let h3=document.createElement("h1");

        h1.innerText="😭 You've Won!🎉🎉";
        h2.innerText="You've Lost!🥺🥺";
        h3.innerText="The Match has been Draw!🥲🥲";
                        h1.style.display = "flex";
                        h1.style.justifyContent = "space-around";
                        h1.style.alignItems = "center";
                        h1.style.padding = "10px";

                        h2.style.display = "flex";
                        h2.style.justifyContent = "space-around";
                        h2.style.alignItems = "center";
                        h2.style.padding = "10px";

                        h3.style.display = "flex";
                        h3.style.justifyContent = "space-around";
                        h3.style.alignItems = "center";
                        h3.style.padding = "10px";
        let b1=document.createElement("button");
        let b2=document.createElement("button");
        let b3=document.createElement("button");

        
        b1.innerText=" 🪨 ";
            b2.innerText=" ✂️ ";
            b3.innerText=" 🧾 ";
            b1.style.fontSize='40px';
            b2.style.fontSize='40px';
            b3.style.fontSize='40px';
            b1.setAttribute("id","id1");
            b2.setAttribute("id","id2");
            b3.setAttribute("id","id3");
            
            b1.style.height="70px";
            b2.style.height="70px";
            b3.style.height="70px";
            
            b1.style.width="100px";
            b2.style.width="100px";
            b3.style.width="100px";
            
            b1.style.background="black";
            b2.style.background="black";
            b3.style.background="black";
            

            b1.style.color="red";
            b2.style.color="red";
            b3.style.color="red";

            b1.style.width = "70px";
            b1.style.height = "70px";
            b1.style.borderRadius = "50%";

            b2.style.width = "70px";
            b2.style.height = "70px";
            b2.style.borderRadius = "50%";

            b3.style.width = "70px";
            b3.style.height = "70px";
            b3.style.borderRadius = "50%";

b1.onmouseenter = b2.onmouseenter = b3.onmouseenter = e=>{
  e.target.style.boxShadow="0 0 15px red";
};
b1.onmouseleave = b2.onmouseleave = b3.onmouseleave = e=>{
  e.target.style.boxShadow="none";
};


            function Generate(user){
h1.remove();
h2.remove();
h3.remove();

let i=Math.floor(Math.random()*3);
let comp=arr[i];
console.log(comp);
if(user==comp)document.body.append(h3);

else if(user==="PAPER"&&comp==="ROCK"){document.body.append(h1);you++;
    times.innerText=you;
   
}

else if(user==="SCISSOR"&&comp==="PAPER"){document.body.append(h1);you++;
 times.innerText=you;
 
    }

else if(user==="ROCK"&&comp==="SCISSOR"){document.body.append(h1);you++;
 times.innerText=you;
    
    }
else {document.body.append(h2);
comp_count++;

comp_times.innerText=comp_count;

}
// 
}




b1.onclick=()=>{
    
    
    Generate("ROCK");
        }
        
        b2.onclick=()=>{
            Generate("SCISSOR");
            
            
        }

        b3.onclick=()=>{
            Generate("PAPER");
            
            
        }
        document.body.append(b1);
        document.body.append(b2);
        document.body.append(b3);
     
        document.body.append(div);
