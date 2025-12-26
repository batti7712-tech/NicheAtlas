
import { BlogPost, Category, DigitalProduct, Language, SiteSettings, User, UserRole, NewsletterSubscriber } from '../types';
import { PILLARS } from '../constants';

const STORAGE_KEYS = {
  POSTS: 'na_posts',
  CATEGORIES: 'na_categories',
  PRODUCTS: 'na_products',
  SETTINGS: 'na_settings',
  USERS: 'na_users',
  SUBSCRIBERS: 'na_subscribers',
  CONTACTS: 'na_contacts'
};

export class DataService {
  static init() {
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      const defaultSettings: SiteSettings = {
        primaryTagline: "Find the best ideas in every niche.",
        alternateTagline: "Practical guides for real life—across every topic.",
        primaryColor: "#0f172a",
        secondaryColor: "#10b981",
        logo: "NicheAtlas",
        affiliateDisclosure: "Some links on this site are affiliate links. We may earn a commission at no cost to you."
      };
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSettings));
    }

    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(PILLARS));
    }

    if (!localStorage.getItem(STORAGE_KEYS.POSTS)) {
      // Create 30 seed posts
      const seedPosts: BlogPost[] = Array.from({ length: 32 }).map((_, i) => ({
        id: `p-${i}`,
        slug: `how-to-save-money-fast-${i}`,
        title: { EN: `How to Save Your First $1,000 Fast (Part ${i + 1})`, DE: `Wie man die ersten 1.000 € schnell spart`, IT: `Come risparmiare i tuoi primi 1.000€ velocemente`, ES: `Cómo ahorrar tus primeros $1,000 rápido`, FR: `Comment épargner vos premiers 1 000 € rapidement`, RU: `Как быстро накопить первую 1000$`, HU: `Hogyan spórolj meg gyorsan 1000 dollárt`, RO: `Cum să economisești primii 1.000 USD rapid`, SK: `Ako rýchlo ušetriť prvých 1 000 USD` },
        excerpt: { EN: 'Practical tips to jumpstart your savings journey today.', DE: 'Praktische Tipps, um heute mit dem Sparen zu beginnen.', IT: 'Consigli pratici per iniziare a risparmiare oggi.', ES: 'Consejos prácticos para empezar a ahorrar hoy.', FR: 'Conseils pratiques pour commencer à épargner dès aujourd\'hui.', RU: 'Практические советы, чтобы начать копить сегодня.', HU: 'Gyakorlati tippek a spóroláshoz.', RO: 'Sfaturi practice pentru a începe să economisești.', SK: 'Praktické tipy na šetrenie.' },
        content: { EN: `<h2>Step 1: Track Expenses</h2><p>You can't save what you don't track. Use an app or a simple spreadsheet.</p><h2>Step 2: Automate</h2><p>Set up a recurring transfer to your savings account.</p>`, DE: `<p>Verfolgen Sie Ihre Ausgaben...</p>`, IT: `<p>Traccia le tue spese...</p>`, ES: `<p>Rastrea tus gastos...</p>`, FR: `<p>Suivez vos dépenses...</p>`, RU: `<p>Отслеживайте расходы...</p>`, HU: `<p>Kövesd a kiadásaidat...</p>`, RO: `<p>Urmărește cheltuielile...</p>`, SK: `<p>Sledujte svoje výdavky...</p>` },
        coverImage: `https://picsum.photos/seed/${i + 100}/800/600`,
        categoryId: PILLARS[i % PILLARS.length].id,
        authorId: 'user-1',
        status: 'PUBLISHED',
        publishedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tags: ['saving', 'finance', 'lifestyle'],
        isPremium: i % 5 === 0,
        viewCount: Math.floor(Math.random() * 5000),
        helpfulVotes: Math.floor(Math.random() * 200),
        unhelpfulVotes: Math.floor(Math.random() * 20)
      }));
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(seedPosts));
    }

    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      const products: DigitalProduct[] = [
        { id: '1', name: 'Premium Budget Planner', description: 'Ultimate spreadsheet for finances.', price: 19.99, image: 'https://picsum.photos/seed/p1/400/400', fileUrl: '#', category: 'Money' },
        { id: '2', name: 'AI Mastery Guide', description: 'Learn how to prompt like a pro.', price: 29.99, image: 'https://picsum.photos/seed/p2/400/400', fileUrl: '#', category: 'Tech' },
        { id: '3', name: '30-Day Healthy Habit Tracker', description: 'Reset your lifestyle.', price: 9.99, image: 'https://picsum.photos/seed/p3/400/400', fileUrl: '#', category: 'Health' },
      ];
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }
  }

  static getPosts(): BlogPost[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.POSTS) || '[]');
  }

  static getCategories(): Category[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES) || '[]');
  }

  static getProducts(): DigitalProduct[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || '[]');
  }

  static getSettings(): SiteSettings {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}');
  }

  static getSubscribers(): NewsletterSubscriber[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBSCRIBERS) || '[]');
  }

  static savePost(post: BlogPost) {
    const posts = this.getPosts();
    const idx = posts.findIndex(p => p.id === post.id);
    if (idx >= 0) posts[idx] = post;
    else posts.push(post);
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  }

  static subscribe(email: string, interests: string[]) {
    const subs = this.getSubscribers();
    if (!subs.find(s => s.email === email)) {
      subs.push({
        id: Math.random().toString(36).substr(2, 9),
        email,
        interests,
        isPremium: false,
        joinedAt: new Date().toISOString()
      });
      localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(subs));
    }
  }
}
