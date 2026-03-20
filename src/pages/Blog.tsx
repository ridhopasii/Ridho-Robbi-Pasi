import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { BlogPost } from '../types';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const snap = await getDocs(query(collection(db, 'blog'), orderBy('createdAt', 'desc')));
        setPosts(snap.docs.map(d => ({ id: d.id, ...d.data() } as BlogPost)));
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-slate-900 pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Inspirasi Perjalanan</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Temukan tips, panduan, dan cerita menarik untuk rencana liburan Anda berikutnya.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-16">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-[600px] bg-white rounded-[3rem] animate-pulse" />
            ))}
          </div>
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl transition-all group"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={post.image || 'https://picsum.photos/seed/blog/800/600'}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-12">
                  <div className="flex items-center space-x-6 text-slate-400 text-sm mb-6">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-emerald-500" />
                      <span>{new Date(post.createdAt).toLocaleDateString('id-ID')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User size={16} className="text-emerald-500" />
                      <span>Admin</span>
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold text-slate-900 mb-6 group-hover:text-emerald-600 transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-slate-500 leading-relaxed mb-8 line-clamp-3">
                    {post.content}
                  </p>

                  <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                    <div className="flex items-center space-x-2">
                      <Tag size={16} className="text-slate-300" />
                      <div className="flex space-x-2">
                        {post.tags.map(tag => (
                          <span key={tag} className="text-xs font-bold text-slate-400 hover:text-emerald-600 cursor-pointer transition-colors">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button className="flex items-center space-x-2 text-emerald-600 font-bold hover:text-emerald-700 transition-colors group/btn">
                      <span>Baca Selengkapnya</span>
                      <ArrowRight size={20} className="group-btn-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[3rem] shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Belum Ada Artikel</h3>
            <p className="text-slate-500">Nantikan artikel menarik dari kami segera.</p>
          </div>
        )}
      </div>
    </div>
  );
}
