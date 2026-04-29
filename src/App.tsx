/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Menu, 
  X,
  ExternalLink,
  Award,
  Globe,
  Clock
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Components ---

const StepsModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  const steps = [
    { title: "Maqsadni aniqlash", desc: "Qaysi yo'nalish va qaysi OTMga kirishni aniq belgilab oling." },
    { title: "Tayyorgarlik rejasi", desc: "Har kunlik va haftalik o'qish tartibini qat'iy rejalashtiring." },
    { title: "Til o'rganish", desc: "IELTS yoki CEFR sertifikatlarini olishga harakat qiling, bu sizga imtiyoz beradi." },
    { title: "Fanlarni chuqurlashtirish", desc: "Asosiy mutaxassislik fanlaridan nazariy va amaliy bilimlarni kuchaytiring." },
    { title: "Testlar bilan ishlash", desc: "DTM standartidagi testlarni vaqtga qarab ishlash malakasini oshiring." },
    { title: "Ruhiy tayyorgarlik", desc: "Stressga qarshi turish va o'zingizga bo'lgan ishonchni mustahkamlang." },
    { title: "Hujjatlar va vaqt", desc: "Qabul jarayonlarini kuzatib boring va hujjatlarni kechiktirmasdan topshiring." },
    { title: "Imtihon kungi diqqat", desc: "Imtihon kuni maksimal darajada diqqatni jamlab, bilimlaringizni namoyish eting." },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        <div className="bg-blue-600 p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-3xl font-bold mb-2">🎓 OTMga kirish sari 8 qadam</h2>
          <p className="text-blue-100 italic">Muvaffaqiyatli talaba bo'lish sirlari</p>
        </div>
        <div className="p-8 max-h-[60vh] overflow-y-auto">
          <div className="grid gap-6">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4 items-start group">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{step.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button onClick={onClose} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
            Tushunarli
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Bosh sahifa', href: '#home' },
    { name: 'Maktab haqida', href: '#about' },
    { name: 'Galereya', href: '#gallery' },
    { name: 'Yangiliklar', href: '#news' },
    { name: 'Bog\'lanish', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${scrolled ? 'bg-blue-600' : 'bg-white/20 backdrop-blur-md'}`}>
              <GraduationCap className={`w-8 h-8 ${scrolled ? 'text-white' : 'text-white'}`} />
            </div>
            <span className={`font-bold text-xl tracking-tight ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              8-MAKTAB
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-500 ${scrolled ? 'text-gray-600' : 'text-white/90'}`}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-xl active:scale-95">
              Kirish
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={`p-2 ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white shadow-xl py-4 px-4 absolute w-full top-full"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-3 text-gray-700 hover:text-blue-600 font-medium border-b border-gray-100 last:border-0"
            >
              {link.name}
            </a>
          ))}
          <button className="w-full mt-4 bg-blue-600 text-white py-3 rounded-xl font-semibold">
            Kirish
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = ({ onStepsClick }: { onStepsClick: () => void }) => {
  return (
    <section id="home" className="relative h-screen flex items-center pt-20 overflow-hidden bg-gray-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/school8/1920/1080?brightness=0.6" 
          alt="School Building" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 backdrop-blur-md border border-blue-400/30 mb-6 font-mono text-xs uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Bekobod shahri
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Bilim sari <br /> 
            <span 
              onClick={onStepsClick}
              className="text-blue-400 cursor-pointer hover:text-blue-300 hover:underline decoration-blue-400/40 transition-all active:scale-95"
            >
              8-qadam
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
            Bekobod shahar 8-umumiy o'rta ta'lim maktabida zamonaviy yondashuv va sifatli ta'lim bilan kelajakni quring.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#news"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-blue-900/20 hover:shadow-2xl hover:shadow-blue-500/40 active:scale-95 group flex items-center gap-2"
            >
              Batafsil ma'lumot
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:+998959530585"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Biz bilan bog'lanish
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/30 rounded-full blur-[100px]" />
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "O'quvchilar", value: "1,200+", icon: Users },
    { label: "O'qituvchilar", value: "85+", icon: GraduationCap },
    { label: "Sinflar", value: "45+", icon: BookOpen },
    { label: "Yillik Tajriba", value: "30+", icon: Award },
  ];

  return (
    <section className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="inline-flex p-3 rounded-2xl bg-white shadow-sm border border-gray-100 mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ title, description, icon: Icon, color }: any) => (
  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
    <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform`}>
      <Icon className="w-7 h-7 text-white" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
    <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
  </div>
);

const Features = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Bizning Ustivorliklarimiz</h2>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Nima uchun aynan bizning maktab?
          </h2>
          <p className="text-lg text-gray-600">
            Biz o'quvchilarning har tomonlama rivojlanishi uchun barcha sharoitlarni yaratib beramiz.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            title="Zamonaviy IT Laboratoriya" 
            description="Eng so'nggi noutbuklar va yuqori tezlikdagi internet bilan jihozlangan kompyuter sinflari."
            icon={Globe}
            color="bg-blue-600"
          />
          <FeatureCard 
            title="Sifatli Ta'lim" 
            description="O'z ustida ishlaydigan, tajribali va toifali o'qituvchilar jamoasi sizning xizmatingizda."
            icon={GraduationCap}
            color="bg-indigo-600"
          />
          <FeatureCard 
            title="Fan To'garaklari" 
            description="Matematika, ingliz tili va rus tili fanlaridan qo'shimcha chuqurlashtirilgan mashg'ulotlar."
            icon={BookOpen}
            color="bg-sky-600"
          />
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { url: "https://picsum.photos/seed/school-life-1/800/600", title: "Dars jarayoni" },
    { url: "https://picsum.photos/seed/school-life-2/800/600", title: "Sport tadbiri" },
    { url: "https://picsum.photos/seed/school-life-3/800/600", title: "IT darsi" },
    { url: "https://picsum.photos/seed/school-life-4/800/600", title: "Kutubxona" },
    { url: "https://picsum.photos/seed/school-life-5/800/600", title: "Bayram tantanasi" },
    { url: "https://picsum.photos/seed/school-life-6/800/600", title: "Ochiq darslar" },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Galereya</h2>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Maktab hayotidan lavhalar</h2>
          <p className="text-lg text-gray-600">
            O'quvchilarimizning kundalik ta'lim jarayoni va qiziqarli mashg'ulotlaridan foto-hisobotlar.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-3xl cursor-pointer"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-bold text-lg">{img.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const News = () => {
  const articles = [
    {
      title: "Maktabimizda Navro'z bayrami",
      date: "21-mart, 2024",
      image: "https://picsum.photos/seed/navruz/600/400",
      category: "Tadbir"
    },
    {
      title: "IT musobaqasi g'oliblari",
      date: "15-aprel, 2024",
      image: "https://picsum.photos/seed/it/600/400",
      category: "Yutuqlar"
    },
    {
      title: "Ota-onalar bilan uchrashuv",
      date: "28-aprel, 2024",
      image: "https://picsum.photos/seed/meeting/600/400",
      category: "E'lon"
    },
    {
      title: "Matematika fanidan olimpiada",
      date: "10-may, 2024",
      image: "https://picsum.photos/seed/math/600/400",
      category: "Ta'lim"
    },
    {
      title: "Sport musobaqasi: Futbol turniri",
      date: "12-may, 2024",
      image: "https://picsum.photos/seed/soccer/600/400",
      category: "Sport"
    },
    {
      title: "Bitiruvchilar uchun 'So'nggi qo'ng'iroq' tayyorgarligi",
      date: "15-may, 2024",
      image: "https://picsum.photos/seed/grad/600/400",
      category: "Tadbir"
    },
    {
      title: "Ingliz tili haftaligi",
      date: "18-may, 2024",
      image: "https://picsum.photos/seed/english/600/400",
      category: "Ta'lim"
    },
    {
      title: "Yashil maktab loyihasi: Daraxt ekish",
      date: "20-may, 2024",
      image: "https://picsum.photos/seed/trees/600/400",
      category: "Eko"
    },
    {
      title: "Yosh kitobxonlar tanlovi",
      date: "22-may, 2024",
      image: "https://picsum.photos/seed/books/600/400",
      category: "Madaniyat"
    },
    {
      title: "Laboratoriya darsidan lavhalar",
      date: "25-may, 2024",
      image: "https://picsum.photos/seed/lab/600/400",
      category: "Ta'lim"
    }
  ];

  return (
    <section id="news" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Yangiliklar & Lavhalar</h2>
            <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">Maktab hayoti (10 ta yangi lavha)</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all group border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur shadow-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 uppercase">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-3 font-medium uppercase tracking-wide">
                  <Clock className="w-3 h-3" />
                  {item.date}
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 h-14">
                  {item.title}
                </h3>
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-500">Batafsil o'qish</span>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-500/20">
          <div className="grid md:grid-cols-2">
            <div className="p-12 md:p-20 text-white">
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Biz bilan bog'laning</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Manzil</h4>
                    <p className="text-blue-100">Bekobod shahar, O'zbekiston ko'chasi, 24-uy</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Telefon</h4>
                    <a href="tel:+998959530585" className="text-blue-100 hover:text-white transition-colors underline decoration-blue-100/30">+998 95 953 05 85</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-2xl border border-white/10">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email</h4>
                    <p className="text-blue-100">maktab8@bekobod.uz</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 p-12 md:p-20 flex items-center justify-center border-l border-white/10">
               <div className="w-full max-w-sm space-y-4">
                  <input type="text" placeholder="Ismingiz" className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50" />
                  <input type="email" placeholder="Emailingiz" className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50" />
                  <textarea placeholder="Xabaringiz" rows={4} className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50"></textarea>
                  <button className="w-full bg-white text-blue-600 font-bold py-4 rounded-2xl hover:bg-blue-50 transition-colors shadow-lg active:scale-95">
                    Xabar yuborish
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900 uppercase tracking-tighter">8-Maktab</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Maxfiylik siyosati</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Foydalanish shartlari</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Sayt xaritasi</a>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Bekobod 8-Maktab. Barcha huquqlar himoyalangan.
          </p>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          Loyiha rahbari: <span className="font-semibold text-gray-700">Egamqulova Dilafruz</span>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [isStepsOpen, setIsStepsOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero onStepsClick={() => setIsStepsOpen(true)} />
        <Stats />
        <Features />
        <Gallery />
        <News />
        <Contact />
      </main>
      <Footer />
      <StepsModal isOpen={isStepsOpen} onClose={() => setIsStepsOpen(false)} />
    </div>
  );
}
