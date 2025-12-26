
import React from 'react';
import { Share2, Clock, Calendar, ChevronLeft, ThumbsUp, ThumbsDown, Bookmark, ExternalLink } from 'lucide-react';
import { Button, Badge } from '../components/UI';
import { BlogPost, Language } from '../types';
import { PILLARS, UI_STRINGS } from '../constants';

interface BlogPostViewProps {
  post: BlogPost;
  lang: Language;
  onNavigate: (path: string) => void;
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({ post, lang, onNavigate }) => {
  const t = UI_STRINGS[lang];
  const category = PILLARS.find(p => p.id === post.categoryId);

  return (
    <div className="bg-white animate-in slide-in-from-bottom-4 duration-500">
      {/* Breadcrumb & Intro */}
      <div className="container mx-auto px-4 pt-12 pb-16 max-w-4xl">
        <button 
          onClick={() => onNavigate('/')}
          className="flex items-center text-sm font-medium text-slate-500 hover:text-emerald-600 mb-8"
        >
          <ChevronLeft size={16} className="mr-1" /> {t.backToBlog}
        </button>

        <Badge className="bg-emerald-100 text-emerald-700 mb-6 uppercase tracking-widest font-bold">
          {category?.name[lang]}
        </Badge>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 mb-8 leading-tight">
          {post.title[lang]}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-6 border-y border-slate-100 py-6 mb-12">
          <div className="flex items-center space-x-4">
            <img src="https://picsum.photos/seed/author/100/100" className="w-12 h-12 rounded-full border-2 border-emerald-500 p-0.5" />
            <div>
              <p className="text-sm font-bold text-slate-900">NicheAtlas Editorial Team</p>
              <div className="flex items-center text-xs text-slate-500 space-x-3">
                <span className="flex items-center"><Calendar size={12} className="mr-1" /> Updated: {new Date(post.updatedAt).toLocaleDateString()}</span>
                <span className="flex items-center"><Clock size={12} className="mr-1" /> 8 min read</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="rounded-full"><Share2 size={18} /></Button>
            <Button variant="ghost" size="sm" className="rounded-full"><Bookmark size={18} /></Button>
            <Button variant="outline" size="sm" className="rounded-full hidden sm:inline-flex">Follow Us</Button>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-slate lg:prose-xl max-w-none">
          <img src={post.coverImage} className="w-full rounded-2xl mb-12 shadow-lg" />
          
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Table of Contents Sticky */}
            <aside className="lg:w-1/4 hidden lg:block sticky top-24 h-fit">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Contents</p>
              <ul className="space-y-3 text-sm font-medium text-slate-600">
                <li className="hover:text-emerald-600 cursor-pointer text-emerald-600">Introduction</li>
                <li className="hover:text-emerald-600 cursor-pointer">1. The Golden Rule of Savings</li>
                <li className="hover:text-emerald-600 cursor-pointer">2. Essential Toolset</li>
                <li className="hover:text-emerald-600 cursor-pointer">3. Avoiding Common Pitfalls</li>
                <li className="hover:text-emerald-600 cursor-pointer">Conclusion</li>
              </ul>
              <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-xs font-bold mb-2">PRO TIP</p>
                <p className="text-sm text-slate-600">Use our free 50/30/20 calculator to automate this guide's results.</p>
                <Button size="sm" variant="secondary" className="mt-4 w-full">Get Tool</Button>
              </div>
            </aside>

            {/* Main Text */}
            <div className="lg:w-3/4 text-slate-700 leading-relaxed text-lg" dangerouslySetInnerHTML={{ __html: post.content[lang] }}>
              {/* Dynamic content here */}
            </div>
          </div>
        </div>

        {/* Post Footer Interaction */}
        <div className="mt-20 pt-12 border-t border-slate-200">
          <div className="bg-slate-50 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-6">
            <div>
              <h5 className="text-lg font-bold text-slate-900 mb-2">{t.helpful}</h5>
              <p className="text-sm text-slate-500">Your feedback helps us create better guides for everyone.</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="space-x-2">
                <ThumbsUp size={18} /> <span>Yes, thank you!</span>
              </Button>
              <Button variant="outline" className="space-x-2">
                <ThumbsDown size={18} /> <span>Not really</span>
              </Button>
            </div>
          </div>

          <div className="mt-12 text-center bg-emerald-600 text-white p-12 rounded-3xl">
            <h5 className="text-2xl font-serif font-bold mb-4">Want more guides like this?</h5>
            <p className="text-emerald-100 mb-8 max-w-lg mx-auto">Subscribe to the NicheAtlas weekly and get the top 5 ideas delivered to you every Monday morning.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <input type="email" placeholder="email@example.com" className="px-6 py-3 rounded-lg text-slate-900 outline-none w-full sm:w-64" />
              <Button variant="primary" className="bg-slate-900 hover:bg-black border-none">Sign Me Up</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
