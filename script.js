

let users=document.querySelector(".user-details")
let searchInput=document.querySelector("#searchInput")

let userData=[
    {
        img:"https://images.alphacoders.com/443/443817.jpg",
        name:"Alina starkovich",
      
    },
    {
        img:"https://tse3.mm.bing.net/th/id/OIP.uYEGmpx0bdsbnfKjUQSZ6AHaJ4?pid=Api&P=0&h=180",
        name:"Laura adams",
        
    },
    {
        img:"https://tse4.mm.bing.net/th/id/OIP.IuYPh-sdUzl0eCNsYKJn6wHaLH?pid=Api&P=0&h=180",
        name:"Alisia siara",
        
    },
    {
        img:"https://tse1.mm.bing.net/th/id/OIP.Ru3BX3hW7HoleqJVsRmYiQHaLH?pid=Api&P=0&h=180",
        name:"Emily jhonson",
       
    },
    {
        img:"https://tse3.mm.bing.net/th/id/OIP.bwfOSgUEb8G8L6oMziMzEAHaLF?pid=Api&P=0&h=180",
        name:"Robertdj",
        
    },
]

let renderUser = (arr)=>{
        users.innerHTML=""
        arr.map((user)=>{
  user.email=`${user.name.slice(0,user.name.indexOf(" ")).toLowerCase()}@gmail.com`
    let div=document.createElement("div");
     div.classList="mt-[20px]  bg-[#faf8f8] flex gap-[20px]"
     
    div.innerHTML=`
                <div > <img src="${user.img}" alt="" class="h-[60px] w-[60px] rounded-[50%]"></div>

              <div class=" flex flex-col items-baseline"> <p>${user.name}</p>
                <p>${user.email}</p>
              </div>
            `
           users.append(div)
       
})
    
}


renderUser(userData);

let handelSearch = (e)=>{
 let searchValue= e.target.value.toLowerCase()
 let matchUser=userData.filter((user)=>{
  return user.name.toLowerCase().includes(searchValue) || user.email.toLowerCase().includes(searchValue)
 })
if(matchUser.length===0)
{
    users.innerHTML=""
    let p= document.createElement("p")
      p.innerText="No user found!"
      users.append(p)
}
else
 renderUser(matchUser);

}

searchInput.addEventListener("input",handelSearch)