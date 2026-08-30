import Link from "next/link";
export default function Header(){
    return(
        <header className="border-b py-3">
            <div className="mx-auto flex gap-2 items-center justify-between max-w-5xl">
    <h1>My logo</h1>
    <nav className="flex gap-3">
     <a href ="#">Home</a>
     <Link href={'/about-me'}>About me</Link>
     {/* <a href="#">About me</a> */}
 <a href ="#">About me</a>
  <a href ="#">My skills</a>
 <a href ="#">My project</a>
   <a href ="#">Blog</a>
</nav>
<button>Contact me</button>
</div>
</header>

    
    )
}