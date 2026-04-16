import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { MessageCircle, Heart, Send, Image as ImageIcon, User } from 'lucide-react';

interface Post {
  id: number;
  author: string;
  avatar: string;
  time: string;
  content: string;
  image?: string;
  likes: number;
  liked: boolean;
  replies: { author: string; content: string; time: string }[];
}

const initialPosts: Post[] = [
  {
    id: 1, author: 'Ramesh Kumar', avatar: '🧑‍🌾', time: '2 hours ago',
    content: 'My wheat crop is growing really well this season! Used the fertilizer recommendation from Krishi-Sense and the difference is amazing. N-P-K balanced application really works!',
    likes: 24, liked: false,
    replies: [
      { author: 'Suresh Yadav', content: 'Great to hear! Which fertilizer brand did you use?', time: '1 hour ago' },
      { author: 'Ramesh Kumar', content: 'I used DAP + Urea mix as recommended. 50kg DAP and 45kg Urea per acre.', time: '45 min ago' },
    ]
  },
  {
    id: 2, author: 'Priya Devi', avatar: '👩‍🌾', time: '5 hours ago',
    content: 'Can anyone help identify this pest on my cotton plants? The leaves are turning yellow with small white spots underneath.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    likes: 12, liked: false,
    replies: [
      { author: 'Dr. Anil Sharma', content: 'This looks like whitefly infestation. Try neem oil spray (5ml/litre) in the evening. Repeat every 5 days.', time: '4 hours ago' },
    ]
  },
  {
    id: 3, author: 'Jagdish Patel', avatar: '🧑‍🌾', time: '1 day ago',
    content: 'Installed the IoT soil moisture sensor last week. Very helpful — it correctly predicted my field needed water 2 days before I would have noticed visually. Saved my potato crop!',
    likes: 45, liked: false,
    replies: [
      { author: 'Meena Kumari', content: 'How much does the sensor cost?', time: '20 hours ago' },
      { author: 'Jagdish Patel', content: '₹200/month for 6 months + ₹500 installation. Worth every rupee!', time: '18 hours ago' },
    ]
  },
  {
    id: 4, author: 'Sunita Sharma', avatar: '👩‍🌾', time: '2 days ago',
    content: 'Applied for PM-KISAN through the subsidies page. Got my first installment of ₹2,000 within 3 weeks! Thank you Krishi-Sense for making it easy to find eligible schemes.',
    likes: 67, liked: false,
    replies: []
  },
];

const Community = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [newPost, setNewPost] = useState('');
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');

  const handlePost = () => {
    if (!newPost.trim()) return;
    setPosts([{
      id: Date.now(), author: user?.username || 'You', avatar: '🌱', time: 'Just now',
      content: newPost, likes: 0, liked: false, replies: []
    }, ...posts]);
    setNewPost('');
  };

  const toggleLike = (id: number) => {
    setPosts(posts.map(p => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));
  };

  const handleReply = (id: number) => {
    if (!replyText.trim()) return;
    setPosts(posts.map(p => p.id === id ? {
      ...p, replies: [...p.replies, { author: user?.username || 'You', content: replyText, time: 'Just now' }]
    } : p));
    setReplyText('');
    setReplyTo(null);
  };

  return (
    <Layout>
      <div className="space-y-6 max-w-2xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('community')} 🌾</h1>
          <p className="text-sm text-muted-foreground mt-1">Ask questions, share experiences, help fellow farmers</p>
        </div>

        {/* New Post */}
        <div className="bg-card rounded-xl border border-border p-4">
          <textarea value={newPost} onChange={e => setNewPost(e.target.value)} rows={3}
            placeholder={t('askQuestion')} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-primary resize-none text-sm" />
          <div className="flex justify-between items-center mt-2">
            <button className="text-muted-foreground hover:text-foreground transition p-2"><ImageIcon size={18} /></button>
            <button onClick={handlePost} disabled={!newPost.trim()}
              className="px-5 py-2 gradient-farm text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition disabled:opacity-50 flex items-center gap-1.5">
              <Send size={14} /> {t('post')}
            </button>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {posts.map((post, i) => (
            <motion.div key={post.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}}
              className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-leaf-light flex items-center justify-center text-lg">{post.avatar}</div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{post.author}</p>
                  <p className="text-xs text-muted-foreground">{post.time}</p>
                </div>
              </div>
              <p className="text-sm text-foreground leading-relaxed">{post.content}</p>
              {post.image && <img src={post.image} alt="" className="w-full h-48 object-cover rounded-lg mt-3" />}
              
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
                <button onClick={() => toggleLike(post.id)} className={`flex items-center gap-1 text-sm transition ${post.liked ? 'text-destructive' : 'text-muted-foreground hover:text-destructive'}`}>
                  <Heart size={16} fill={post.liked ? 'currentColor' : 'none'} /> {post.likes}
                </button>
                <button onClick={() => setReplyTo(replyTo === post.id ? null : post.id)}
                  className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition">
                  <MessageCircle size={16} /> {post.replies.length} {t('reply')}
                </button>
              </div>

              {/* Replies */}
              {post.replies.length > 0 && (
                <div className="mt-3 space-y-2 pl-4 border-l-2 border-primary/20">
                  {post.replies.map((r, j) => (
                    <div key={j} className="bg-muted/50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-foreground">{r.author}</span>
                        <span className="text-xs text-muted-foreground">{r.time}</span>
                      </div>
                      <p className="text-xs text-foreground">{r.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {replyTo === post.id && (
                <div className="mt-3 flex gap-2">
                  <input value={replyText} onChange={e => setReplyText(e.target.value)} placeholder={`${t('reply')}...`}
                    className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-primary"
                    onKeyDown={e => e.key === 'Enter' && handleReply(post.id)} />
                  <button onClick={() => handleReply(post.id)} className="px-4 py-2 gradient-farm text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition">
                    <Send size={14} />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Community;
