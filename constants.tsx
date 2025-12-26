
import React from 'react';
import { 
  Briefcase, Cpu, Heart, Home, Map, Utensils, GraduationCap, Film, 
  Facebook, Instagram, Twitter, MessageCircle, Send, PlusCircle
} from 'lucide-react';
import { Language, Category } from './types';

export const LANGUAGES: Language[] = ['EN', 'DE', 'IT', 'ES', 'FR', 'RU', 'HU', 'RO', 'SK'];

export const PILLARS: Category[] = [
  { 
    id: '1', slug: 'money-work', featured: true, icon: 'Briefcase',
    name: { EN: 'Money & Work', DE: 'Geld & Arbeit', IT: 'Soldi e Lavoro', ES: 'Dinero y Trabajo', FR: 'Argent et Travail', RU: 'Деньги и работа', HU: 'Pénz és munka', RO: 'Bani și muncă', SK: 'Peniaze a práca' },
    description: { EN: 'Side hustles, saving, tools, careers', DE: 'Nebenverdienst, Sparen, Tools, Karriere', IT: 'Guadagni extra, risparmio, strumenti, carriera', ES: 'Ingresos extra, ahorro, herramientas, carreras', FR: 'Revenus complémentaires, épargne, outils, carrières', RU: 'Подработки, сбережения, инструменты, карьера', HU: 'Mellékállás, megtakarítás, eszközök, karrier', RO: 'Joburi secundare, economisire, instrumente, cariere', SK: 'Vedľajšie príjmy, sporenie, nástroje, kariéra' }
  },
  { 
    id: '2', slug: 'tech-ai', featured: true, icon: 'Cpu',
    name: { EN: 'Tech & AI', DE: 'Tech & KI', IT: 'Tech e IA', ES: 'Tecnología e IA', FR: 'Tech et IA', RU: 'Технологии и ИИ', HU: 'Tech és AI', RO: 'Tech și AI', SK: 'Tech a AI' },
    description: { EN: 'Apps, guides, troubleshooting, reviews', DE: 'Apps, Anleitungen, Fehlerbehebung, Reviews', IT: 'App, guide, risoluzione problemi, recensioni', ES: 'Apps, guías, solución de problemas, reseñas', FR: 'Applications, guides, dépannage, critiques', RU: 'Приложения, руководства, устранение неполадок, обзоры', HU: 'Appok, útmutatók, hibaelhárítás, vélemények', RO: 'Aplicații, ghiduri, depanare, recenzii', SK: 'Aplikácie, návody, riešenie problémov, recenzie' }
  },
  { id: '3', slug: 'health-wellness', featured: true, icon: 'Heart', name: { EN: 'Health & Wellness', DE: 'Gesundheit', IT: 'Salute', ES: 'Salud', FR: 'Santé', RU: 'Здоровье', HU: 'Egészség', RO: 'Sănătate', SK: 'Zdravie' }, description: { EN: 'Habits, fitness, mental health', DE: 'Gewohnheiten, Fitness, psychische Gesundheit', IT: 'Abitudini, fitness, salute mentale', ES: 'Hábitos, fitness, salud mental', FR: 'Habitudes, fitness, santé mentale', RU: 'Привычки, фитнес, психическое здоровье', HU: 'Szokások, fitnesz, mentális egészség', RO: 'Obiceiuri, fitness, sănătate mintală', SK: 'Návyky, fitness, duševné zdravie' } },
  { id: '4', slug: 'home-lifestyle', featured: true, icon: 'Home', name: { EN: 'Home & Lifestyle', DE: 'Haus & Lifestyle', IT: 'Casa e Lifestyle', ES: 'Hogar y Estilo', FR: 'Maison et Lifestyle', RU: 'Дом и образ жизни', HU: 'Otthon és életmód', RO: 'Casă și stil de viață', SK: 'Domov a životný štýl' }, description: { EN: 'Organization, DIY, family life', DE: 'Organisation, DIY, Familienleben', IT: 'Organizzazione, fai-da-te, vita familiare', ES: 'Organización, DIY, vida familiar', FR: 'Organisation, bricolage, vie de famille', RU: 'Организация, DIY, семейная жизнь', HU: 'Szervezés, DIY, családi élet', RO: 'Organizare, DIY, viață de familie', SK: 'Organizácia, DIY, rodinný život' } },
  { id: '5', slug: 'travel-local', featured: true, icon: 'Map', name: { EN: 'Travel & Local', DE: 'Reisen & Lokal', IT: 'Viaggi e Locale', ES: 'Viajes y Local', FR: 'Voyage et Local', RU: 'Путешествия', HU: 'Utazás', RO: 'Călătorii', SK: 'Cestovanie' }, description: { EN: 'Itineraries, tips, gear', DE: 'Routen, Tipps, Ausrüstung', IT: 'Itinerari, consigli, attrezzatura', ES: 'Itinerarios, consejos, equipo', FR: 'Itinéraires, conseils, équipement', RU: 'Маршруты, советы, снаряжение', HU: 'Útvonalak, tippek, felszerelés', RO: 'Itinerarii, sfaturi, echipament', SK: 'Itineráre, tipy, vybavenie' } },
  { id: '6', slug: 'food-cooking', featured: true, icon: 'Utensils', name: { EN: 'Food & Cooking', DE: 'Essen & Kochen', IT: 'Cibo e Cucina', ES: 'Comida y Cocina', FR: 'Cuisine', RU: 'Еда и кулинария', HU: 'Gasztronómia', RO: 'Mâncare și gătit', SK: 'Jedlo a varenie' }, description: { EN: 'Recipes, beginner guides', DE: 'Rezepte, Einsteiger-Guides', IT: 'Ricette, guide per principianti', ES: 'Recetas, guías para principianti', FR: 'Recettes, guides débutants', RU: 'Рецепты, пособия для начинающих', HU: 'Receptek, útmutatók kezdőknek', RO: 'Rețete, ghiduri pentru începători', SK: 'Recepty, príručky pre začiatočníkov' } },
  { id: '7', slug: 'learning-skills', featured: true, icon: 'GraduationCap', name: { EN: 'Learning & Skills', DE: 'Lernen & Skills', IT: 'Apprendimento e Skills', ES: 'Aprendizaje y Skills', FR: 'Apprentissage et Skills', RU: 'Обучение и навыки', HU: 'Tanulás és készségek', RO: 'Învățare și abilități', SK: 'Učenie a zručnosti' }, description: { EN: 'Languages, productivity, study', DE: 'Sprachen, Produktivität, Studium', IT: 'Lingue, produttività, studio', ES: 'Idiomas, productividad, estudio', FR: 'Langues, productivité, étude', RU: 'Языки, продуктивность, учеба', HU: 'Nyelvek, produktivitás, tanulás', RO: 'Limbi străine, productivitate, studiu', SK: 'Jazyky, produktivita, štúdium' } },
  { id: '8', slug: 'entertainment-culture', featured: true, icon: 'Film', name: { EN: 'Entertainment & Culture', DE: 'Unterhaltung & Kultur', IT: 'Intrattenimento e Cultura', ES: 'Entretenimiento y Cultura', FR: 'Divertissement et Culture', RU: 'Развлечения и культура', HU: 'Szórakozás és kultúra', RO: 'Divertisment și cultură', SK: 'Zábava a kultúra' }, description: { EN: 'Books, streaming, hobbies', DE: 'Bücher, Streaming, Hobbys', IT: 'Libri, streaming, hobby', ES: 'Libros, streaming, hobbies', FR: 'Livres, streaming, hobbies', RU: 'Книги, стриминг, хобби', HU: 'Könyvek, streaming, hobbik', RO: 'Cărți, streaming, hobby-uri', SK: 'Knihy, streaming, záľuby' } },
];

export const UI_STRINGS: Record<Language, any> = {
  EN: {
    startHere: "Start Here",
    categories: "Categories",
    bestOf: "Best Of",
    newsletter: "Newsletter",
    about: "About",
    contact: "Contact",
    searchPlaceholder: "Search guides, tips, and hacks...",
    latestPosts: "Latest Guides",
    featuredCategories: "Top Categories",
    newsletterHeadline: "Get the best ideas in your inbox",
    newsletterSub: "Practical guides for real life—across every topic.",
    subscribeBtn: "Subscribe Now",
    shop: "Shop",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    cookieSettings: "Cookie Settings",
    helpful: "Was this helpful?",
    suggestTopic: "Suggest a Topic",
    footerBlurb: "NicheAtlas helps thousands of readers find practical solutions and new ideas across every niche. Join our community of lifelong learners.",
    backToBlog: "Back to Blog",
    premiumOnly: "Premium Member Content",
    readMore: "Read Full Guide",
    socialShare: "Share this idea",
    copyright: "© 2024 NicheAtlas. All rights reserved."
  },
  DE: {
    startHere: "Hier starten",
    categories: "Kategorien",
    bestOf: "Bestes von",
    newsletter: "Newsletter",
    about: "Über uns",
    contact: "Kontakt",
    searchPlaceholder: "Suche Guides, Tipps und Hacks...",
    latestPosts: "Neueste Guides",
    featuredCategories: "Top-Kategorien",
    newsletterHeadline: "Beste Ideen direkt ins Postfach",
    newsletterSub: "Praktische Ratgeber für das echte Leben.",
    subscribeBtn: "Jetzt abonnieren",
    shop: "Shop",
    privacy: "Datenschutz",
    terms: "AGB",
    cookieSettings: "Cookie-Einstellungen",
    helpful: "War das hilfreich?",
    suggestTopic: "Thema vorschlagen",
    footerBlurb: "NicheAtlas hilft Tausenden Lesern, praktische Lösungen in jeder Nische zu finden.",
    backToBlog: "Zurück zum Blog",
    premiumOnly: "Premium-Inhalt",
    readMore: "Vollständigen Guide lesen",
    socialShare: "Diese Idee teilen",
    copyright: "© 2024 NicheAtlas. Alle Rechte vorbehalten."
  },
  // Simplified other translations for brevity in this snippet
  IT: { startHere: "Inizia Qui", categories: "Categorie", bestOf: "Il meglio di", newsletter: "Newsletter", about: "Chi siamo", contact: "Contatti", searchPlaceholder: "Cerca guide...", latestPosts: "Ultime Guide", featuredCategories: "Top Categorie", newsletterHeadline: "Le migliori idee", newsletterSub: "Guide pratiche per la vita reale.", subscribeBtn: "Iscriviti", shop: "Negozio", privacy: "Privacy", terms: "Termini", cookieSettings: "Cookie", helpful: "È stato utile?", suggestTopic: "Suggerisci tema", footerBlurb: "NicheAtlas aiuta migliaia di lettori.", backToBlog: "Torna al Blog", premiumOnly: "Contenuto Premium", readMore: "Leggi tutto", socialShare: "Condividi", copyright: "© 2024 NicheAtlas." },
  ES: { startHere: "Empezar aquí", categories: "Categorías", bestOf: "Lo mejor de", newsletter: "Boletín", about: "Nosotros", contact: "Contacto", searchPlaceholder: "Buscar guías...", latestPosts: "Últimas Guías", featuredCategories: "Top Categorías", newsletterHeadline: "Las mejores ideas", newsletterSub: "Guías prácticas para la vida.", subscribeBtn: "Suscribirse", shop: "Tienda", privacy: "Privacidad", terms: "Términos", cookieSettings: "Cookies", helpful: "¿Útil?", suggestTopic: "Sugerir tema", footerBlurb: "NicheAtlas ayuda a miles de lectores.", backToBlog: "Volver", premiumOnly: "Contenido Premium", readMore: "Leer más", socialShare: "Compartir", copyright: "© 2024 NicheAtlas." },
  FR: { startHere: "Commencer ici", categories: "Catégories", bestOf: "Le meilleur de", newsletter: "Newsletter", about: "À propos", contact: "Contact", searchPlaceholder: "Rechercher...", latestPosts: "Derniers guides", featuredCategories: "Catégories phares", newsletterHeadline: "Le meilleur contenu", newsletterSub: "Guides pratiques.", subscribeBtn: "S'abonner", shop: "Boutique", privacy: "Confidentialité", terms: "Conditions", cookieSettings: "Cookies", helpful: "Utile?", suggestTopic: "Suggérer un sujet", footerBlurb: "NicheAtlas aide des milliers de lecteurs.", backToBlog: "Retour", premiumOnly: "Contenu Premium", readMore: "Lire la suite", socialShare: "Partager", copyright: "© 2024 NicheAtlas." },
  RU: { startHere: "Начать здесь", categories: "Категории", bestOf: "Лучшее", newsletter: "Рассылка", about: "О нас", contact: "Контакт", searchPlaceholder: "Поиск...", latestPosts: "Новые статьи", featuredCategories: "Топ категории", newsletterHeadline: "Лучшие идеи", newsletterSub: "Практические советы.", subscribeBtn: "Подписаться", shop: "Магазин", privacy: "Приватность", terms: "Условия", cookieSettings: "Куки", helpful: "Полезно?", suggestTopic: "Предложить тему", footerBlurb: "NicheAtlas помогает тысячам читателей.", backToBlog: "Назад", premiumOnly: "Премиум контент", readMore: "Читать далее", socialShare: "Поделиться", copyright: "© 2024 NicheAtlas." },
  HU: { startHere: "Kezdőoldal", categories: "Kategóriák", bestOf: "Legjobbak", newsletter: "Hírlevél", about: "Rólunk", contact: "Kapcsolat", searchPlaceholder: "Keresés...", latestPosts: "Legújabb útmutatók", featuredCategories: "Kiemelt kategóriák", newsletterHeadline: "A legjobb ötletek", newsletterSub: "Gyakorlati útmutatók.", subscribeBtn: "Feliratkozás", shop: "Bolt", privacy: "Adatvédelem", terms: "Feltételek", cookieSettings: "Cookie-k", helpful: "Hasznos volt?", suggestTopic: "Téma javaslata", footerBlurb: "NicheAtlas olvasók ezreinek segít.", backToBlog: "Vissza a bloghoz", premiumOnly: "Prémium tartalom", readMore: "Olvasd el", socialShare: "Megosztás", copyright: "© 2024 NicheAtlas." },
  RO: { startHere: "Începe aici", categories: "Categorii", bestOf: "Cele mai bune", newsletter: "Newsletter", about: "Despre", contact: "Contact", searchPlaceholder: "Caută...", latestPosts: "Ultimele ghiduri", featuredCategories: "Top categorii", newsletterHeadline: "Cele mai bune idei", newsletterSub: "Ghiduri practice.", subscribeBtn: "Abonare", shop: "Magazin", privacy: "Confidențialitate", terms: "Termeni", cookieSettings: "Cookie-uri", helpful: "Util?", suggestTopic: "Sugerează un subiect", footerBlurb: "NicheAtlas ajută mii de cititori.", backToBlog: "Înapoi", premiumOnly: "Conținut Premium", readMore: "Citește tot", socialShare: "Distribuie", copyright: "© 2024 NicheAtlas." },
  SK: { startHere: "Začnite tu", categories: "Kategórie", bestOf: "Najlepšie", newsletter: "Newsletter", about: "O nás", contact: "Kontakt", searchPlaceholder: "Hľadať...", latestPosts: "Najnovšie návody", featuredCategories: "Top kategórie", newsletterHeadline: "Najlepšie nápady", newsletterSub: "Praktické rady.", subscribeBtn: "Prihlásiť sa", shop: "Obchod", privacy: "Súkromie", terms: "Podmienky", cookieSettings: "Cookies", helpful: "Bolo to užitočné?", suggestTopic: "Navrhnúť tému", footerBlurb: "NicheAtlas pomáha tisícom čitateľov.", backToBlog: "Späť na blog", premiumOnly: "Prémiový obsah", readMore: "Čítať viac", socialShare: "Zdieľať", copyright: "© 2024 NicheAtlas." }
};

export const getIcon = (iconName: string, size = 20, className = "") => {
  const icons: any = { Briefcase, Cpu, Heart, Home, Map, Utensils, GraduationCap, Film, Facebook, Instagram, Twitter, MessageCircle, Send, PlusCircle };
  const IconComponent = icons[iconName] || Briefcase;
  return <IconComponent size={size} className={className} />;
};
