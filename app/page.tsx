import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <div className="card" style={{maxWidth:"800px",padding:"2.5rem",textAlign:"center"}}>
        <p style={{letterSpacing:"0.2em",textTransform:"uppercase",color:"#706c63",fontSize:"0.9rem"}}>For Now</p>
        <h1 style={{fontSize:"3rem",lineHeight:1.1,margin:"0.5rem 0 1rem"}}>Sort the noise. See what actually matters.</h1>
        <p style={{fontSize:"1.15rem",color:"#706c63",marginBottom:"1rem"}}>For overthinkers with too many tabs open in their head.</p>
        <p style={{color:"#706c63",marginBottom:"2rem"}}>Brain-dump what’s on your mind, then let the app sort what needs action, what can wait, and what isn’t worth your energy.</p>
        <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
          <Link href="/triage" style={{background:"#1f1e1a",color:"#f7f4ef",padding:"0.9rem 1.4rem",borderRadius:"999px",textDecoration:"none"}}>Type it out</Link>
          <button style={{border:"1px solid #ded8cf",padding:"0.9rem 1.4rem",borderRadius:"999px",background:"transparent",color:"#706c63"}}>Talk it out</button>
        </div>
        <p style={{marginTop:"1.5rem",fontStyle:"italic",color:"#706c63"}}>Let’s see if this deserves your energy.</p>
      </div>
    </main>
  );
}