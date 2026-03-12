import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogNav from './BlogNav';

export default function BlogPost() {
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { name: 'Sarah K.', text: 'Brilliant piece — the bit about Helsinki urban corridors gave me a lot to think about.', time: '2h ago' },
    { name: 'James O.', text: "The paradox of 'deliberate unsightliness' is going to stick with me for a while.", time: '5h ago' },
  ]);

  const addComment = e => {
    e.preventDefault();
    if (comment.trim()) {
      setComments([{ name: 'You', text: comment, time: 'Just now' }, ...comments]);
      setComment('');
    }
  };

  return (
    <div style={{ background: '#08080f', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter',sans-serif" }}>
      <style>{`a{text-decoration:none;color:inherit}*{box-sizing:border-box;margin:0;padding:0}img{display:block;max-width:100%}`}</style>
      <BlogNav />

      <article style={{ maxWidth: 780, margin: '0 auto', padding: '56px 24px 80px' }}>
        <span style={{ display: 'inline-block', background: 'rgba(248,191,36,0.12)', border: '1px solid rgba(248,191,36,0.3)', borderRadius: 6, padding: '3px 12px', fontSize: 12, fontWeight: 700, color: '#fbbf24', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 22 }}>Design</span>
        <h1 style={{ fontSize: 'clamp(26px,4vw,42px)', fontWeight: 900, lineHeight: 1.15, letterSpacing: '-0.025em', marginBottom: 16, color: '#f8fafc' }}>The Silent Revolution of Sustainable Urban Architecture</h1>
        <div style={{ display: 'flex', gap: 20, marginBottom: 32, color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
          <span>✍️ Marcus Chen</span><span>·</span><span>⏱ 6 min read</span><span>·</span><span>🗓 March 12, 2026</span>
        </div>
        <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80" alt="Urban Architecture" style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 14, marginBottom: 36, border: '1px solid rgba(255,255,255,0.08)' }} />

        {[
          "In the shadow of gleaming glass towers and photogenic \"green\" credentials, a quieter transformation has been taking place in cities from Helsinki to São Paulo. It's not trending on Instagram. It doesn't involve rooftop gardens or LEED platinum plaques. Yet it may prove to be one of the most consequential shifts in how we build our shared spaces.",
          "The movement, loosely called Thermal Mass Urbanism, centres on a deceptively simple idea: that buildings designed to absorb, store, and gradually release heat — rather than fight it with energy-hungry systems — are not just more sustainable, but more pleasant to inhabit.",
          '"We\'ve spent 80 years engineering buildings that declare war on the climate," says architect Anya Kovacs, whose practice in Vienna has spent the past decade retrofitting post-war housing blocks. "Thick walls, deep overhangs, planted courtyards — these aren\'t primitive technologies. They\'re sophisticated responses to physics that we forgot because electricity got cheap."',
          "The results, in pilot projects across Europe and East Africa, are striking. Buildings using these principles typically reduce energy use by 40–65% compared to standard construction. More importantly, they maintain comfortable indoor temperatures without mechanical cooling — a trait that becomes increasingly valuable as climate extremes intensify.",
          "For urban planners, the implications extend beyond individual buildings. Cities designed with thermal mass principles tend to develop different street patterns — wider footpaths, more enclosed courtyards, greater density of trees. The urban heat island effect, which can raise city temperatures by 3–8°C above surrounding countryside, shows measurable reductions in districts converted to these principles.",
        ].map((p, i) => <p key={i} style={{ fontSize: 17, lineHeight: 1.8, color: 'rgba(255,255,255,0.78)', marginBottom: 22 }}>{p}</p>)}

        {/* Tags */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '32px 0' }}>
          {['Architecture','Sustainability','Urban Design','Climate'].map(t => (
            <span key={t} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '5px 14px', fontSize: 13, color: 'rgba(255,255,255,0.55)', fontWeight: 500 }}>#{t}</span>
          ))}
        </div>

        {/* Comments */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 32 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 22 }}>💬 Comments ({comments.length})</h3>
          <form onSubmit={addComment} style={{ marginBottom: 28 }}>
            <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Share your thoughts..." rows={3} style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, resize: 'vertical', outline: 'none', fontFamily: 'inherit', marginBottom: 10 }} />
            <button type="submit" style={{ background: 'linear-gradient(135deg,#818cf8,#c084fc)', border: 'none', borderRadius: 8, padding: '9px 22px', color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Post Comment</button>
          </form>
          {comments.map((c, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '16px 18px', marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: '#818cf8' }}>{c.name}</span>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>{c.time}</span>
              </div>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{c.text}</p>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
