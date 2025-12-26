
import React, { useState, useEffect } from 'react';
import { DataService } from './services/dataService';
import { BlogPost, Language, Category, NewsletterSubscriber } from './types';
import { PublicLayout } from './components/PublicLayout';
import { Home } from './pages/Home';
import { BlogPostView } from './pages/BlogPostView';
import { AdminDashboard } from './pages/Admin';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('EN');
  const [path, setPath] = useState('/');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    DataService.init();
    setPosts(DataService.getPosts());
    setSubscribers(DataService.getSubscribers());
    
    // Check hash for initial routing
    const handleHash = () => {
      const h = window.location.hash.replace('#', '') || '/';
      if (h === '/admin') setIsAdmin(true);
      else setIsAdmin(false);
      setPath(h);
    };

    window.addEventListener('hashchange', handleHash);
    handleHash();

    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigate = (newPath: string) => {
    window.location.hash = newPath;
  };

  if (isAdmin) {
    return (
      <AdminDashboard 
        posts={posts} 
        subscribers={subscribers}
        onExit={() => navigate('/')} 
      />
    );
  }

  // Routing Logic
  let content = <Home lang={lang} posts={posts} onNavigate={navigate} />;

  if (path.startsWith('/post/')) {
    const slug = path.split('/post/')[1];
    const post = posts.find(p => p.slug === slug);
    if (post) {
      content = <BlogPostView post={post} lang={lang} onNavigate={navigate} />;
    }
  }

  return (
    <PublicLayout lang={lang} setLang={setLang} onNavigate={navigate}>
      {content}
      
      {/* Dev Secret Admin Entry */}
      <div className="fixed bottom-4 right-4 opacity-0 hover:opacity-100 transition-opacity">
        <button onClick={() => navigate('/admin')} className="text-[10px] text-slate-400">Admin</button>
      </div>
    </PublicLayout>
  );
};

export default App;
