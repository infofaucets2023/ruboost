import React, { useState, useEffect, createContext, useContext } from 'react';
import { createClient } from '@supabase/supabase-js';
import { 
    LogOut, PlayCircle, PlusCircle, LayoutDashboard, Video, Play, TrendingUp, Users, Trash2, Eye, 
    Loader2, CheckCircle, PauseCircle, Info, XCircle, Mail, Lock, Gift, Share2, Copy, Zap, Calculator, ArrowRight, ExternalLink
} from "lucide-react";

// Supabase Setup
const SUPABASE_URL = 'https://srejrcdctjngmfjoqgnc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ihms3QV6YM5RvjZ-xsUngA_yAc2TdEX';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const RUTUBE_REGEX = /video\/([a-zA-Z0-9]+)/;
const STORAGE_KEY = 'ruboost_uid';

// Toast System
const ToastContext = createContext<(msg: string, type?: 'success' | 'error' | 'info') => void>(() => {});
const useToast = () => useContext(ToastContext);

const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<{ id: number; message: string; type: string }[]>([]);
    const addToast = (message: string, type = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
    };
    return (
        <ToastContext.Provider value={addToast}>
            {children}
            <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
                {toasts.map(t => (
                    <div key={t.id} className={`pointer-events-auto min-w-[320px] p-5 rounded-2xl shadow-2xl flex items-center gap-4 animate-slide-up border backdrop-blur-2xl ${
                        t.type === 'success' ? 'bg-green-500/10 border-green-500/50 text-green-400' : 
                        t.type === 'error' ? 'bg-red-500/10 border-red-500/50 text-red-400' : 
                        'bg-rutube-primary/10 border-rutube-primary/50 text-blue-400'
                    }`}>
                        {t.type === 'success' ? <CheckCircle size={22}/> : t.type === 'error' ? <XCircle size={22}/> : <Info size={22}/>}
                        <span className="text-sm font-bold tracking-tight">{t.message}</span>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};

// Components
const Dashboard = ({ user, setView, refreshUser }: any) => {
    const toast = useToast();
    const [claiming, setClaiming] = useState(false);

    const handleClaimBonus = async () => {
        const lastBonus = new Date(user.last_daily_bonus || 0).getTime();
        const diff = Date.now() - lastBonus;
        if (diff < 24 * 3600 * 1000) {
            const hoursLeft = Math.ceil((24 * 3600 * 1000 - diff) / 3600000);
            return toast(`Заходите через ${hoursLeft} ч. за новым бонусом!`, 'info');
        }
        setClaiming(true);
        try {
            const { error } = await supabase.from('users').update({ 
                balance: user.balance + 50, 
                last_daily_bonus: new Date().toISOString() 
            }).eq('id', user.id);
            if (error) throw error;
            toast('Ежедневный бонус +50 BP зачислен!', 'success');
            refreshUser();
        } catch (e) {
            toast('Ошибка при получении бонуса', 'error');
        } finally {
            setClaiming(false);
        }
    };

    return (
        <div className="space-y-10 animate-slide-up">
            <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-rutube-primary via-blue-800 to-rutube-accent p-10 md:p-16 shadow-2xl border border-white/10 group">
                <div className="relative z-10 space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                        <Zap size={14} className="text-rutube-neon animate-pulse"/> Активное сообщество
                    </div>
                    <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tighter uppercase italic leading-none">
                        RU<span className="text-rutube-neon">BOOST</span>
                    </h2>
                    <p className="text-blue-50 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
                        Первая автоматизированная площадка взаимного продвижения Rutube. 
                        Смотрите контент единомышленников и получайте миллионы просмотров в ответ.
                    </p>
                    <div className="flex flex-wrap gap-5 pt-4">
                        <button onClick={() => setView('watch')} className="bg-white text-rutube-primary font-black px-10 py-5 rounded-2xl hover:scale-105 transition-all active:scale-95 flex items-center gap-3 shadow-xl hover:shadow-rutube-primary/40">
                            <Play size={24} fill="currentColor"/> НАЧАТЬ ОБМЕН
                        </button>
                        <button onClick={handleClaimBonus} disabled={claiming} className="bg-black/20 backdrop-blur-xl border border-white/20 text-white font-bold px-10 py-5 rounded-2xl hover:bg-black/40 transition-all active:scale-95 flex items-center gap-3">
                            {claiming ? <Loader2 className="animate-spin" size={24}/> : <Gift size={24}/>} БОНУС 24Ч
                        </button>
                    </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-rutube-neon/20 blur-[100px] rounded-full group-hover:bg-rutube-neon/30 transition-all duration-700"></div>
                <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                    <TrendingUp size={200} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass-panel p-10 rounded-[2.5rem] hover:border-rutube-neon/40 transition-all group relative overflow-hidden">
                    <div className="flex justify-between items-start mb-6">
                        <div className="p-4 bg-rutube-primary/20 rounded-2xl text-rutube-neon group-hover:scale-110 transition-transform"><Zap size={28}/></div>
                    </div>
                    <div className="text-5xl font-display font-bold text-rutube-neon mb-2">{user.balance}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-[0.2em] font-black">Доступные баллы (BP)</div>
                </div>
                
                <div className="glass-panel p-10 rounded-[2.5rem] hover:border-purple-500/40 transition-all group">
                    <div className="flex justify-between items-start mb-6">
                        <div className="p-4 bg-purple-500/20 rounded-2xl text-purple-400 group-hover:scale-110 transition-transform"><Eye size={28}/></div>
                    </div>
                    <div className="text-5xl font-display font-bold text-white mb-2">{user.total_watched}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-[0.2em] font-black">Просмотрено вами</div>
                </div>

                <div className="glass-panel p-10 rounded-[2.5rem] border-rutube-primary/20 bg-rutube-primary/5 group">
                    <div className="flex justify-between items-start mb-6">
                        <div className="p-4 bg-rutube-primary/20 rounded-2xl text-white"><Share2 size={28}/></div>
                        <span className="text-[10px] font-black text-rutube-neon bg-rutube-neon/10 px-3 py-1 rounded-full">+200 BP ЗА ДРУГА</span>
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                        <code className="text-3xl font-mono font-bold text-white tracking-widest">{user.referral_code}</code>
                        <button onClick={() => { navigator.clipboard.writeText(user.referral_code); toast('Код скопирован!', 'success'); }} className="p-2.5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all"><Copy size={20}/></button>
                    </div>
                    <div className="text-xs text-gray-500 uppercase tracking-[0.2em] font-black">Ваш промокод</div>
                </div>
            </div>
        </div>
    );
};

const Watcher = ({ user, refreshUser }: any) => {
    const toast = useToast();
    const [videos, setVideos] = useState<any[]>([]);
    const [active, setActive] = useState<any>(null);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isTabActive, setTabActive] = useState(true);
    const [loading, setLoading] = useState(true);

    const loadVideos = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase.from('videos').select('*').eq('active', true).neq('owner_id', user.id).limit(10);
            if (error) throw error;
            setVideos(data || []);
        } catch (e) {
            toast('Ошибка при загрузке заданий', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadVideos();
        const handleVis = () => setTabActive(!document.hidden);
        document.addEventListener("visibilitychange", handleVis);
        return () => document.removeEventListener("visibilitychange", handleVis);
    }, []);

    useEffect(() => {
        let interval: any;
        if (active && timeLeft > 0 && isTabActive) {
            interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        } else if (active && timeLeft <= 0) {
            complete();
        }
        return () => clearInterval(interval);
    }, [active, timeLeft, isTabActive]);

    const complete = async () => {
        const reward = active.cost_per_view;
        try {
            await supabase.from('users').update({ 
                balance: user.balance + reward, 
                total_watched: (user.total_watched || 0) + 1 
            }).eq('id', user.id);
            
            const newViews = active.views_received + 1;
            await supabase.from('videos').update({ 
                views_received: newViews, 
                active: newViews < active.target_views 
            }).eq('id', active.id);
            
            toast(`Просмотр зачислен! Вы получили +${reward} BP`, 'success');
            setActive(null);
            refreshUser();
            loadVideos();
        } catch (e) {
            toast('Ошибка при сохранении результата', 'error');
        }
    };

    if (active) {
        return (
            <div className="max-w-5xl mx-auto space-y-8 animate-slide-up pb-32">
                <div className="flex justify-between items-center">
                    <button onClick={() => setActive(null)} className="text-gray-500 hover:text-white flex items-center gap-2 transition-all font-black text-xs uppercase tracking-widest">
                        <ArrowRight className="rotate-180" size={18}/> Вернуться к списку
                    </button>
                    {!isTabActive && <div className="text-red-500 font-black flex items-center gap-3 animate-pulse text-xs uppercase tracking-widest"><PauseCircle size={20}/> Окно не активно - таймер остановлен!</div>}
                </div>
                
                <div className="glass-panel rounded-[3rem] overflow-hidden shadow-2xl border-white/10 relative">
                    <div className="aspect-video bg-black">
                        <iframe width="100%" height="100%" src={`https://rutube.ru/play/embed/${active.rutube_id}`} frameBorder="0" allowFullScreen allow="autoplay"></iframe>
                    </div>
                    <div className="p-10 flex flex-col md:flex-row justify-between items-center gap-8 bg-[#1F2833]/40">
                        <div className="flex-1 text-center md:text-left">
                            <h3 className="font-bold text-3xl text-white mb-3">{active.title}</h3>
                            <div className="flex gap-4 justify-center md:justify-start items-center">
                                <span className="px-4 py-1.5 rounded-full text-[10px] font-black border border-rutube-neon/30 text-rutube-neon bg-rutube-neon/5 uppercase tracking-widest">Идет проверка просмотра</span>
                                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">ID: {active.rutube_id}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-12 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12 shrink-0">
                            <div className="text-center">
                                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2">Осталось</div>
                                <div className="text-5xl font-display font-bold text-rutube-neon">{Math.floor(timeLeft/60)}:{(timeLeft%60).toString().padStart(2,'0')}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2">Награда</div>
                                <div className="text-5xl font-display font-bold text-rutube-success">+{active.cost_per_view}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-center text-gray-500 text-sm font-medium">
                    Пожалуйста, не закрывайте вкладку и не выключайте звук видео (можно убавить до минимума), чтобы просмотр был засчитан системой Rutube.
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-slide-up pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-5xl font-display font-bold text-white uppercase italic tracking-tighter">Биржа <span className="text-rutube-primary">заданий</span></h2>
                    <p className="text-gray-500 mt-3 text-lg">Смотрите видео других участников и зарабатывайте BP для продвижения своего канала.</p>
                </div>
                <button onClick={loadVideos} className="p-5 rounded-[1.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-90 shadow-xl">
                    <Loader2 className={loading ? 'animate-spin text-rutube-primary' : 'text-gray-400'} size={28} />
                </button>
            </div>

            {loading ? <div className="flex justify-center py-32"><Loader2 className="animate-spin text-rutube-primary" size={64}/></div> : videos.length === 0 ? (
                <div className="glass-panel p-24 text-center rounded-[3.5rem] border-dashed border-white/10">
                    <Video size={80} className="mx-auto text-gray-800 mb-8 opacity-20" />
                    <p className="text-gray-400 font-black uppercase tracking-[0.3em] text-xl">Задания временно отсутствуют</p>
                    <p className="text-gray-600 mt-2">Загляните через пару минут, кто-то обязательно добавит видео!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {videos.map(v => (
                        <div key={v.id} className="glass-panel rounded-[2.5rem] overflow-hidden group hover:border-rutube-neon/30 transition-all flex flex-col hover:shadow-2xl hover:-translate-y-2">
                            <div className="h-56 bg-black relative flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 opacity-70"></div>
                                <Play size={64} className="text-white opacity-20 group-hover:scale-125 group-hover:opacity-100 transition-all z-20" fill="currentColor"/>
                                <div className="absolute top-5 right-5 z-20 bg-black/70 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black text-rutube-neon border border-white/10 tracking-widest uppercase">
                                    {v.duration_minutes} МИНУТЫ
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                                <h4 className="font-bold text-xl text-white line-clamp-2 group-hover:text-rutube-neon transition-colors leading-tight">{v.title}</h4>
                                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                                    <div className="flex flex-col">
                                        <div className="text-rutube-neon font-display font-bold text-2xl">+{v.cost_per_view} BP</div>
                                        <div className="text-[10px] text-gray-600 font-black uppercase">Чистая прибыль</div>
                                    </div>
                                    <button 
                                        onClick={() => { setActive(v); setTimeLeft(v.duration_minutes * 60); }}
                                        className="bg-rutube-primary text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-blue-600 transition-all active:scale-95 shadow-xl hover:shadow-rutube-primary/40 uppercase tracking-widest"
                                    >Смотреть</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const AddVideo = ({ user, setView, refreshUser }: any) => {
    const toast = useToast();
    const [url, setUrl] = useState('');
    const [title, setTitle] = useState('');
    const [duration, setDuration] = useState(1);
    const [targetViews, setTargetViews] = useState(20);
    const [loading, setLoading] = useState(false);

    const totalCost = duration * targetViews;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const rid = url.match(RUTUBE_REGEX)?.[1];
        if(!rid) return toast('Введите корректную ссылку на видео Rutube!', 'error');
        if(!title || title.length < 3) return toast('Введите название видео (минимум 3 символа)', 'error');
        if(user.balance < totalCost) return toast(`Недостаточно баланса! Нужно еще ${totalCost - user.balance} BP`, 'error');

        setLoading(true);
        try {
            const { error: userError } = await supabase.from('users').update({ balance: user.balance - totalCost }).eq('id', user.id);
            if (userError) throw userError;

            const { error: videoError } = await supabase.from('videos').insert([{
                owner_id: user.id, 
                rutube_id: rid, 
                title, 
                duration_minutes: duration, 
                cost_per_view: duration, 
                target_views: targetViews, 
                views_received: 0, 
                active: true
            }]);
            if (videoError) throw videoError;

            toast(`Рекламная кампания "${title}" запущена!`, 'success');
            refreshUser();
            setView('dashboard');
        } catch (e) {
            toast('Произошла ошибка при запуске кампании', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-10 animate-slide-up pb-32">
            <div className="text-center space-y-4">
                <h2 className="text-5xl font-display font-bold text-white uppercase italic tracking-tighter">Запустить <span className="text-rutube-neon">продвижение</span></h2>
                <p className="text-gray-500 text-lg">Заполните данные ниже, чтобы ваше видео появилось в ленте заданий для других участников.</p>
            </div>

            <form onSubmit={handleSubmit} className="glass-panel p-10 md:p-14 rounded-[3.5rem] space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-8">
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Ссылка на видео Rutube</label>
                            <div className="relative group">
                                <PlayCircle className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-rutube-primary transition-colors" size={20}/>
                                <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://rutube.ru/video/..." className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 pl-14 text-white focus:outline-none focus:border-rutube-primary transition-all text-sm" required/>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Название (для системы)</label>
                            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Напр: Мой новый влог про космос" className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-rutube-primary transition-all text-sm" required/>
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Время просмотра (мин)</label>
                            <select value={duration} onChange={e=>setDuration(Number(e.target.value))} className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-white appearance-none cursor-pointer focus:border-rutube-primary outline-none">
                                <option value={1} className="bg-rutube-dark">1 минута (Цена: 1 BP)</option>
                                <option value={2} className="bg-rutube-dark">2 минуты (Цена: 2 BP)</option>
                                <option value={5} className="bg-rutube-dark">5 минут (Цена: 5 BP)</option>
                                <option value={10} className="bg-rutube-dark">10 минут (Цена: 10 BP)</option>
                            </select>
                        </div>
                        <div className="space-y-3">
                            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Количество просмотров</label>
                            <input type="number" min="10" step="5" value={targetViews} onChange={e=>setTargetViews(Number(e.target.value))} className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-rutube-primary transition-all text-sm" required/>
                        </div>
                    </div>
                </div>

                <div className="bg-rutube-primary/10 border border-rutube-primary/30 rounded-[3rem] p-10 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex gap-6 items-center">
                        <div className="p-5 bg-rutube-primary/20 rounded-3xl text-rutube-neon animate-pulse"><Calculator size={40}/></div>
                        <div>
                            <div className="text-[10px] text-gray-400 uppercase tracking-[0.4em] font-black mb-1">Стоимость запуска</div>
                            <div className="text-5xl font-display font-bold text-rutube-neon">{totalCost} <span className="text-xl">BP</span></div>
                        </div>
                    </div>
                    <button disabled={loading || user.balance < totalCost} className="w-full md:w-auto bg-rutube-primary text-white font-black px-16 py-6 rounded-[2rem] hover:scale-105 transition-all active:scale-95 disabled:opacity-30 text-xl uppercase tracking-widest shadow-2xl shadow-rutube-primary/30 flex justify-center items-center gap-4">
                        {loading ? <Loader2 className="animate-spin" size={28}/> : <Zap size={28} fill="currentColor"/>} АКТИВИРОВАТЬ
                    </button>
                </div>
                <p className="text-center text-gray-600 text-xs font-bold uppercase tracking-widest">
                    Внимание: После запуска баллы будут списаны с вашего счета. Вы можете остановить кампанию в любое время и вернуть остаток.
                </p>
            </form>
        </div>
    );
};

const Auth = ({ onLogin }: any) => {
    const toast = useToast();
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [form, setForm] = useState({ email: '', pass: '', name: '', ref: '' });
    const [loading, setLoading] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (mode === 'login') {
                const { data, error } = await supabase.from('users').select('*').eq('email', form.email).eq('password', form.pass).single();
                if (error) throw new Error('Логин или пароль введены неверно');
                localStorage.setItem(STORAGE_KEY, data.id);
                onLogin(data);
            } else {
                const numId = Math.floor(100000 + Math.random() * 900000);
                const myRef = Math.random().toString(36).substring(2,8).toUpperCase();
                let initialBalance = 100;

                if (form.ref) {
                    const { data: refUser } = await supabase.from('users').select('*').eq('referral_code', form.ref.toUpperCase()).single();
                    if (refUser) {
                        await supabase.from('users').update({ balance: refUser.balance + 200 }).eq('id', refUser.id);
                        initialBalance = 200; // Bonus for invited user
                        toast('Реферальный бонус применен!', 'success');
                    }
                }

                const { data, error } = await supabase.from('users').insert([{ 
                    email: form.email, 
                    password: form.pass, 
                    username: form.name, 
                    numeric_id: numId, 
                    balance: initialBalance, 
                    referral_code: myRef, 
                    last_daily_bonus: new Date(0).toISOString()
                }]).select().single();
                
                if (error) throw error;
                localStorage.setItem(STORAGE_KEY, data.id);
                onLogin(data);
                toast('Добро пожаловать в RUBOOST!', 'success');
            }
        } catch (e: any) {
            toast(e.message || 'Произошла ошибка при входе', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0B0C10] flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,119,255,0.15),transparent_70%)]"></div>
            <div className="glass-panel p-10 md:p-16 rounded-[4rem] w-full max-w-lg shadow-2xl relative z-10 border-white/10 animate-slide-up">
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-display font-bold italic tracking-tighter text-white mb-3 uppercase">RU<span className="text-rutube-primary">BOOST</span></h1>
                    <p className="text-gray-500 text-[10px] uppercase tracking-[0.6em] font-black opacity-60">Traffic Exchange 2026</p>
                </div>
                
                <div className="flex bg-black/50 p-2 rounded-[1.8rem] mb-10 border border-white/5">
                    <button onClick={()=>setMode('login')} className={`flex-1 py-4 rounded-[1.4rem] font-black text-sm tracking-widest transition-all ${mode==='login'?'bg-rutube-primary text-white shadow-xl shadow-rutube-primary/30':'text-gray-500 hover:text-white'}`}>ВХОД</button>
                    <button onClick={()=>setMode('register')} className={`flex-1 py-4 rounded-[1.4rem] font-black text-sm tracking-widest transition-all ${mode==='register'?'bg-rutube-primary text-white shadow-xl shadow-rutube-primary/30':'text-gray-500 hover:text-white'}`}>РЕГИСТРАЦИЯ</button>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    {mode==='register' && (
                        <>
                            <div className="relative group">
                                <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-rutube-primary transition-colors" size={20}/>
                                <input placeholder="Ваш никнейм" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pl-14 text-white outline-none focus:border-rutube-primary transition-all text-sm font-medium" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
                            </div>
                            <div className="relative group">
                                <Share2 className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-rutube-primary transition-colors" size={20}/>
                                <input placeholder="Реферальный код (если есть)" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pl-14 text-white outline-none focus:border-rutube-primary transition-all text-sm font-medium" value={form.ref} onChange={e=>setForm({...form, ref:e.target.value})}/>
                            </div>
                        </>
                    )}
                    <div className="relative group">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-rutube-primary transition-colors" size={20}/>
                        <input type="email" placeholder="Электронная почта" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pl-14 text-white outline-none focus:border-rutube-primary transition-all text-sm font-medium" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
                    </div>
                    <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-rutube-primary transition-colors" size={20}/>
                        <input type="password" placeholder="Пароль" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pl-14 text-white outline-none focus:border-rutube-primary transition-all text-sm font-medium" value={form.pass} onChange={e=>setForm({...form, pass:e.target.value})} required/>
                    </div>
                    
                    <button disabled={loading} className="w-full bg-rutube-primary py-6 rounded-[2rem] font-black text-white shadow-2xl shadow-rutube-primary/30 hover:scale-[1.03] active:scale-95 transition-all mt-8 uppercase tracking-[0.2em] text-sm flex justify-center items-center gap-3">
                        {loading ? <Loader2 className="animate-spin" size={24} /> : mode === 'login' ? 'Авторизоваться' : 'Зарегистрироваться'}
                    </button>
                    
                    <p className="text-center text-gray-600 text-[10px] mt-6 font-bold uppercase tracking-widest px-10">
                        Регистрируясь, вы соглашаетесь с правилами честного обмена RUBOOST.
                    </p>
                </form>
            </div>
        </div>
    );
};

const AppContent = () => {
    const [user, setUser] = useState<any>(null);
    const [view, setView] = useState('dashboard');
    const [loading, setLoading] = useState(true);

    const refreshUser = async () => {
        const id = localStorage.getItem(STORAGE_KEY);
        if (!id) {
            setLoading(false);
            return;
        }
        
        try {
            const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
            if (!error && data) {
                setUser(data);
            } else {
                localStorage.removeItem(STORAGE_KEY);
                setUser(null);
            }
        } catch (e) {
            console.error('Refresh error:', e);
        } finally {
            setTimeout(() => setLoading(false), 800);
        }
    };

    useEffect(() => { refreshUser(); }, []);

    if (loading) return (
        <div className="min-h-screen bg-[#0B0C10] flex flex-col items-center justify-center gap-8">
            <div className="relative">
                <Loader2 className="animate-spin text-rutube-primary" size={80}/>
                <div className="absolute inset-0 bg-rutube-primary/20 blur-[40px] rounded-full animate-pulse"></div>
            </div>
            <div className="font-display text-[11px] animate-pulse tracking-[0.8em] text-rutube-neon uppercase font-black">Initialising RUBOOST Core</div>
        </div>
    );
    
    if (!user) return <Auth onLogin={(u: any) => setUser(u)} />;

    return (
        <div className="min-h-screen bg-[#0B0C10] text-white flex flex-col lg:flex-row font-sans selection:bg-rutube-primary selection:text-white">
            {/* Sidebar */}
            <aside className="w-80 glass-panel hidden lg:flex flex-col p-10 sticky top-0 h-screen z-50 border-r border-white/5 bg-[#0B0C10]/60 backdrop-blur-3xl">
                <div className="text-4xl font-display font-bold italic tracking-tighter text-white mb-20 uppercase">RU<span className="text-rutube-primary">BOOST</span></div>
                
                <nav className="space-y-3 flex-1">
                    {[
                        { id: 'dashboard', label: 'Дашборд', icon: LayoutDashboard },
                        { id: 'watch', label: 'Биржа заданий', icon: PlayCircle },
                        { id: 'add', label: 'Продвижение', icon: PlusCircle },
                    ].map(item => (
                        <button key={item.id} onClick={() => setView(item.id)} className={`w-full text-left p-5 rounded-[1.8rem] flex items-center gap-5 transition-all border border-transparent font-bold tracking-wide ${view === item.id ? 'bg-rutube-primary/10 text-rutube-neon border-rutube-primary/30 shadow-2xl shadow-rutube-primary/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                            <item.icon size={24} className={view === item.id ? 'text-rutube-neon' : ''}/> <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="pt-10 border-t border-white/10">
                    <div className="flex items-center gap-5 mb-10 p-5 rounded-[2rem] bg-white/5 border border-white/5 group hover:bg-white/10 transition-all">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rutube-primary to-rutube-accent flex items-center justify-center font-black text-white uppercase text-2xl shadow-xl group-hover:scale-105 transition-transform">{user?.username?.[0]}</div>
                        <div className="overflow-hidden">
                            <div className="font-black text-sm text-white truncate">@{user?.username}</div>
                            <div className="text-[10px] text-rutube-neon font-black tracking-[0.2em] uppercase opacity-70">ID: {user?.numeric_id}</div>
                        </div>
                    </div>
                    <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="w-full py-5 text-red-500 flex items-center justify-center gap-4 hover:bg-red-500/10 rounded-[1.8rem] transition-all font-black text-xs uppercase tracking-widest border border-transparent hover:border-red-500/20">
                        <LogOut size={22}/> Выйти из системы
                    </button>
                </div>
            </aside>

            {/* Main Area */}
            <main className="flex-1 p-6 lg:p-16 max-w-7xl mx-auto w-full relative z-10 custom-scroll overflow-y-auto min-h-screen">
                {/* Mobile Header */}
                <div className="lg:hidden flex justify-between items-center mb-10 bg-[#1F2833]/40 backdrop-blur-2xl p-6 rounded-[2.5rem] border border-white/5 shadow-xl">
                     <div className="text-3xl font-display font-bold uppercase italic tracking-tighter">RU<span className="text-rutube-primary">BOOST</span></div>
                     <div className="flex items-center gap-2 bg-rutube-primary/20 px-4 py-2 rounded-full border border-rutube-primary/30">
                        <Zap size={16} className="text-rutube-neon" />
                        <span className="text-rutube-neon font-black text-sm">{user.balance}</span>
                     </div>
                </div>

                <div className="pb-24 lg:pb-0">
                    {view === 'dashboard' && <Dashboard user={user} setView={setView} refreshUser={refreshUser} />}
                    {view === 'watch' && <Watcher user={user} refreshUser={refreshUser} />}
                    {view === 'add' && <AddVideo user={user} setView={setView} refreshUser={refreshUser} />}
                </div>

                {/* Mobile Bottom Navigation */}
                <div className="lg:hidden fixed bottom-8 left-8 right-8 z-50 flex bg-[#0B0C10]/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                    {[
                        { id: 'dashboard', icon: LayoutDashboard },
                        { id: 'watch', icon: PlayCircle },
                        { id: 'add', icon: PlusCircle },
                    ].map(item => (
                        <button key={item.id} onClick={() => setView(item.id)} className={`flex-1 py-5 flex justify-center items-center rounded-2xl transition-all ${view === item.id ? 'bg-rutube-primary text-white shadow-lg shadow-rutube-primary/40' : 'text-gray-500'}`}>
                            <item.icon size={26}/>
                        </button>
                    ))}
                    <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="flex-1 py-5 flex justify-center items-center rounded-2xl text-red-500/60">
                        <LogOut size={26}/>
                    </button>
                </div>
            </main>
        </div>
    );
};

const App: React.FC = () => (
    <ToastProvider>
        <AppContent />
    </ToastProvider>
);

export default App;