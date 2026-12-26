'use client';
import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from './firebaseConfig';

import starsData from '../data/starsData.json';

// External sidebar links
const EXTERNAL_LINKS = [
  { label: 'MAIN WEBSITE', url: 'https://readymag.website/u2172445049/solundetermined/' },
  { label: 'SUBSTACK', url: 'https://solundetermined.substack.com/' },
  { label: 'INSTAGRAM', url: 'https://www.instagram.com/sol.undetermined/' }
];

// Brand palette & fonts
const COLORS = {
  navyBg: '#0B1528',
  navyPanel: '#111F38',
  navyDeep: '#070E1C',
  warmYellow: '#F5D576',
  warmCream: '#FDF8EC',
  yellowGlow: 'rgba(245, 213, 118, 0.45)',
  yellowSubtle: 'rgba(245, 213, 118, 0.16)',
  yellowMuted: 'rgba(245, 213, 118, 0.55)',
  yellowBorder: 'rgba(245, 213, 118, 0.25)',
};

const FONTS = {
  display: "'IM Fell DW Pica', 'EB Garamond', Georgia, serif",
  serif: "'EB Garamond', 'IM Fell DW Pica', Georgia, serif",
  narrow: "'Arial Narrow', 'Archivo Narrow', Arial, sans-serif",
};

// 1. Deterministic map to prevent silent React hydration errors
const validStars = Array.isArray(starsData) ? starsData : [];

const INITIAL_POSTS = validStars.map((star, index) => {
  // SAFETY NET 1: Deterministic math instead of Math.random()
  const fallbackX = 10 + ((index * 17) % 80);
  const fallbackY = 10 + ((index * 23) % 80);

  const safeX = star.x !== undefined ? `${star.x}%` : `${fallbackX}%`;
  const safeY = star.y !== undefined ? `${star.y}%` : `${fallbackY}%`;

  const safeTopic = star.theme ? star.theme.trim() : "Unknown";

  return {
    id: `local-${index + 1}`,
    title: star.title || "Unknown Record",
    author: star.author || "Archive Admin",
    date: star.date || "Unknown Date",
    topic: safeTopic,
    galaxyX: safeX,
    galaxyY: safeY,
    topicX: safeX,
    topicY: safeY,
    instagramLink: star.link || "#",
    localImageUrl: star.imageName ? `/${star.imageName}` : null,
    localCaption: star.caption || ""
  };
});

const TOPICS_LIST = [
  'Astronomy', 'Mythology', 'Law & Justice', 'History', 'Literature',
  'Politics', 'Unsolved', 'Sciences & Medicine', 'Technology', 'Psychology', 'Community', 'Philosophy & Ethics', 'Cryptozoology'
];

const CUSTOM_CONSTELLATION_BLUEPRINT = [
  { x: '15%', y: '25%' }, { x: '55%', y: '15%' }, { x: '18%', y: '38%' },
  { x: '72%', y: '22%' }, { x: '22%', y: '50%' }, { x: '85%', y: '18%' },
  { x: '35%', y: '20%' }, { x: '62%', y: '35%' }, { x: '42%', y: '28%' },
  { x: '78%', y: '40%' }, { x: '50%', y: '25%' }, { x: '88%', y: '30%' },
  { x: '65%', y: '40%' }, { x: '12%', y: '60%' }, { x: '75%', y: '45%' },
  { x: '28%', y: '55%' }, { x: '82%', y: '35%' }, { x: '40%', y: '48%' },
  { x: '30%', y: '70%' }, { x: '68%', y: '52%' }, { x: '40%', y: '75%' },
  { x: '82%', y: '58%' }, { x: '50%', y: '80%' }, { x: '15%', y: '82%' },
  { x: '70%', y: '65%' }, { x: '32%', y: '85%' }, { x: '80%', y: '70%' },
  { x: '58%', y: '72%' }, { x: '88%', y: '60%' }, { x: '48%', y: '60%' },
  { x: '20%', y: '15%' }, { x: '60%', y: '28%' }, { x: '10%', y: '35%' },
  { x: '92%', y: '12%' }, { x: '30%', y: '38%' }, { x: '67%', y: '18%' },
  { x: '52%', y: '42%' }, { x: '25%', y: '48%' }, { x: '90%', y: '48%' },
  { x: '15%', y: '52%' }, { x: '73%', y: '58%' }, { x: '38%', y: '62%' },
  { x: '84%', y: '78%' }, { x: '63%', y: '65%' }, { x: '22%', y: '72%' },
  { x: '77%', y: '85%' }, { x: '45%', y: '88%' }, { x: '12%', y: '90%' },
  { x: '50%', y: '12%' }, { x: '35%', y: '30%' }, { x: '58%', y: '48%' },
  { x: '28%', y: '22%' }, { x: '80%', y: '25%' }, { x: '42%', y: '18%' },
  { x: '70%', y: '32%' }, { x: '18%', y: '65%' }, { x: '85%', y: '65%' },
  { x: '35%', y: '78%' }, { x: '62%', y: '82%' }, { x: '55%', y: '92%' }
];

export default function Home() {
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);

  const [cannonTopic, setCannonTopic] = useState('History');
  const [cannonTitle, setCannonTitle] = useState('');
  const [cannonSourceUrl, setCannonSourceUrl] = useState('');
  const [cannonImageUrl, setCannonImageUrl] = useState('');
  const [cannonCaption, setCannonCaption] = useState('');
  const [blueprintIndex, setBlueprintIndex] = useState(0);

  const [posts, setPosts] = useState(INITIAL_POSTS);

  const [hoveredPost, setHoveredPost] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeTopic, setActiveTopic] = useState(null);

  const activePosts = posts.filter(post => post.topic === activeTopic);

  useEffect(() => {
    const handleSecretLogin = (e) => {
      if (e.key.toLowerCase() === 's' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        if (isAdminUnlocked) {
          setIsAdminUnlocked(false);
          return;
        }

        const password = window.prompt("RESTRICTED: Enter Archive Admin Key.");

        if (password === "s0L-uNdeterm1ed#") {
          setIsAdminUnlocked(true);
        } else if (password !== null) {
          alert("Access Denied. Archival tools remain locked.");
        }
      }
    };

    window.addEventListener('keydown', handleSecretLogin);
    return () => window.removeEventListener('keydown', handleSecretLogin);
  }, [isAdminUnlocked]);

  useEffect(() => {
    const fetchCloudStars = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "stars"));
        const cloudStars = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        }));

        setPosts([...INITIAL_POSTS, ...cloudStars]);

        if (cloudStars.length > 0) {
          setBlueprintIndex(cloudStars.length);
        }
      } catch (error) {
        console.error("Error fetching from Firebase:", error);
      }
    };
    fetchCloudStars();
  }, []);

  const fireCannon = async () => {
    if (!cannonSourceUrl || !cannonImageUrl) {
      alert("Requires both a Destination Link and an Image URL!");
      return;
    }

    let coords;
    if (blueprintIndex < CUSTOM_CONSTELLATION_BLUEPRINT.length) {
      coords = CUSTOM_CONSTELLATION_BLUEPRINT[blueprintIndex];
    } else {
      const dynamicX = Math.floor(Math.random() * 80 + 10) + '%';
      const dynamicY = Math.floor(Math.random() * 80 + 10) + '%';
      coords = { x: dynamicX, y: dynamicY };
    }

    const newArchiveStar = {
      title: cannonTitle.trim() || `Archived Discovery #${blueprintIndex + 1}`,
      author: "Archive Admin",
      date: "2026 ERA",
      topic: cannonTopic,
      galaxyX: coords.x,
      galaxyY: coords.y,
      topicX: coords.x,
      topicY: coords.y,
      instagramLink: cannonSourceUrl.trim(),
      localImageUrl: cannonImageUrl.trim(),
      localCaption: cannonCaption.trim()
    };

    try {
      const docRef = await addDoc(collection(db, "stars"), newArchiveStar);
      setPosts([...posts, { ...newArchiveStar, id: docRef.id }]);

      setCannonTitle('');
      setCannonSourceUrl('');
      setCannonImageUrl('');
      setCannonCaption('');
      setBlueprintIndex(blueprintIndex + 1);
    } catch (error) {
      console.error("Firebase write error:", error);
      alert(`Error saving to Firebase: ${error.message}`);
    }
  };

  const deleteStar = async (id) => {
    if (id === 1 || id === 2) {
      alert("Cannot delete core structural architecture.");
      return;
    }

    if (!window.confirm("Are you absolutely certain you want to erase this star node permanently from the cloud database?")) {
      return;
    }

    try {
      await deleteDoc(doc(db, "stars", id));
      setPosts(posts.filter(post => post.id !== id));
      setBlueprintIndex(prev => Math.max(0, prev - 1));
      setSelectedPost(null);
    } catch (error) {
      console.error("Firebase deletion failed:", error);
      alert(`Error purging object data: ${error.message}`);
    }
  };

  return (
    <main style={{ backgroundColor: COLORS.navyBg, color: COLORS.warmYellow, minHeight: '100vh', display: 'flex', fontFamily: FONTS.serif }}>

      <style>{`
        @keyframes twinkle {
          0%, 100% { box-shadow: 0 0 15px ${COLORS.warmYellow}, 0 0 30px ${COLORS.yellowGlow}; opacity: 1; }
          50% { box-shadow: 0 0 5px ${COLORS.warmYellow}, 0 0 10px rgba(245, 213, 118, 0.15); opacity: 0.6; }
        }
        @keyframes fadeInLine {
          from { opacity: 0; stroke-dashoffset: 100; }
          to { opacity: 0.45; stroke-dashoffset: 0; }
        }
        .sol-ext-link {
          color: rgba(245, 213, 118, 0.7);
          text-decoration: none;
          font-family: ${FONTS.narrow};
          font-size: 0.85rem;
          letter-spacing: 2.5px;
          transition: color 0.25s ease, transform 0.25s ease;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .sol-ext-link:hover {
          color: ${COLORS.warmCream};
          transform: translateX(4px);
        }
        .orientation-shield { display: none; }
        @media (max-width: 900px) and (orientation: portrait) {
          .orientation-shield { display: flex !important; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: ${COLORS.navyBg}; z-index: 9999; flex-direction: column; justify-content: center; align-items: center; padding: 40px; text-align: center; }
          .main-archive-interface { display: none !important; }
        }
      `}</style>

      <div className="orientation-shield">
        <div style={{ fontSize: '1.6rem', letterSpacing: '6px', color: COLORS.warmYellow, marginBottom: '20px', fontFamily: FONTS.display }}>SOL UNDETERMINED</div>
        <p style={{ color: COLORS.warmCream, fontSize: '1rem', fontFamily: FONTS.narrow, letterSpacing: '1px', opacity: 0.85 }}>Please rotate your device horizontally.</p>
      </div>

      <div className="main-archive-interface" style={{ display: 'flex', width: '100%', minHeight: '100vh', position: 'relative' }}>

        <section style={{ flex: 1, position: 'relative', borderRight: `1px solid ${COLORS.yellowSubtle}`, zIndex: 10 }}>

          {!activeTopic && (
            <div style={{ position: 'absolute', width: '100%', textAlign: 'center', top: '42%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 1 }}>
              <div style={{ color: 'rgba(245, 213, 118, 0.14)', fontSize: '6rem', letterSpacing: '36px', fontFamily: FONTS.display }}>SOL</div>
              <div style={{ color: 'rgba(245, 213, 118, 0.14)', fontSize: '2.8rem', letterSpacing: '18px', marginTop: '28px', fontFamily: FONTS.display }}>UNDETERMINED</div>
            </div>
          )}

          {activeTopic && (
            <button onClick={(e) => { e.stopPropagation(); setActiveTopic(null); }} style={{ position: 'absolute', top: '30px', left: '30px', backgroundColor: 'rgba(11, 21, 40, 0.85)', border: `1px solid ${COLORS.warmYellow}`, color: COLORS.warmYellow, padding: '8px 18px', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontFamily: FONTS.narrow, letterSpacing: '2px', zIndex: 100 }}>
              ← BACK TO GALAXY
            </button>
          )}

          {activeTopic && (
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 2 }}>
              {activePosts.map((post, index) => {
                if (index === activePosts.length - 1) return null;
                const nextPost = activePosts[index + 1];
                return (
                  <line key={post.id} x1={post.topicX} y1={post.topicY} x2={nextPost.topicX} y2={nextPost.topicY} stroke={COLORS.warmYellow} strokeWidth="0.75" strokeDasharray="6 6" style={{ animation: 'fadeInLine 1.5s ease-out forwards' }} />
                );
              })}
            </svg>
          )}

          {posts.map((post) => {
            const isFaded = activeTopic && post.topic !== activeTopic;
            const currentX = activeTopic ? post.topicX : post.galaxyX;
            const currentY = activeTopic ? post.topicY : post.galaxyY;

            return (
              <div
                key={post.id}
                onMouseEnter={() => !isFaded && setHoveredPost(post)}
                onMouseLeave={() => setHoveredPost(null)}
                onClick={(e) => { e.stopPropagation(); if (!isFaded) setSelectedPost(post); }}
                style={{
                  position: 'absolute', top: currentY, left: currentX, width: '8px', height: '8px',
                  backgroundColor: COLORS.warmYellow, borderRadius: '50%', cursor: isFaded ? 'default' : 'pointer',
                  transition: 'top 0.9s, left 0.9s, transform 0.3s, opacity 0.5s',
                  transform: hoveredPost?.id === post.id ? 'scale(2)' : 'scale(1)',
                  opacity: isFaded ? 0 : 1, pointerEvents: isFaded ? 'none' : 'auto',
                  zIndex: 5, animation: isFaded ? 'none' : `twinkle 4s ease-in-out infinite alternate`
                }}
              ></div>
            )
          })}

          {hoveredPost && !selectedPost && (
            <div style={{ position: 'absolute', top: `calc(${activeTopic ? hoveredPost.topicY : hoveredPost.galaxyY} - 70px)`, left: `calc(${activeTopic ? hoveredPost.topicX : hoveredPost.galaxyX} + 25px)`, backgroundColor: 'rgba(11, 21, 40, 0.92)', backdropFilter: 'blur(8px)', border: `1px solid ${COLORS.yellowBorder}`, padding: '12px 16px', borderRadius: '2px', width: '240px', boxShadow: '0 10px 40px rgba(0,0,0,0.55)', pointerEvents: 'none', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', fontFamily: FONTS.narrow, letterSpacing: '2px', color: COLORS.yellowMuted }}>
                <span>{hoveredPost.topic ? hoveredPost.topic.toUpperCase() : "UNKNOWN"}</span><span>{hoveredPost.date}</span>
              </div>
              <span style={{ color: COLORS.warmCream, fontSize: '1.15rem', fontFamily: FONTS.display, lineHeight: '1.25' }}>{hoveredPost.title}</span>
            </div>
          )}
        </section>

        <nav style={{ width: '270px', padding: '42px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 1, position: 'relative' }}>
          <div>
            <h2 style={{ fontSize: '0.82rem', fontFamily: FONTS.narrow, letterSpacing: '4px', color: COLORS.yellowMuted, marginBottom: '18px', fontWeight: '600' }}>EXPLORE ARCHIVE</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: '65vh' }}>
              {TOPICS_LIST.map((topic) => {
                const isActive = activeTopic === topic;
                return (
                  <button
                    key={topic}
                    onClick={() => setActiveTopic(isActive ? null : topic)}
                    style={{ background: 'none', border: 'none', padding: '2px 0', color: isActive ? COLORS.warmCream : COLORS.warmYellow, textAlign: 'left', fontSize: '1.2rem', lineHeight: '1.25', fontFamily: FONTS.serif, cursor: 'pointer', transition: 'all 0.35s', opacity: isActive ? 1 : 0.6, transform: isActive ? 'translateX(8px)' : 'translateX(0px)', fontWeight: isActive ? '600' : '400' }}
                  >
                    {topic}
                  </button>
                )
              })}
            </div>
          </div>

          <div style={{ borderTop: `1px solid ${COLORS.yellowSubtle}`, paddingTop: '20px', marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '0.72rem', fontFamily: FONTS.narrow, letterSpacing: '3px', color: 'rgba(245, 213, 118, 0.45)', marginBottom: '2px' }}>SOL UNDETERMINED</span>
            {EXTERNAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sol-ext-link"
              >
                {item.label} ↗
              </a>
            ))}
            <span style={{ fontSize: '0.68rem', fontFamily: FONTS.narrow, letterSpacing: '1.5px', color: 'rgba(245, 213, 118, 0.45)', marginTop: '10px' }}>
              © 2026 Sol Undetermined
            </span>
          </div>
        </nav>

        {selectedPost && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(7, 14, 28, 0.92)', backdropFilter: 'blur(12px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
            <div style={{ backgroundColor: COLORS.navyPanel, border: `1px solid ${COLORS.yellowBorder}`, width: '1000px', maxWidth: '92vw', height: '80vh', display: 'flex', overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.75)', position: 'relative' }}>

              <button onClick={() => setSelectedPost(null)} style={{ position: 'absolute', top: '25px', right: '30px', background: 'none', border: 'none', color: COLORS.yellowMuted, fontSize: '0.95rem', letterSpacing: '2px', cursor: 'pointer', fontFamily: FONTS.narrow, zIndex: 110 }}>CLOSE ESC //</button>

              <div style={{ flex: '1.2', backgroundColor: COLORS.navyDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '30px', position: 'relative' }}>
                {selectedPost.localImageUrl ? (
                  <a href={selectedPost.instagramLink || '#'} target="_blank" rel="noopener noreferrer" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
                    <img src={selectedPost.localImageUrl} alt={selectedPost.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', border: `1px solid ${COLORS.yellowBorder}` }} />
                  </a>
                ) : (
                  <div style={{ width: '80%', height: '80%', border: `1px dashed ${COLORS.yellowBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '0.8rem', fontFamily: FONTS.narrow, letterSpacing: '3px', color: COLORS.yellowMuted }}>[ LOCAL VISUAL RECORD NOT ATTACHED ]</span>
                  </div>
                )}
              </div>

              <div style={{ flex: '0.8', padding: '50px 40px', display: 'flex', flexDirection: 'column', overflowY: 'auto', borderLeft: `1px solid ${COLORS.yellowSubtle}`, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', gap: '15px', fontSize: '0.82rem', fontFamily: FONTS.narrow, letterSpacing: '3px', color: COLORS.warmYellow, marginBottom: '18px' }}>
                    <span>{selectedPost.topic ? selectedPost.topic.toUpperCase() : "UNKNOWN"}</span>
                  </div>

                  <h1 style={{ color: COLORS.warmCream, fontSize: '2.1rem', fontFamily: FONTS.display, lineHeight: '1.2', marginBottom: '16px', fontWeight: 'normal' }}>{selectedPost.title}</h1>
                  <div style={{ color: 'rgba(253, 248, 236, 0.88)', fontSize: '1.05rem', fontFamily: FONTS.serif, lineHeight: '1.65', whiteSpace: 'pre-line' }}>
                    {selectedPost.localCaption || "No narrative text compiled yet."}
                  </div>
                </div>

                {isAdminUnlocked && !String(selectedPost.id).startsWith('local-') && (
                  <button
                    onClick={() => deleteStar(selectedPost.id)}
                    style={{ background: 'none', border: '1px solid #FF6B6B', color: '#FF6B6B', padding: '10px', fontSize: '0.8rem', letterSpacing: '2px', cursor: 'pointer', fontFamily: FONTS.narrow, transition: 'all 0.3s', marginTop: '30px', textTransform: 'uppercase' }}
                    onMouseEnter={(e) => { e.target.style.background = '#FF6B6B'; e.target.style.color = COLORS.navyDeep; }}
                    onMouseLeave={(e) => { e.target.style.background = 'none'; e.target.style.color = '#FF6B6B'; }}
                  >
                    [ // PURGE STAR FROM GALAXY ]
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {isAdminUnlocked && (
          <div style={{ position: 'fixed', bottom: '25px', left: '50%', transform: 'translateX(-50%)', zIndex: 100, display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: COLORS.navyPanel, padding: '20px', borderRadius: '6px', border: `1px solid ${COLORS.warmYellow}`, boxShadow: '0px 0px 35px rgba(245, 213, 118, 0.18)', width: '500px' }}>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', fontFamily: FONTS.narrow, color: COLORS.warmYellow, letterSpacing: '2px', fontWeight: 'bold' }}>TARGET SECTOR:</span>
              <select
                value={cannonTopic} onChange={(e) => setCannonTopic(e.target.value)}
                style={{ background: COLORS.navyBg, color: COLORS.warmYellow, border: `1px solid ${COLORS.yellowBorder}`, padding: '4px 8px', fontFamily: FONTS.narrow, fontSize: '0.85rem', outline: 'none', borderRadius: '4px', cursor: 'pointer', flex: 1 }}
              >
                {TOPICS_LIST.map(topic => <option key={topic} value={topic}>{topic.toUpperCase()}</option>)}
              </select>
            </div>

            <input
              type="text" placeholder="Star Node Name / Title..." value={cannonTitle}
              onChange={(e) => setCannonTitle(e.target.value)}
              style={{
                background: COLORS.navyBg,
                border: `1px solid ${COLORS.yellowBorder}`,
                padding: '8px 12px',
                color: COLORS.warmCream,
                fontSize: '0.9rem',
                outline: 'none',
                fontFamily: FONTS.narrow
              }}
            />

            <input
              type="text" placeholder="Paste GitHub Image Link..." value={cannonImageUrl}
              onChange={(e) => setCannonImageUrl(e.target.value)}
              style={{
                background: COLORS.navyBg,
                border: `1px solid ${COLORS.yellowBorder}`,
                padding: '8px 12px',
                color: COLORS.warmCream,
                fontSize: '0.9rem',
                outline: 'none',
                fontFamily: FONTS.narrow
              }}
            />

            <textarea
              placeholder="Paste Captions / Explanatory Text Records Here..." value={cannonCaption}
              onChange={(e) => setCannonCaption(e.target.value)}
              style={{
                background: COLORS.navyBg,
                border: `1px solid ${COLORS.yellowBorder}`,
                padding: '8px 12px',
                color: COLORS.warmCream,
                fontSize: '0.9rem',
                outline: 'none',
                fontFamily: FONTS.serif,
                height: '60px',
                resize: 'none'
              }}
            />

            <input
              type="text" placeholder="Target Link Destination URL..." value={cannonSourceUrl}
              onChange={(e) => setCannonSourceUrl(e.target.value)}
              style={{
                background: COLORS.navyBg,
                border: `1px solid ${COLORS.yellowBorder}`,
                padding: '8px 12px',
                color: COLORS.warmCream,
                fontSize: '0.9rem',
                outline: 'none',
                fontFamily: FONTS.narrow
              }}
            />

            <button
              onClick={fireCannon}
              style={{ background: COLORS.warmYellow, color: COLORS.navyDeep, border: 'none', padding: '12px', fontSize: '0.9rem', fontFamily: FONTS.narrow, fontWeight: 'bold', letterSpacing: '2px', cursor: 'pointer', marginTop: '5px' }}
            >
              FIRE CANNON & SAVE STAR
            </button>
          </div>
        )}

      </div>
    </main>
  );
}