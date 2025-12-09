
async function getdata()
{
    try
    {
        let res=await fetch("https://fakestoreapi.com/products")
        if(!res.ok)
        {
            throw new error("Something went wrong")
        }
        let data=await res.json();
        fetchdata(data)
    }
    catch(error)
    {
        console.log(error.message)        
    }
}


function fetchdata(data)
{
    let data1=document.getElementById("main")
    data.forEach(ele => {
        let child=document.createElement("div")
        child.innerHTML=` 
         <img src='${ele.image}'> 

            <h4>${ele.title}</h4>
            <p> Rating  :  ${ele.rating.rate}</p>
            <p> Price  :  $${ele.price}</p>

     
        `
        data1.appendChild(child)
    });
}
getdata()