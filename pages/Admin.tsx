
import React, { useState } from 'react';
import { 
  LayoutDashboard, FileText, Image as ImageIcon, Settings, 
  Users, Mail, DollarSign, BarChart3, MessageSquare, ShieldCheck, 
  Plus, Search, Edit2, Trash2, Eye, ExternalLink, ThumbsUp
} from 'lucide-react';
import { Button, Input, Badge } from '../components/UI';
import { BlogPost, Category, UserRole } from '../types';
import { PILLARS } from '../constants';

interface AdminProps {
  posts: BlogPost[];
  subscribers: any[];
  onExit: () => void;
}

export const AdminDashboard: React.FC<AdminProps> = ({ posts, subscribers, onExit }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const SidebarItem = ({ id, icon: Icon, label }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === id ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 flex flex-col p-4">
        <div className="flex items-center space-x-3 px-4 mb-10">
          <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center font-bold">NA</div>
          <span className="font-serif font-bold text-xl">Admin Panel</span>
        </div>

        <nav className="flex-grow space-y-1">
          <SidebarItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem id="posts" icon={FileText} label="Content / Posts" />
          <SidebarItem id="media" icon={ImageIcon} label="Media Library" />
          <SidebarItem id="subscribers" icon={Users} label="Subscribers" />
          <SidebarItem id="newsletter" icon={Mail} label="Newsletter Tool" />
          <SidebarItem id="monetization" icon={DollarSign} label="Monetization" />
          <SidebarItem id="analytics" icon={BarChart3} label="Analytics" />
          <SidebarItem id="moderation" icon={MessageSquare} label="Moderation" />
        </nav>

        <div className="pt-4 border-t border-slate-800 space-y-1">
          <SidebarItem id="settings" icon={Settings} label="Settings" />
          <SidebarItem id="security" icon={ShieldCheck} label="Compliance/GDPR" />
          <button 
            onClick={onExit}
            className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white transition-colors"
          >
            <ExternalLink size={20} />
            <span className="font-medium">Exit Admin</span>
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-grow flex flex-col overflow-hidden bg-slate-900">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-950/50">
          <h2 className="text-xl font-bold capitalize">{activeTab}</h2>
          <div className="flex items-center space-x-4">
            <div className="bg-slate-800 rounded-full px-4 py-1.5 flex items-center text-sm">
              <Search size={14} className="mr-2 text-slate-400" />
              <input type="text" placeholder="Global search..." className="bg-transparent outline-none" />
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-700"></div>
          </div>
        </header>

        {/* Dynamic Panel */}
        <div className="flex-grow overflow-y-auto p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Views', val: '1.2M', growth: '+12%', icon: Eye },
                  { label: 'Subscribers', val: subscribers.length.toLocaleString(), growth: '+5%', icon: Users },
                  // ThumbsUp is now correctly imported from lucide-react
                  { label: 'Helpful Votes', val: '8.4k', growth: '+24%', icon: ThumbsUp },
                  { label: 'Monthly Revenue', val: '$4,250', growth: '+8%', icon: DollarSign },
                ].map((stat, i) => (
                  <div key={i} className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg">
                        <stat.icon size={20} />
                      </div>
                      <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">{stat.growth}</span>
                    </div>
                    <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.val}</p>
                  </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
                  <div className="p-6 border-b border-slate-700 flex items-center justify-between">
                    <h3 className="font-bold">Recent Content Activity</h3>
                    <Button size="sm" variant="secondary"><Plus size={16} className="mr-2" /> New Post</Button>
                  </div>
                  <div className="divide-y divide-slate-700">
                    {posts.slice(0, 5).map(post => (
                      <div key={post.id} className="p-4 flex items-center justify-between hover:bg-slate-700/30 transition-colors">
                        <div className="flex items-center space-x-4">
                          <img src={post.coverImage} className="w-12 h-12 object-cover rounded" />
                          <div>
                            <p className="font-medium truncate max-w-xs">{post.title.EN}</p>
                            <p className="text-xs text-slate-500">{new Date(post.updatedAt).toLocaleDateString()} • Published</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 hover:bg-slate-600 rounded"><Edit2 size={16} /></button>
                          <button className="p-2 hover:bg-slate-600 rounded"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
                  <h3 className="font-bold mb-6">Topic Suggestions</h3>
                  <div className="space-y-4">
                    {[
                      { topic: "Remote work taxes for digital nomads", by: "user@example.com", cat: "Money" },
                      { topic: "Best AI tools for video editing", by: "creator@web.com", cat: "Tech" },
                      { topic: "Minimalist packing for a year in Asia", by: "traveler@joy.com", cat: "Travel" },
                    ].map((s, i) => (
                      <div key={i} className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                        <Badge className="bg-slate-800 text-slate-300 mb-2">{s.cat}</Badge>
                        <p className="text-sm font-medium mb-1">{s.topic}</p>
                        <p className="text-xs text-slate-500">From: {s.by}</p>
                        <div className="mt-3 flex space-x-2">
                          <button className="text-xs font-bold text-emerald-500 hover:underline">Approve</button>
                          <button className="text-xs font-bold text-red-400 hover:underline">Ignore</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'posts' && (
            <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center space-x-4 flex-grow max-w-lg">
                  <Input placeholder="Search posts..." className="bg-slate-900 border-slate-700 text-white" />
                  <select className="bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-sm outline-none">
                    <option>All Languages</option>
                    <option>English</option>
                    <option>German</option>
                  </select>
                </div>
                <Button variant="secondary"><Plus size={16} className="mr-2" /> Create New Post</Button>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-950/50 text-slate-400 text-xs uppercase tracking-widest border-b border-slate-700">
                    <th className="px-6 py-4">Post Title</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Performance</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {posts.map(post => (
                    <tr key={post.id} className="hover:bg-slate-700/20 transition-colors text-sm">
                      <td className="px-6 py-4 flex items-center space-x-3">
                        <img src={post.coverImage} className="w-10 h-10 rounded object-cover" />
                        <span className="font-medium truncate max-w-xs">{post.title.EN}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className="bg-emerald-500/10 text-emerald-500">Published</Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-400">
                        {PILLARS.find(p => p.id === post.categoryId)?.name.EN}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-xs">{post.viewCount.toLocaleString()} views</span>
                          <span className="text-[10px] text-emerald-400">+{Math.floor(Math.random() * 50)}% this wk</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button className="p-1.5 hover:bg-slate-600 rounded text-slate-400"><Edit2 size={16} /></button>
                          <button className="p-1.5 hover:bg-slate-600 rounded text-slate-400"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
