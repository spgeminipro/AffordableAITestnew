import Link from 'next/link';

export default function Home() {
  return (
    <main style={{minHeight:'100vh',background:'linear-gradient(135deg,#f8fafc,#eef2ff)'}}>
      <div style={{maxWidth:960, margin:'0 auto', padding:'2rem'}}>
        <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontWeight:700, fontSize:'1.25rem'}}>MultiModel<span style={{color:'#4f46e5'}}>Lab</span></div>
          <nav><Link href="/chat">Open App</Link></nav>
        </header>
        <section style={{marginTop:'6rem'}}>
          <h1 style={{fontSize:'3rem',lineHeight:1.1, fontWeight:700, maxWidth:700}}>
            Get answers from <u>multiple AIs</u> in one chat.
          </h1>
          <p style={{marginTop:'1rem', color:'#475569', maxWidth:640}}>
            Compare OpenAI, Anthropic and Google side-by-side. Pick a winner and continue the thread.
          </p>
          <div style={{marginTop:'1.5rem'}}>
            <Link href="/chat" style={{background:'#111827',color:'#fff',padding:'.75rem 1rem',borderRadius:12}}>Try the Demo</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
