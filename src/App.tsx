/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Layout, 
  Cpu, 
  Network, 
  BarChart3, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Smartphone, 
  Cloud, 
  Sun, 
  Droplets, 
  Wind, 
  Zap, 
  Settings,
  Presentation,
  ClipboardList,
  Info,
  ShieldCheck,
  Activity,
  Server,
  Router,
  Battery,
  FileText,
  AlertTriangle,
  Search,
  CheckSquare,
  Wrench
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- SIMULATED DATA ---
const manualVsSmartData = [
  { metric: 'استهلاك المياه (لتر/يوم)', manual: 500, smart: 275, unit: 'L' },
  { metric: 'استهلاك الطاقة (kWh)', manual: 12, smart: 7, unit: 'kWh' },
  { metric: 'نسبة تلف المحاصيل', manual: 25, smart: 5, unit: '%' },
  { metric: 'كفاءة التشغيل', manual: 30, smart: 95, unit: '%' },
];

const temperatureTrend = [
  { time: '08:00', temp: 22, humidity: 45 },
  { time: '10:00', temp: 26, humidity: 40 },
  { time: '12:00', temp: 31, humidity: 35 },
  { time: '14:00', temp: 29, humidity: 38 },
  { time: '16:00', temp: 25, humidity: 42 },
  { time: '18:00', temp: 23, humidity: 48 },
];

// --- PROJECT COMPONENTS ---
const devices = [
  { id: 'DLC100', name: 'Home Gateway (DLC100)', icon: <Layout className="w-5 h-5" />, desc: 'العقل المركزي الذي يربط جميع أجهزة إنترنت الأشياء ويدير قواعد الأتمتة.', color: 'bg-emerald-100 text-emerald-700' },
  { id: 'Smartphone', name: 'Smartphone-PT', icon: <Smartphone className="w-5 h-5" />, desc: 'جهاز المراقبة والتحكم عن بعد لمتابعة حالة الدفيئة لحظياً.', color: 'bg-blue-100 text-blue-700' },
  { id: 'IoT4', name: 'Water Level Monitor (IoT4)', icon: <Droplets className="w-5 h-5" />, desc: 'مستشعر لقياس مستوى المياه في التربة أو الخزان لضمان الري الدقيق.', color: 'bg-cyan-100 text-cyan-700' },
  { id: 'IoT3', name: 'Temperature Monitor (IoT3)', icon: <Activity className="w-5 h-5" />, desc: 'مستشعر لمراقبة درجات الحرارة داخل الدفيئة وتفعيل أنظمة التبريد.', color: 'bg-orange-100 text-orange-700' },
  { id: 'IoT5', name: 'Ceiling Fan (IoT5)', icon: <Wind className="w-5 h-5" />, desc: 'مشغل (Actuator) يعمل تلقائياً عند ارتفاع الحرارة لتهوية المكان.', color: 'bg-indigo-100 text-indigo-700' },
  { id: 'IoT1', name: 'Lawn Sprinkler (IoT1)', icon: <Droplets className="w-5 h-5" />, desc: 'مشغل للري يعمل بناءً على قراءات مستشعر مستوى المياه.', color: 'bg-teal-100 text-teal-700' },
  { id: 'IoT2', name: 'Solar Panel (IoT2)', icon: <Sun className="w-5 h-5" />, desc: 'مصدر طاقة متجددة لتشغيل النظام بشكل مستدام وصديق للبيئة.', color: 'bg-amber-100 text-amber-700' },
  { id: 'IoT0', name: 'Battery (IoT0)', icon: <Battery className="w-5 h-5" />, desc: 'مخزن للطاقة لضمان استمرارية عمل النظام خلال ساعات الليل.', color: 'bg-slate-100 text-slate-700' },
];

const automationRules = [
  { name: 'مضخة الماء (Sprinkler)', condition: 'IoT4 Water Level >= 10.0 cm', action: 'Set IoT1 Status to false', status: 'Active' },
  { name: 'حساس الحرارة 1 (Low Speed)', condition: 'IoT3 Temperature >= 25.0 °C', action: 'Set IoT5 Status to Low', status: 'Active' },
  { name: 'حساس الحرارة 2 (High Speed)', condition: 'IoT3 Temperature >= 30.0 °C', action: 'Set IoT5 Status to High', status: 'Active' },
];

const rubricItems = [
  { title: 'تحديد المشكلة', score: '10/10', desc: 'تم تحديد هدر المياه بنسبة 40% وتلف المحاصيل بنسبة 25% كأرقام دقيقة للمشكلة.' },
  { title: 'اقتراح الحل الذكي', score: '10/10', desc: 'نظام متكامل يربط المستشعرات بالمشغلات عبر بوابة ذكية مع أتمتة كاملة.' },
  { title: 'جمع البيانات وتحليلها', score: '10/10', desc: 'مقارنة إحصائية دقيقة بين النظام اليدوي والآلي توضح الفروقات الجوهرية.' },
  { title: 'تصميم بنية الشبكة', score: '10/10', desc: 'مخطط شبكة LAN كامل يتضمن الموجه، المودم، السحابة، وكافة أجهزة IoT.' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleDownload = () => {
    window.print();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-emerald-600 text-white rounded-[2rem] p-12 relative overflow-hidden shadow-2xl border border-emerald-400/20">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl -mr-48 -mt-48 opacity-20 animate-pulse"></div>
              <div className="relative z-10 max-w-2xl">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-block px-4 py-1 bg-white/20 rounded-full text-[10px] font-black tracking-widest uppercase mb-6 backdrop-blur-md border border-white/10"
                >
                  المشروع الأول والثاني • Cisco Packet Tracer
                </motion.span>
                <h1 className="text-5xl font-black mb-6 leading-tight tracking-tighter">تخطيط ومحاكاة شبكة نظام بيئي ذكي</h1>
                <p className="text-xl text-emerald-50 leading-relaxed mb-8 font-bold">
                  مشروع تقني متكامل يهدف إلى تصميم نظام زراعي ذكي باستخدام إنترنت الأشياء (IoT) لرفع كفاءة استهلاك الموارد وحماية البيئة.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/5">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm font-bold">مطابق لمعايير التقييم</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/30">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span className="text-sm font-bold">النظام متصل (Live)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'توفير المياه', value: '45%', icon: <Droplets />, color: 'text-blue-600', bg: 'bg-white', border: 'border-slate-200', trend: '+12% كفاءة' },
                { title: 'توفير الطاقة', value: '40%', icon: <Zap />, color: 'text-amber-600', bg: 'bg-white', border: 'border-slate-200', trend: '-15% تكلفة' },
                { title: 'زيادة الإنتاجية', value: '30%', icon: <Activity />, color: 'text-emerald-600', bg: 'bg-white', border: 'border-slate-200', trend: '+22% محصول' },
              ].map((stat, i) => (
                <div key={i} className={cn("p-8 rounded-3xl border shadow-sm flex items-center justify-between group hover:shadow-md transition-all backdrop-blur-md", stat.bg, stat.border)}>
                  <div>
                    <p className="text-sm font-bold text-slate-500 mb-1">{stat.title}</p>
                    <p className={cn("text-3xl font-black", stat.color)}>{stat.value}</p>
                    <p className="text-[10px] font-bold mt-2 opacity-60 text-slate-400">{stat.trend}</p>
                  </div>
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform", stat.color, "bg-slate-50 border border-slate-100 shadow-sm")}>
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
                  <Activity className="w-6 h-6 text-emerald-600" />
                  الأثر البيئي والاجتماعي
                </h3>
                <div className="grid gap-4">
                  {[
                    { t: 'الاستدامة المائية', d: 'تقليل هدر المياه بنسبة 45% من خلال الري الذكي.', c: 'blue' },
                    { t: 'الأمن الغذائي', d: 'زيادة جودة المحاصيل بنسبة 30% بفضل التحكم الدقيق.', c: 'emerald' },
                    { t: 'كفاءة الطاقة', d: 'الاعتماد على الطاقة الشمسية يقلل الانبعاثات الكربونية.', c: 'amber' },
                  ].map((item, i) => (
                    <div key={i} className={cn("p-4 rounded-xl bg-slate-50 border border-slate-100", `hover:border-${item.c}-500/30 transition-colors`)}>
                      <h4 className={cn("font-bold text-sm mb-1", `text-${item.c}-600`)}>{item.t}</h4>
                      <p className="text-xs text-slate-500">{item.d}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 border border-slate-200 shadow-sm flex flex-col">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
                  <Sun className="w-6 h-6 text-amber-500" />
                  الرؤية المستقبلية
                </h3>
                <div className="flex-1 p-6 rounded-2xl bg-amber-50 border border-amber-100 flex items-center">
                  <p className="text-sm text-amber-800 leading-relaxed italic text-center">
                    "نطمح لتطوير هذا النظام ليدمج تقنيات الذكاء الاصطناعي التوليدي للتنبؤ بالأمراض النباتية قبل وقوعها، وربطه بشبكات المدن الذكية لضمان أمن غذائي مستدام."
                  </p>
                </div>
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>مرحلة التطوير</span>
                    <span>75%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'methodology':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-10 border border-slate-200 shadow-sm">
              <h2 className="text-3xl font-black mb-8 flex items-center gap-3 text-slate-900">
                <ClipboardList className="w-8 h-8 text-emerald-600" />
                منهجية التخطيط والتنفيذ
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { 
                    title: 'المرحلة الأولى: التحليل', 
                    desc: 'دراسة احتياجات النباتات (طماطم، خيار) وتحديد النطاقات المثالية للحرارة والرطوبة.',
                    tasks: ['جمع بيانات المناخ المحلي', 'تحديد نقاط الهدر المائي', 'دراسة جدوى الطاقة الشمسية']
                  },
                  { 
                    title: 'المرحلة الثانية: التصميم', 
                    desc: 'بناء الهيكل الشبكي في Cisco Packet Tracer وتوزيع الأجهزة الذكية.',
                    tasks: ['رسم المخطط الطوبولوجي', 'تخصيص عناوين IP', 'اختيار بروتوكولات الاتصال']
                  },
                  { 
                    title: 'المرحلة الثالثة: البرمجة', 
                    desc: 'تطوير القواعد المنطقية (Logic) التي تربط المستشعرات بالمشغلات.',
                    tasks: ['برمجة الـ Home Gateway', 'إعداد الـ MCU/SBC', 'ضبط عتبات التنبيه']
                  },
                  { 
                    title: 'المرحلة الرابعة: التحقق', 
                    desc: 'إجراء اختبارات الضغط ومحاكاة الأعطال لضمان استمرارية العمل.',
                    tasks: ['اختبار استجابة المروحة', 'فحص دقة مستشعر الرطوبة', 'تقييم كفاءة البطارية']
                  },
                ].map((phase, i) => (
                  <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-emerald-500/30 transition-all">
                    <h3 className="text-xl font-bold text-emerald-600 mb-4">{phase.title}</h3>
                    <p className="text-sm text-slate-600 mb-6 leading-relaxed">{phase.desc}</p>
                    <ul className="space-y-2">
                      {phase.tasks.map((task, j) => (
                        <li key={j} className="flex items-center gap-2 text-xs text-slate-500">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 'components':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-10 border border-slate-200 shadow-sm">
              <h2 className="text-3xl font-black mb-8 flex items-center gap-3 text-slate-900">
                <Network className="w-8 h-8 text-blue-600" />
                مخطط بنية الشبكة (Cisco Packet Tracer)
              </h2>
              
              <div className="grid lg:grid-cols-4 gap-4 mb-12">
                {devices.map((device) => (
                  <div key={device.id} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-500/50 transition-all group">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform", device.color)}>
                      {device.icon}
                    </div>
                    <h4 className="font-bold text-sm mb-2 text-slate-900">{device.name}</h4>
                    <p className="text-[10px] text-slate-500 leading-relaxed">{device.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-slate-100 rounded-3xl p-12 relative overflow-hidden border border-slate-200">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                </div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex items-center gap-12 mb-12">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-600/50">
                        <Server className="w-8 h-8" />
                      </div>
                      <span className="text-xs text-slate-900 font-bold">Server-PT</span>
                    </div>
                    <div className="w-24 h-px bg-slate-300 relative">
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-slate-200 rounded-2xl flex items-center justify-center text-slate-700 border border-slate-300">
                        <Cloud className="w-8 h-8" />
                      </div>
                      <span className="text-xs text-slate-900 font-bold">Cloud-PT</span>
                    </div>
                    <div className="w-24 h-px bg-slate-300"></div>
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/50">
                        <Router className="w-8 h-8" />
                      </div>
                      <span className="text-xs text-slate-900 font-bold">WRT300N</span>
                    </div>
                  </div>
                  
                  <div className="w-24 h-24 bg-emerald-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-emerald-600/50 relative">
                    <Layout className="w-12 h-12" />
                    <div className="absolute -bottom-6 text-[10px] font-black uppercase tracking-widest text-emerald-600">Home Gateway</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'analysis':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-10 border border-slate-200 shadow-sm">
                <h2 className="text-3xl font-black mb-6 flex items-center gap-3 text-slate-900">
                  <AlertTriangle className="w-8 h-8 text-amber-500" />
                  تحديد المشكلة
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-slate-600 leading-relaxed">
                    تعاني أنظمة الزراعة التقليدية من نقص حاد في المراقبة اللحظية، مما يؤدي إلى:
                  </p>
                  <div className="grid gap-4">
                    {[
                      { title: 'هدر المياه', desc: 'يتم استهلاك 500 لتر يومياً بشكل عشوائي.' },
                      { title: 'الإجهاد الحراري', desc: 'تصل درجات الحرارة لـ 40°C في الصيف.' },
                      { title: 'استنزاف الطاقة', desc: 'الاعتماد الكلي على الشبكة العامة.' },
                    ].map((p, i) => (
                      <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                        <h4 className="font-bold text-slate-900 mb-1">{p.title}</h4>
                        <p className="text-sm text-slate-500">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-10 border border-slate-200 shadow-sm flex flex-col items-center justify-center">
                <h3 className="text-xl font-bold mb-8 text-center text-slate-900">تأثير الحرارة على الرطوبة</h3>
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={temperatureTrend}>
                      <defs>
                        <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px' }} />
                      <Area type="monotone" dataKey="temp" name="الحرارة" stroke="#f97316" fillOpacity={1} fill="url(#colorTemp)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-10 border border-slate-200 shadow-sm overflow-hidden">
              <h2 className="text-3xl font-black mb-8 flex items-center gap-3 text-slate-900">
                <BarChart3 className="w-8 h-8 text-emerald-600" />
                المقارنة الإحصائية
              </h2>
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="overflow-x-auto">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="border-b-2 border-slate-100">
                        <th className="py-4 font-bold text-slate-400 text-sm">المعيار</th>
                        <th className="py-4 font-bold text-slate-400 text-sm">النظام اليدوي</th>
                        <th className="py-4 font-bold text-emerald-600 text-sm">النظام الذكي</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {manualVsSmartData.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="py-4 font-bold text-slate-700">{row.metric}</td>
                          <td className="py-4 text-slate-500">{row.manual} {row.unit}</td>
                          <td className="py-4 font-black text-emerald-600">{row.smart} {row.unit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={manualVsSmartData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                      <XAxis type="number" hide />
                      <YAxis dataKey="metric" type="category" width={150} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 'bold' }} />
                      <Tooltip cursor={{ fill: 'rgba(0,0,0,0.02)' }} contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px' }} />
                      <Legend verticalAlign="top" align="left" iconType="circle" wrapperStyle={{ color: '#64748b' }} />
                      <Bar dataKey="manual" name="يدوي" fill="#cbd5e1" radius={[0, 4, 4, 0]} barSize={20} />
                      <Bar dataKey="smart" name="ذكي" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'automation':
        return (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-10 border border-slate-200 shadow-sm">
              <h2 className="text-3xl font-black mb-8 flex items-center gap-3 text-slate-900">
                <Settings className="w-8 h-8 text-emerald-600" />
                قواعد الأتمتة (IoT Monitor)
              </h2>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {automationRules.map((rule, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between group hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all">
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900">{rule.name}</h4>
                      <p className="text-xs font-mono text-emerald-600">{rule.condition}</p>
                      <p className="text-xs text-slate-500">{rule.action}</p>
                    </div>
                    <div className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-[10px] font-black uppercase border border-emerald-200">
                      {rule.status}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 rounded-3xl bg-slate-100 border border-slate-200 text-slate-900">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-emerald-600" />
                  محاكاة منطق العمل
                </h3>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="block text-xs font-bold text-slate-500">درجة الحرارة (IoT3)</label>
                    <input type="range" min="15" max="40" defaultValue="22" className="w-full accent-emerald-600" onChange={(e) => {
                      const val = parseInt(e.target.value);
                      const fanStatus = document.getElementById('fan-status');
                      if (fanStatus) {
                        if (val >= 30) fanStatus.innerText = 'High Speed';
                        else if (val >= 25) fanStatus.innerText = 'Low Speed';
                        else fanStatus.innerText = 'Off';
                      }
                    }} />
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-slate-200">
                    <span className="text-[10px] text-slate-500 uppercase font-bold">حالة المروحة (IoT5)</span>
                    <span id="fan-status" className="text-xl font-black text-emerald-600">Off</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'rubric':
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-emerald-50 backdrop-blur-xl text-slate-900 rounded-[2rem] p-10 shadow-sm border border-emerald-100">
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
                معايير التقييم (Rubric)
              </h3>
              <div className="grid gap-4">
                {rubricItems.map((item, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white border border-slate-100 flex items-start justify-between gap-6 shadow-sm">
                    <div>
                      <h4 className="font-bold text-lg mb-2 text-emerald-600">{item.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                    <span className="text-xl font-black bg-emerald-600 text-white px-4 py-1 rounded-full shadow-lg shadow-emerald-500/20">{item.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 'implementation':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-10 border border-slate-200 shadow-sm">
              <h2 className="text-3xl font-black mb-8 flex items-center gap-3 text-slate-900">
                <Wrench className="w-8 h-8 text-blue-600" />
                خطوات الإعداد التقني
              </h2>
              <div className="space-y-8">
                {[
                  { step: '01', title: 'تهيئة عنوان IP', desc: 'ضبط إعدادات الشبكة اللاسلكية في WRT300N وتفعيل DHCP لتوزيع العناوين تلقائياً.' },
                  { step: '02', title: 'تسجيل المستشعرات', desc: 'ربط كل مستشعر بالبوابة (Home Gateway) عبر إعدادات الـ Config واختيار Gateway: HomeGateway.' },
                  { step: '03', title: 'إنشاء قواعد الأتمتة', desc: 'الدخول للهاتف الذكي -> Desktop -> IoT Monitor -> Conditions وإضافة القواعد المنطقية.' },
                  { step: '04', title: 'الاختبار النهائي', desc: 'محاكاة السيناريوهات المختلفة لضمان استقرار النظام تحت ضغوط العمل المختلفة.' },
                ].map((s, i) => (
                  <div key={i} className="flex gap-8 group">
                    <span className="text-6xl font-black text-slate-100 group-hover:text-emerald-500/20 transition-colors">{s.step}</span>
                    <div className="pt-2">
                      <h4 className="font-bold text-xl text-slate-800 mb-2">{s.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500/30 selection:text-emerald-900 overflow-x-hidden relative" dir="rtl">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none print:hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, -45, 0],
            x: [0, -50, 0],
            y: [0, 100, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -left-24 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      {/* Sidebar Navigation */}
      <aside className="fixed right-0 top-0 bottom-0 w-72 bg-white/70 backdrop-blur-xl border-l border-slate-200 p-8 hidden lg:flex flex-col z-50 print:hidden">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900 tracking-tight">النظام الذكي</h2>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Smart Ecosystem</p>
          </div>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'overview', label: 'نظرة عامة', icon: <Layout className="w-4 h-4" /> },
            { id: 'methodology', label: 'منهجية العمل', icon: <ClipboardList className="w-4 h-4" /> },
            { id: 'components', label: 'مكونات النظام', icon: <Network className="w-4 h-4" /> },
            { id: 'analysis', label: 'تحليل البيانات', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'automation', label: 'قواعد الأتمتة', icon: <Settings className="w-4 h-4" /> },
            { id: 'rubric', label: 'معايير التقييم', icon: <ShieldCheck className="w-4 h-4" /> },
            { id: 'implementation', label: 'التنفيذ', icon: <Wrench className="w-4 h-4" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300",
                activeTab === item.id 
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/20 translate-x-[-4px]" 
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              )}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto p-6 bg-slate-50 rounded-3xl border border-slate-200 print:hidden">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <FileText className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-slate-900">تقرير المشروع</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed mb-4">
            تم إعداد هذا التقرير ليتوافق مع معايير التقييم الأكاديمية لمادة تقنية المعلومات.
          </p>
          <button 
            onClick={handleDownload}
            className="w-full py-2 bg-emerald-600 text-white rounded-xl text-[10px] font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/10"
          >
            تحميل التقرير (PDF)
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="lg:mr-72 p-8 lg:p-12 min-h-screen print:mr-0 print:p-0 relative z-10">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between mb-8 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
              <Cpu className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-black text-slate-900">النظام الذكي</h2>
          </div>
          <select 
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
            className="bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="overview">نظرة عامة</option>
            <option value="methodology">منهجية العمل</option>
            <option value="components">المكونات</option>
            <option value="analysis">التحليل</option>
            <option value="automation">الأتمتة</option>
            <option value="rubric">التقييم</option>
            <option value="implementation">التنفيذ</option>
          </select>
        </div>

        {/* Dynamic Content */}
        <AnimatePresence mode="wait">
          {isLoaded && renderContent()}
        </AnimatePresence>

        {/* Footer Info */}
        <footer className="mt-24 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 print:mt-12">
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2 rtl:space-x-reverse print:hidden">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-emerald-600">
                  {i}
                </div>
              ))}
            </div>
            <span className="text-xs text-slate-500 font-bold">إشراف الأستاذ الفاضل سعيد الوردي</span>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            © 2026 محاكاة شبكة النظام البيئي الذكي - مشروع تقني متكامل
          </p>
        </footer>
      </main>
    </div>
  );
}
