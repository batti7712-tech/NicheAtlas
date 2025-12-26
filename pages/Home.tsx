
import React from 'react';
import { Search, ArrowRight, Star, TrendingUp, HelpCircle } from 'lucide-react';
import { Button, Badge } from '../components/UI';
import { BlogPost, Category, Language } from '../types';
import { PILLARS, UI_STRINGS, getIcon } from '../constants';

interface HomeProps {
  lang: Language;
  posts: BlogPost[];
  onNavigate: (path: string) => void;
}

export const Home: React.FC<HomeProps> = ({ lang, posts, onNavigate }) => {
  const t = UI_STRINGS[lang];
  
  // Loading state guard to prevent crashing on initial render when posts are empty
  if (!posts || posts.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin mb-4"></div>
          <p className="text-slate-500 font-medium">Loading Atlas...</p>
        </div>
      </div>
    );
  }

  const featuredPost = posts[0];
  const latestPosts = posts.slice(1, 7);
  const featuredCategories = PILLARS.filter(p => p.featured);

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 lg:py-32">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Badge className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-6">
            Trusted by 50,000+ Readers Monthly
          </Badge>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
            Find the best ideas in every niche.
          </h2>
          <p className="text-xl text-slate-400 mb-10 leading-relaxed">
            Practical, well-researched guides for finance, tech, lifestyle, and more. 
            Level up your daily life with our curated collections.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" variant="secondary" onClick={() => onNavigate('/start')} className="w-full sm:w-auto">
              {t.startHere} <ArrowRight size={18} className="ml-2" />
            </Button>
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                type="text" 
                placeholder={t.searchPlaceholder}
                className="w-full h-14 pl-12 pr-4 bg-slate-800 border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-slate-500 text-sm">
            <span className="flex items-center"><Star size={14} className="mr-1 text-emerald-500" /> Fact-Checked Content</span>
            <span className="flex items-center"><TrendingUp size={14} className="mr-1 text-emerald-500" /> Updated Daily</span>
            <span className="flex items-center"><HelpCircle size={14} className="mr-1 text-emerald-500" /> Expert Perspectives</span>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-3xl font-serif font-bold text-slate-900">{t.featuredCategories}</h3>
            <button className="text-emerald-600 font-semibold flex items-center hover:underline">
              View All <ArrowRight size={16} className="ml-1" />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {PILLARS.map(p => (
              <div 
                key={p.id}
                onClick={() => onNavigate(`/category/${p.slug}`)}
                className="flex flex-col items-center justify-center p-6 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer text-center group"
              >
                <div className="p-3 rounded-full bg-white shadow-sm mb-4 text-emerald-600 group-hover:scale-110 transition-transform">
                  {getIcon(p.icon, 28)}
                </div>
                <span className="font-semibold text-sm text-slate-800">{p.name[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Content Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-3xl font-serif font-bold text-slate-900">{t.latestPosts}</h3>
            <div className="flex space-x-2">
              <Badge className="bg-white border text-slate-600 cursor-pointer hover:bg-slate-100">Most Read</Badge>
              <Badge className="bg-white border text-slate-600 cursor-pointer hover:bg-slate-100">Editor's Picks</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Big Featured Card */}
            {featuredPost && (
              <div 
                className="lg:col-span-2 relative group cursor-pointer overflow-hidden rounded-2xl"
                onClick={() => onNavigate(`/post/${featuredPost.slug}`)}
              >
                <img 
                  src={featuredPost.coverImage} 
                  alt={featuredPost.title[lang]} 
                  className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <Badge className="bg-emerald-500 text-white mb-4">CORNERSTONE GUIDE</Badge>
                  <h4 className="text-3xl md:text-4xl font-serif font-bold mb-4 group-hover:underline underline-offset-4">
                    {featuredPost.title[lang]}
                  </h4>
                  <p className="text-slate-300 max-w-xl line-clamp-2">
                    {featuredPost.excerpt[lang]}
                  </p>
                </div>
              </div>
            )}

            {/* List Sidebar */}
            <div className="space-y-6">
              {latestPosts.slice(0, 4).map(post => (
                <div 
                  key={post.id}
                  onClick={() => onNavigate(`/post/${post.slug}`)}
                  className="flex space-x-4 group cursor-pointer"
                >
                  <img src={post.coverImage} className="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
                      {PILLARS.find(p => p.id === post.categoryId)?.name[lang]}
                    </span>
                    <h5 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
                      {post.title[lang]}
                    </h5>
                    <p className="text-xs text-slate-500 mt-1">5 min read • Updated yesterday</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="flex-1 space-y-6 relative z-10">
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">
                {t.newsletterHeadline}
              </h3>
              <p className="text-slate-400 text-lg">
                Join our community. Get weekly hacks, guide summaries, and exclusive templates sent straight to your inbox. No spam, ever.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
                <label className="flex items-center space-x-2"><input type="checkbox" defaultChecked className="accent-emerald-500" /> <span>Money & Work</span></label>
                <label className="flex items-center space-x-2"><input type="checkbox" defaultChecked className="accent-emerald-500" /> <span>Tech & AI</span></label>
                <label className="flex items-center space-x-2"><input type="checkbox" defaultChecked className="accent-emerald-500" /> <span>Health & Travel</span></label>
                <label className="flex items-center space-x-2"><input type="checkbox" defaultChecked className="accent-emerald-500" /> <span>Home & Skills</span></label>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input type="email" placeholder="Your best email address" className="bg-slate-800 border-slate-700 text-white rounded-lg px-6 py-4 flex-grow outline-none focus:ring-2 ring-emerald-500" />
                <Button size="lg" variant="secondary">{t.subscribeBtn}</Button>
              </div>
              <p className="text-xs text-slate-500">By subscribing, you agree to our Privacy Policy. Opt-out at any time.</p>
            </div>
            <div className="hidden lg:block relative z-10">
              <img src="https://picsum.photos/seed/news/400/500" className="rounded-2xl shadow-2xl rotate-3 w-72" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
