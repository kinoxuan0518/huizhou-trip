import React, { useState } from 'react';
import { 
  MapPin, Clock, Camera, Coffee, Moon, Navigation, 
  ChevronRight, Utensils, Star, Image as ImageIcon, Loader2, Home, Car, Info, CheckCircle
} from 'lucide-react';

// 【修改点 1】这里名字已经改成 App 了
const App = () => {
  const [activeTab, setActiveTab] = useState('day1');

  // 【自定义图片说明】
  // 如果您想换成自己的照片，请直接修改下面的 url。
  // 例如：hero_day1: "/my-photo.jpg", (记得把照片放在 public 文件夹里)
  const images = {
    // Day 1: 秀里打铁花 (火花四溅的视觉效果)
    hero_day1: "/day1.png", 
    // Day 2: 西溪南绿野仙踪 (茂密的绿色森林与水景)
    hero_day2: "/day2.png", 
    // Day 3: 徽派建筑/古村晨曦 (经典的白墙黛瓦)
    hero_day3: "/day3.png", 
    // Map: 自驾公路
    map_hero: "/day4.png", 
  };

  const days = {
    day1: {
      title: "碧山秀水",
      subtitle: "壹日 · 黟县奇妙夜",
      date: "JAN 01", 
      route: "苏州 ➜ 宣城 ➜ 黟县",
      hero: images.hero_day1,
      schedule: [
        {
          time: "07:30",
          item: "出发 · 苏州",
          desc: "从城区收费站(G1522常台)上高速，转G50沪渝高速。全程约400km，路况极佳。",
          detail: "导航：G1522常台高速",
          tag: "行",
          icon: <Navigation size={16} />,
          tips: "建议早出发，避开出城高峰。全程高速约5小时。"
        },
        {
          time: "12:30",
          item: "午餐 · 宣城",
          desc: "在宣城稍作停留吃午餐。推荐高速出口不远的“老徽州食府”。",
          detail: "推荐：地道徽菜",
          tag: "吃",
          icon: <Utensils size={16} />,
          tips: "吃饱后沿G50转溧黄高速，继续前往黟县。"
        },
        {
          time: "15:30",
          item: "慢游 · 碧山",
          desc: "抵达碧山古村。这里没有商业化，只有最美的乡村书店和云门塔。",
          detail: "打卡：碧山书局、猪栏酒吧",
          tag: "游",
          icon: <Coffee size={16} />,
          tips: "碧山书局在老祠堂里，非常出片。猪栏酒吧是乡村乌托邦。"
        },
        {
          time: "18:00",
          item: "晚餐 · 黟县",
          desc: "在县城办理入住后晚餐。推荐“老实人家”，品尝正宗徽菜。",
          detail: "必吃：臭鳜鱼(约80元)、毛豆腐",
          tag: "吃",
          icon: <Utensils size={16} />,
          tips: "县城离秀里景区仅10分钟车程，吃完刚好去看表演。"
        },
        {
          time: "18:30",
          item: "惊艳 · 秀里",
          desc: "核心必看！10元门票看非遗三件套：鱼灯巡游 + 打铁花 + 抖火壶。",
          detail: "地点：秀里景区",
          tag: "赏",
          icon: <Moon size={16} />,
          tips: "最佳观赏点在廊桥上。表演约1.5小时，记得穿厚点！"
        }
      ],
      stay: "宿：黟县县城（汉庭/如家）或宏村周边民宿（方便停车）",
      stayDesc: "县城酒店停车免费，吃饭选择多，去秀里看表演很近。"
    },
    day2: {
      title: "古村绿野",
      subtitle: "贰日 · 南屏与西溪南",
      date: "JAN 02",
      route: "南屏 ➜ 西溪南",
      hero: images.hero_day2,
      schedule: [
        {
          time: "10:00",
          item: "迷宫 · 南屏",
          desc: "游览南屏古村。72条古巷+36座祠堂，《菊豆》《卧虎藏龙》取景地。",
          detail: "门票：约40元",
          tag: "游",
          icon: <MapPin size={16} />,
          tips: "全平地游览，不累人。巷子容易迷路，也是一种乐趣。"
        },
        {
          time: "12:00",
          item: "午餐 · 菊豆",
          desc: "在古村内的“菊豆饭店”吃饭，就在电影取景地。",
          detail: "必吃：土鸡汤、桂花米酒",
          tag: "吃",
          icon: <Utensils size={16} />,
          tips: "鸡汤一绝。米酒度数不高，稍微尝尝没事（司机别喝）。"
        },
        {
          time: "15:00",
          item: "秘境 · 西溪南",
          desc: "现实版绿野仙踪！大片枫杨林湿地，完全免费。就在木桥上走走。",
          detail: "亮点：网红湿地、文创店",
          tag: "拍",
          icon: <Camera size={16} />,
          tips: "超级出片！下午光线穿过树林非常美。"
        },
        {
          time: "18:00",
          item: "晚餐 · 土菜",
          desc: "在西溪南村口土菜馆吃饭。尝尝板栗烧鸡。",
          detail: "推荐：板栗烧鸡",
          tag: "吃",
          icon: <Utensils size={16} />,
          tips: "如果昨晚没看够，今晚可回秀里二刷表演。无需换酒店。"
        }
      ],
      stay: "宿：续住昨晚酒店（无需搬运行李，轻松！）",
      stayDesc: "不用折腾换酒店，晚上可以去县城超市买点特产。"
    },
    day3: {
      title: "满载而归",
      subtitle: "叁日 · 返程苏州",
      date: "JAN 03",
      route: "黟县 ➜ 苏州",
      hero: images.hero_day3,
      schedule: [
        {
          time: "09:00",
          item: "闲适 · 周边",
          desc: "睡到自然醒。去宏村外围拍拍照（不进景区省门票），或者在县城买点特产。",
          detail: "活动：买黄山烧饼、葛粉",
          tag: "买",
          icon: <Coffee size={16} />,
          tips: "县城的超市买特产比景区便宜很多。"
        },
        {
          time: "12:00",
          item: "午餐 · 告别",
          desc: "推荐去“说事楼”吃顿好的，吃饱喝足准备返程。",
          detail: "推荐：刀板香",
          tag: "吃",
          icon: <Utensils size={16} />,
          tips: "尝尝刀板香，这是徽州菜的经典。"
        },
        {
          time: "13:00",
          item: "返程 · 苏州",
          desc: "原路返回苏州，预计18:00前到家，正好赶上晚饭。",
          detail: "导航：温暖的家",
          tag: "归",
          icon: <Home size={16} />,
          tips: "全程约4.5-5小时，注意控制车速，安全第一。"
        }
      ],
      stay: "抵达：温暖的家",
      stayDesc: "结束愉快的元旦旅程，好好休息，期待下一次出发。"
    }
  };

  const ReliableImage = ({ src, alt, className }) => {
    const [status, setStatus] = useState('loading'); 
    return (
      <div className={`overflow-hidden bg-slate-900 relative ${className}`}>
        {/* 加载中或失败时的优雅底图 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-950 to-slate-900 z-0">
             <div className="text-center p-8 border border-white/5 bg-white/5 backdrop-blur-sm rounded-sm">
               <div className="text-3xl mb-2 text-white/20 font-serif">⛰️</div>
               <span className="text-xs font-serif tracking-[0.4em] text-white/40 block">WANNAN TRIP</span>
            </div>
        </div>
        <img 
          src={src} 
          alt={alt}
          className={`w-full h-full object-cover object-center relative z-10 transition-all duration-1000 ${
            status === 'loaded' ? 'opacity-90 scale-100' : 'opacity-0 scale-105'
          }`}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
        {status === 'loading' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px] z-20">
            <Loader2 className="w-8 h-8 text-white/50 animate-spin" />
          </div>
        )}
      </div>
    );
  };

  const ZenCard = ({ item }) => (
    <div className="flex gap-6 mb-12 relative group">
      <div className="w-16 flex flex-col items-center flex-shrink-0 pt-1">
        <span className="text-sm font-serif font-bold text-slate-400">{item.time}</span>
        <div className="w-px h-full bg-slate-100 my-2 absolute left-8 top-8 -z-10 group-last:hidden"></div>
        <div className="mt-2 w-2 h-2 rounded-full bg-slate-200 group-hover:bg-red-800 transition-colors duration-500"></div>
      </div>

      <div className="flex-1 pr-4">
        <div className="flex items-center gap-3 mb-2">
           <div className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center text-slate-400">
             {item.icon}
           </div>
           <h3 className="text-lg font-serif font-bold text-slate-800 tracking-wide">{item.item}</h3>
           <span className="text-[10px] px-2 py-0.5 border border-slate-200 text-slate-400 rounded-full font-serif">
             {item.tag}
           </span>
        </div>
        
        <p className="text-sm text-slate-600 leading-relaxed mb-3 font-light">
          {item.desc}
        </p>

        <div className="bg-slate-50 p-4 rounded-sm border-l-2 border-slate-200">
           <p className="text-xs text-slate-500 mb-1">📍 {item.detail}</p>
           {item.tips && (
             <p className="text-xs text-red-900/70 font-medium mt-2 flex items-start">
               <Camera size={12} className="mr-1 mt-0.5 flex-shrink-0" /> 
               {item.tips}
             </p>
           )}
        </div>
      </div>
    </div>
  );

  const getHeroImage = () => {
    if (activeTab === 'map') return images.map_hero;
    return days[activeTab]?.hero || images.hero_day1;
  };

  return (
    <div className="max-w-md mx-auto bg-[#FAFAFA] min-h-screen font-sans text-slate-800 pb-12 shadow-2xl relative overflow-hidden">
      
      {/* 纹理背景 */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}}>
      </div>

      {/* 顶部 Hero 区域 */}
      <div className="relative h-[380px] bg-slate-900 group">
        <ReliableImage 
          src={getHeroImage()} 
          className="absolute inset-0 z-0 h-full w-full"
          alt="hero" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAFAFA] z-10"></div>
        
        {/* 顶部日期切换 */}
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-20">
          <div className="flex flex-col">
            <span className="text-white/80 text-xs tracking-[0.2em] font-serif mb-1 drop-shadow-sm">WANNAN TRIP</span>
            <span className="text-white text-2xl font-serif font-bold drop-shadow-md">徽州漫记</span>
          </div>
          <div className="flex gap-4">
             {['day1', 'day2', 'day3', 'map'].map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`text-xs font-serif tracking-widest py-1 border-b transition-all drop-shadow-md ${
                   activeTab === tab 
                   ? 'text-white border-white' 
                   : 'text-white/60 border-transparent hover:text-white hover:border-white/50'
                 }`}
               >
                 {tab === 'day1' ? '壹日' : tab === 'day2' ? '贰日' : tab === 'day3' ? '叁日' : '路书'}
               </button>
             ))}
          </div>
        </div>

        {/* 标题文字 */}
        <div className="absolute bottom-12 left-8 transition-opacity duration-500 z-20">
           {activeTab !== 'map' && days[activeTab] && (
             <>
               <span className="block text-red-800 font-serif text-sm tracking-widest mb-2 flex items-center">
                 <span className="w-8 h-[1px] bg-red-800 mr-2 shadow-sm"></span>
                 {days[activeTab].subtitle}
               </span>
               <h1 className="text-5xl font-serif font-light text-slate-800 mb-2 leading-tight">
                 {days[activeTab].title.slice(0,2)}<br/>
                 {days[activeTab].title.slice(2)}
               </h1>
             </>
           )}
           {activeTab === 'map' && (
              <h1 className="text-5xl font-serif font-light text-slate-800 mb-2 leading-tight">
                 舒享<br/>路书
               </h1>
           )}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-6 relative z-10 -mt-4">
        
        {activeTab === 'map' ? (
          <div className="animate-in fade-in duration-700">
            <div className="bg-white p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] rounded-sm border border-slate-100">
               <div className="flex items-center mb-10">
                 <div className="w-1 bg-red-800 h-10 mr-4"></div>
                 <div>
                   <h2 className="text-xl font-serif font-bold text-slate-800">驾驶概览</h2>
                   <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Driving Route</p>
                 </div>
               </div>

               {/* 驾驶路线 - 按天分组 */}
               <div className="space-y-12 relative border-l border-slate-200 ml-2 pl-8 pb-4">
                  
                  {/* Day 1 Group */}
                  <div className="relative">
                    <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full border-[3px] border-[#FAFAFA] bg-slate-800"></div>
                    <span className="text-xs font-serif text-slate-400 block mb-1">Day 1</span>
                    <h3 className="text-lg font-serif font-bold text-slate-800 mb-2">苏州 ➜ 黟县</h3>
                    <div className="space-y-3">
                       <div className="text-xs text-slate-500 font-light border border-slate-200 px-3 py-2 rounded-sm bg-slate-50">
                          <span className="font-bold text-slate-700">出发：</span> G50高速直达 · 400km
                       </div>
                       <div className="text-xs text-slate-500 font-light border border-slate-200 px-3 py-2 rounded-sm bg-slate-50">
                          <span className="font-bold text-slate-700">驻足：</span> 碧山古村 & 秀里打铁花
                       </div>
                    </div>
                  </div>

                  {/* Day 2 Group */}
                  <div className="relative">
                    <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full border-[3px] border-[#FAFAFA] bg-slate-400"></div>
                    <span className="text-xs font-serif text-slate-400 block mb-1">Day 2</span>
                    <h3 className="text-lg font-serif font-bold text-slate-800 mb-2">黟县漫游</h3>
                    <div className="text-xs text-slate-500 font-light border border-slate-200 px-3 py-2 rounded-sm bg-slate-50">
                       <span className="font-bold text-slate-700">路线：</span> 南屏古村 ➜ 西溪南 ➜ 返回县城 (40min车程)
                    </div>
                  </div>

                  {/* Day 3 Group */}
                  <div className="relative">
                    <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full border-[3px] border-[#FAFAFA] bg-slate-800"></div>
                    <span className="text-xs font-serif text-slate-400 block mb-1">Day 3</span>
                    <h3 className="text-lg font-serif font-bold text-slate-800 mb-2">返程苏州</h3>
                    <div className="text-xs text-slate-500 font-light border border-slate-200 px-3 py-2 rounded-sm bg-slate-50">
                       <span className="font-bold text-slate-700">归途：</span> 黟县 ➜ 苏州 (G50高速 · 5h)
                    </div>
                  </div>

               </div>

               <div className="mt-8 pt-6 border-t border-slate-100">
                  <div className="flex items-start">
                     <Car size={16} className="text-red-800 mr-2 mt-0.5 flex-shrink-0" />
                     <p className="text-xs text-slate-500 leading-relaxed font-serif">
                       <span className="text-slate-800 font-bold">驾驶员必读：</span>
                       <br/>1. 苏州走G1522常台高速转G50沪渝高速，路况极佳。
                       <br/>2. 黟县县城内景点间车程仅10-20分钟，县道限速60-70，注意测速。
                       <br/>3. 晚间山路无路灯，但距离很短，放心驾驶。
                     </p>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom-4 duration-700">
             {/* 酒店/总结卡片 - 修复了排版对齐问题 */}
             <div className="bg-white p-6 mb-8 shadow-sm border-t-4 border-slate-800">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="font-serif font-bold text-lg">
                     {activeTab === 'day3' ? '行程总结' : '今夕何宿'}
                   </h3>
                   <span className="text-xs bg-slate-100 px-2 py-1 text-slate-500">
                     {activeTab === 'day3' ? 'Summary' : 'Accommodation'}
                   </span>
                </div>
                
                {/* 住宿地点显示 */}
                <div className="flex gap-2 mb-2 items-center">
                   <span className={`w-1 h-1 rounded-full ${activeTab === 'day3' ? 'bg-green-600' : 'bg-red-600'}`}></span>
                   <p className="text-sm font-light text-slate-600">
                    {days[activeTab].stay}
                   </p>
                </div>

                {/* 描述信息 */}
                <p className="text-xs text-slate-400 leading-relaxed pl-3 border-l border-slate-100">
                  {days[activeTab].stayDesc}
                </p>
             </div>

             {/* 时间轴列表 */}
             <div className="mt-8">
               {days[activeTab]?.schedule.map((item, idx) => (
                 <ZenCard key={idx} item={item} />
               ))}
             </div>

             {/* 底部 Footer */}
             <div className="text-center pt-8 pb-4 opacity-30">
                <img src="https://api.iconify.design/emojione-monotone:wilted-flower.svg?color=%23888888" className="w-6 h-6 mx-auto mb-2" alt="flower" />
                <p className="text-[10px] tracking-[0.3em] font-serif uppercase">Huizhou 2026</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 【修改点 2】这里名字已经改成 App 了
export default App;