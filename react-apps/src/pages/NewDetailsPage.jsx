import { useLoaderData}from "react-router"
import{useEffect, useState}from "react";


export default function NewDetailsPage(){
    const [ewsDetails,setNewsDetails]=usestate({})
    let data=useloaderData();
    const URL = 'https://jsonplaceholder.typicode.com/posts/${data.newsid}'
async function fetchNewsdetails(){
    try{
        await fetch(URL)
        ,then(res =>res.json())
        ,then(data => setNewsDetails(data))

    }catch (error){
        console.log(error)
    }
}
useEffect(() =>{
    fetchNewsdetails();
    },[])

    return(
        <main className="py-10">
<div className="container mx-auto">
    <div className="row">
        <h3  className="font-bold ,text-3xl,mb-10 ">{setNewsDetails.title}</h3>
   <p>
    {setNewsDetails.body}
   </p>
    </div>

</div>
        </main>


    )
}