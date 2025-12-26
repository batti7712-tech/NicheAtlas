
import React, { useState } from 'react';
import { Search, Globe, ChevronDown, Menu, X, Facebook, Instagram, Twitter, Send } from 'lucide-react';
import { Button, Input } from './UI';
import { Language } from '../types';
import { LANGUAGES, PILLARS, UI_STRINGS, getIcon } from '../constants';

interface PublicLayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (l: Language) => void;
  onNavigate: (path: string) => void;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children, lang, setLang, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const t = UI_STRINGS[lang];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 
              onClick={() => onNavigate('/')}
              className="text-2xl font-serif font-bold cursor-pointer text-slate-900"
            >
              NicheAtlas
            </h1>
            
            <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-600">
              <button onClick={() => onNavigate('/start')} className="hover:text-slate-900 transition-colors">{t.startHere}</button>
              <div className="relative group">
                <button className="flex items-center hover:text-slate-900 transition-colors py-4">
                  {t.categories} <ChevronDown size={14} className="ml-1" />
                </button>
                {/* Mega Menu */}
                <div className="absolute left-0 top-full pt-0 w-[600px] bg-white shadow-xl border border-slate-200 rounded-b-lg hidden group-hover:block">
                  <div className="grid grid-cols-2 p-6 gap-6">
                    {PILLARS.map(p => (
                      <div 
                        key={p.id} 
                        onClick={() => {
                          onNavigate(`/category/${p.slug}`);
                        }}
                        className="flex items-start space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="mt-1 text-emerald-600">
                          {getIcon(p.icon, 24)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{p.name[lang]}</p>
                          <p className="text-xs text-slate-500">{p.description[lang]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={() => onNavigate('/best-of')} className="hover:text-slate-900 transition-colors">{t.bestOf}</button>
              <button onClick={() => onNavigate('/shop')} className="hover:text-slate-900 transition-colors">{t.shop}</button>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-slate-100 rounded-full px-4 py-1.5 focus-within:ring-2 ring-slate-400">
              <Search size={16} className="text-slate-500 mr-2" />
              <input 
                type="text" 
                placeholder={t.searchPlaceholder}
                className="bg-transparent text-sm outline-none w-48 lg:w-64"
              />
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                <Globe size={18} className="mr-1" /> {lang}
              </button>
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-slate-200 shadow-lg rounded-md py-1 z-[60]">
                  {LANGUAGES.map(l => (
                    <button 
                      key={l}
                      onClick={() => { setLang(l); setLangMenuOpen(false); }}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-slate-100 ${lang === l ? 'font-bold text-emerald-600' : ''}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button onClick={() => onNavigate('/newsletter')} size="sm" variant="secondary" className="hidden sm:inline-flex">
              {t.newsletter}
            </Button>

            <button 
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white pt-20 px-4">
          <nav className="flex flex-col space-y-6 text-lg font-medium">
            <button onClick={() => { onNavigate('/start'); setMobileMenuOpen(false); }}>{t.startHere}</button>
            <button onClick={() => { onNavigate('/categories'); setMobileMenuOpen(false); }}>{t.categories}</button>
            <button onClick={() => { onNavigate('/best-of'); setMobileMenuOpen(false); }}>{t.bestOf}</button>
            <button onClick={() => { onNavigate('/shop'); setMobileMenuOpen(false); }}>{t.shop}</button>
            <Button onClick={() => { onNavigate('/newsletter'); setMobileMenuOpen(false); }} variant="secondary">
              {t.newsletter}
            </Button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <h2 className="text-2xl font-serif font-bold text-white">NicheAtlas</h2>
              <p className="text-sm leading-relaxed">{t.footerBlurb}</p>
              <div className="flex space-x-4">
                <Facebook size={20} className="hover:text-white cursor-pointer" />
                <Twitter size={20} className="hover:text-white cursor-pointer" />
                <Instagram size={20} className="hover:text-white cursor-pointer" />
                <Send size={20} className="hover:text-white cursor-pointer" />
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-6">{t.categories}</h3>
              <ul className="space-y-3 text-sm">
                {PILLARS.slice(0, 5).map(p => (
                  <li key={p.id} className="hover:text-white cursor-pointer" onClick={() => onNavigate(`/category/${p.slug}`)}>
                    {p.name[lang]}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li className="hover:text-white cursor-pointer" onClick={() => onNavigate('/about')}>{t.about}</li>
                <li className="hover:text-white cursor-pointer" onClick={() => onNavigate('/contact')}>{t.contact}</li>
                <li className="hover:text-white cursor-pointer" onClick={() => onNavigate('/privacy')}>{t.privacy}</li>
                <li className="hover:text-white cursor-pointer" onClick={() => onNavigate('/terms')}>{t.terms}</li>
                <li className="hover:text-white cursor-pointer" onClick={() => onNavigate('/gdpr')}>GDPR Rights</li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-6">{t.newsletterHeadline}</h3>
              <p className="text-sm mb-4">{t.newsletterSub}</p>
              <div className="flex">
                <Input placeholder="email@example.com" className="bg-slate-800 border-slate-700 text-white rounded-r-none" />
                <Button variant="secondary" className="rounded-l-none">Join</Button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-xs">
            <p className="mb-2 italic text-slate-500">Affiliate Disclosure: Some links may earn us a commission.</p>
            <p>{t.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
