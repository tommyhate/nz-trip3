import React, { useState, useEffect } from 'react';
import { 
  Map, Calendar, CheckSquare, AlertTriangle, 
  Plane, Clock, MapPin, ChevronDown, ChevronUp, 
  Car, ShoppingBag, Heart, Navigation, ExternalLink, Info, Coffee, Home,
  Key, Fuel, ShieldCheck, Settings, Camera
} from 'lucide-react';

// --- 數據區 ---
const flightInfo = {
  outbound: "28/3 12:30 (香港) SQ875 → 16:30 (新加坡) 轉機 3h50m → 19:50 SQ297 → 29/3 10:40 抵達基督城",
  inbound: "06/4 16:00 (機場還車) → 20:25 (基督城) SQ4455 → 22:15 (奧克蘭) 轉機 1h40m → 23:55 SQ4282 → 07/4 06:45 (新加坡) 轉機 1h55m → 08:40 SQ882 → 12:40 抵達香港"
};

const alerts = [
  {
    title: "假期預警 (極重要) 🚨",
    content: "2026年4月3日 (Good Friday) & 4月5日 (Easter Sunday) 為紐西蘭限制交易日，絕大部分超市、商場關門，不可買酒。對策：4月2日晚必須於皇后鎮 Pak'nSave 買齊兩天的糧食/酒水！4月6日 (Easter Monday) 餐廳通常加收 15% Surcharge。",
    icon: <AlertTriangle className="text-red-500 w-6 h-6" />
  },
  {
    title: "時鐘調整 (夏令結束) ⏰",
    content: "4月5日 (Day 8) 凌晨夏令時間結束，時間撥慢 1 小時。日落時間會從 19:45 提早至 18:15。對策：4月5日起必須 08:00 AM 提早出發，並確保 17:00 PM 前結束駕駛，避免山路開夜車。",
    icon: <Clock className="text-orange-500 w-6 h-6" />
  },
  {
    title: "海關申報提醒 🛂",
    content: "登山鞋、登山杖、帳篷必須申報 (查泥土/種子)。出發前請徹底刷洗鞋底！另外需申報食品 (味霸、濃湯寶) 及個人藥物 (胃仙U、Panadol、安眠藥，建議帶英文說明書)。",
    icon: <CheckSquare className="text-blue-500 w-6 h-6" />
  }
];

const itineraryData = [
  {
    day: 1, date: "3/29", title: "抵達與火鍋補給", location: "Christchurch",
    route: "機場 → Hornby/Riccarton → City Central Motel",
    mapLink: "https://www.google.com/maps/dir/?api=1&origin=Christchurch+International+Airport&destination=City+Central+Motel+Apartments,+Christchurch&waypoints=Sunson+Asian+Market,+Christchurch%7CPak'nSave+Moorhouse,+Christchurch%7CCardboard+Cathedral,+Christchurch",
    activities: [
      { time: "10:00 - 11:30", desc: "抵達基督城 (CHC)，取車並熟悉右軚", driveToNext: "15 分鐘" },
      { time: "11:30 - 13:30", desc: "Sunson Asian Market (三商超市) 買火鍋湯底、肥牛、響鈴", hours: "09:00 - 18:30", driveToNext: "10 分鐘" },
      { time: "13:30 - 15:00", desc: "Pak'nSave Moorhouse 買蔬菜、大桶水、早餐、油鹽", hours: "07:00 - 22:00", driveToNext: "10 分鐘" },
      { time: "15:00 - 17:00", desc: "參觀紙板大教堂 (Cardboard Cathedral)，雅芳河散步", hours: "09:00 - 17:00", driveToNext: "5 分鐘" },
      { time: "17:30", desc: "前往 City Central Motel Apartments 辦理入住及休息", isHotel: true }
    ],
    stay: "City Central Motel Apartments"
  },
  {
    day: 2, date: "3/30", title: "穿越坎特伯雷平原", location: "Tekapo",
    route: "Christchurch → SH1 → SH79 → SH8 → Tekapo1929 (約 3.5 小時)",
    mapLink: "https://www.google.com/maps/dir/?api=1&origin=City+Central+Motel+Apartments,+Christchurch&destination=Tekapo+1929,+Lake+Tekapo&waypoints=Rakaia+Gorge+Bridge%7CGeraldine%7CFairlie+Bakehouse%7CMount+John+Observatory,+Lake+Tekapo%7CChurch+of+the+Good+Shepherd,+Lake+Tekapo",
    activities: [
      { time: "09:00", desc: "出發，欣賞平原風光", driveToNext: "1 小時 10 分鐘" },
      { time: "10:00 - 10:20", desc: "Rakaia Gorge 休息，拍藍色河谷", driveToNext: "45 分鐘" },
      { time: "11:00 - 11:20", desc: "Geraldine 小鎮 (中途駕駛休息/洗手間/順便檢查油量)", isRestPoint: true, isGasStation: true, driveToNext: "40 分鐘" },
      { time: "12:00 - 13:00", desc: "Fairlie Bakehouse 必吃手工肉批 (排隊美食)", hours: "06:00 - 16:30", driveToNext: "40 分鐘" },
      { time: "15:30 - 17:00", desc: "Mt John 天文台 (Astro Cafe) 喝咖啡俯瞰全景", hours: "10:00 - 17:00 (17:00關閘)", driveToNext: "15 分鐘" },
      { time: "17:30", desc: "好牧羊人教堂拍照，傍晚入住 Tekapo1929 Lakefront Villa", isHotel: true }
    ],
    stay: "Tekapo1929 Lakefront Villa"
  },
  {
    day: 3, date: "3/31", title: "雪山與頂級三文魚", location: "Mt Cook",
    route: "Tekapo → SH8 → SH80 → Mountain Chalets Motel",
    mapLink: "https://www.google.com/maps/dir/?api=1&origin=Lake+Tekapo&destination=Aoraki+Mount+Cook+Village&waypoints=Peters+Lookout%7CMt+Cook+Alpine+Salmon+Shop%7CHooker+Valley+Track+Trailhead",
    activities: [
      { time: "09:30 - 10:00", desc: "Peters Lookout (Lake Pukaki) - 絕美湖景停車場/洗手間", isRestPoint: true, driveToNext: "10 分鐘" },
      { time: "10:30 - 11:30", desc: "Mt Cook Alpine Salmon 吃新鮮三文魚刺身 (自備Wasabi/豉油)", hours: "08:30 - 17:30", driveToNext: "40 分鐘" },
      { time: "12:30 - 15:30", desc: "Hooker Valley Track 徒步 (來回3小時平路)，或 Tasman Glacier 步道", driveToNext: "5 分鐘" },
      { time: "16:00", desc: "返回 Mountain Chalets Motel 小木屋休息，準備打邊爐！", isHotel: true }
    ],
    stay: "Mountain Chalets Motel"
  },
  {
    day: 4, date: "4/1", title: "壯麗山隘與孤獨的樹", location: "Wanaka",
    route: "Mt Cook → Lindis Pass → Wanaka → Te Wanaka Lodge",
    mapLink: "https://www.google.com/maps/dir/?api=1&origin=Aoraki+Mount+Cook+Village&destination=Te+Wanaka+Lodge&waypoints=Omarama%7CLindis+Pass+Lookout%7CKai+Kikokiko,+Wanaka%7CPuzzling+World,+Wanaka%7CThat+Wanaka+Tree",
    activities: [
      { time: "09:00", desc: "從 Mountain Chalets 退房出發", isHotel: true, driveToNext: "1 小時 10 分鐘" },
      { time: "10:00 - 10:20", desc: "Omarama 小鎮 (進入荒野前，【務必在此加滿油】)", isRestPoint: true, isGasStation: true, driveToNext: "30 分鐘" },
      { time: "11:00", desc: "Lindis Pass Lookout 欣賞荒涼壯闊景色", driveToNext: "1 小時" },
      { time: "12:30", desc: "午餐: Kai Kikokiko (Slow cooked meats)", hours: "12:00 - 20:00", driveToNext: "5 分鐘" },
      { time: "14:00 - 15:30", desc: "Puzzling World 迷宮 或 薰衣草農場", hours: "09:00 - 16:30", driveToNext: "10 分鐘" },
      { time: "16:00 - 17:00", desc: "That Wanaka Tree 沿湖散步打卡", driveToNext: "5 分鐘" },
      { time: "17:15", desc: "入住 Te Wanaka Lodge 休息", isHotel: true }
    ],
    stay: "Te Wanaka Lodge"
  },
  {
    day: 5, date: "4/2", title: "秋色與生存採購 (關鍵!)", location: "Queenstown",
    route: "Crown Range Rd → Arrowtown → Queenstown → Abba Court Motel",
    mapLink: "https://www.google.com/maps/dir/?api=1&origin=Wanaka&destination=Abba+Court+Motel,+Queenstown&waypoints=Cardrona+Hotel%7CCrown+Range+Road+Lookout%7CArrowtown%7CPAK'nSAVE+Queenstown",
    activities: [
      { time: "09:30", desc: "退房出發，先在 Wanaka 檢查油量，再挑戰陡峭的皇冠山脈公路", isHotel: true, isGasStation: true, driveToNext: "25 分鐘" },
      { time: "10:15 - 10:30", desc: "Cardrona Hotel (百年客棧 - 伸展筋骨/洗手間/拍照)", isRestPoint: true, driveToNext: "40 分鐘" },
      { time: "11:00 - 13:30", desc: "箭鎮 (Arrowtown) 賞秋季黃葉，吃午餐", driveToNext: "20 分鐘" },
      { time: "15:00 - 16:30", desc: "【生存採購】Pak'nSave 買齊今晚及明天 (Good Friday) 食材！", hours: "07:00 - 22:00", driveToNext: "15 分鐘" },
      { time: "17:00", desc: "抵達 Abba Court Motel & Apartments 辦理 Check-in (連住)", isHotel: true }
    ],
    stay: "Abba Court Motel & Apartments (連住)"
  },
  {
    day: 6, date: "4/3", title: "米爾福德峽灣 (Good Friday)", location: "Milford Sound",
    route: "Abba Court Motel → 米爾福德峽灣 → Abba Court Motel",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Milford+Sound+Nature+Cruise",
    activities: [
      { time: "07:00", desc: "ChargeNet Charging Station 集合上車 (離開酒店)", driveToNext: "觀光巴士約 2 小時" },
      { time: "07:30 - 12:30", desc: "沿途停 Te Anau 及 Mirror Lakes 等景點 (司機開車，放心休息)", driveToNext: "觀光巴士約 1.5 小時" },
      { time: "13:00 - 15:00", desc: "峽灣遊船 (Nature Cruise) 觀賞瀑布、海豹", driveToNext: "觀光巴士回程約 4 小時" },
      { time: "20:00", desc: "回到 Abba Court Motel 自煮晚餐 (消耗昨日食材)", isHotel: true }
    ],
    stay: "Abba Court Motel & Apartments"
  },
  {
    day: 7, date: "4/4", title: "皇后鎮極限與慢活", location: "Queenstown",
    route: "以 Abba Court Motel 為中心市區步行/短途駕駛",
    mapLink: "https://www.google.com/maps/dir/?api=1&origin=Abba+Court+Motel&destination=Kathmandu+Queenstown&waypoints=Fergburger,+Queenstown%7CSkyline+Queenstown%7CTSS+Earnslaw+Departures",
    activities: [
      { time: "08:00", desc: "從酒店出發，Fergburger 買臉大漢堡 (避開正午人潮)", hours: "08:00 - 04:30(凌晨)", driveToNext: "步行 10 分鐘" },
      { time: "09:30 - 11:30", desc: "Skyline Gondola & Luge (滑板車玩3-5次)", hours: "09:30 - 20:00", driveToNext: "步行 10 分鐘" },
      { time: "13:00 - 16:30", desc: "TSS Earnslaw 百年蒸汽船去 Walter Peak 農場", driveToNext: "步行 5 分鐘" },
      { time: "17:00 - 18:00", desc: "Kathmandu 買戶外裝備、Queenstown Mall / Camp St 最後閒逛", hours: "09:00 - 18:00", driveToNext: "車程 15 分鐘" },
      { time: "18:15 - 19:00", desc: "前往機場附近大型購物中心 (Pak'nSave Queenstown) 補給食材", hours: "07:00 - 22:00", driveToNext: "車程 15 分鐘" },
      { time: "19:15", desc: "返回 Abba Court Motel 休息，享用自煮晚餐", isHotel: true }
    ],
    stay: "Abba Court Motel & Apartments"
  },
  {
    day: 8, date: "4/5", title: "動物與溫泉 (Easter Sunday)", location: "Glenorchy",
    route: "Abba Court Motel → Glenorchy → Abba Court Motel",
    mapLink: "https://www.google.com/maps/dir/?api=1&origin=Queenstown&destination=Abba+Court+Motel,+Queenstown&waypoints=Bennett's+Bluff+Lookout%7CGlenorchy+Wharf%7CGlenorchy+Animal+Experience",
    activities: [
      { time: "07:30", desc: "提早從酒店出發 (世界最美公路：Glenorchy-Queenstown Road)", isGasStation: true, driveToNext: "25 分鐘" },
      { time: "08:15 - 08:30", desc: "Bennett's Bluff Lookout (安全停車位/無敵湖景休息站)", isRestPoint: true, driveToNext: "20 分鐘" },
      { time: "10:00 - 12:00", desc: "Glenorchy Wharf 拍紅色小屋、魔戒取景地。走 Lagoon Walkway", driveToNext: "5 分鐘" },
      { time: "12:00 - 13:30", desc: "午餐：Mrs Woolly's General Store 吃批或輕食", hours: "08:30 - 17:00", driveToNext: "5 分鐘" },
      { time: "13:40", desc: "抵達 Glenorchy Animal Experience 領取飼料，親近草泥馬、綿羊", hours: "10:00 - 16:00" },
      { time: "14:30 - 15:00", desc: "準時觀看剪羊毛秀 (Shearing Show - 重點行程)", hours: "每日 14:30 一場", driveToNext: "回程約 50 分鐘" },
      { time: "16:00", desc: "開始回程 (務必於日落 18:15 前抵達市區)" },
      { time: "17:00", desc: "安全返回 Abba Court Motel 休息", isHotel: true }
    ],
    stay: "Abba Court Motel & Apartments"
  },
  {
    day: 9, date: "4/6", title: "購物衝刺與告別", location: "Airport",
    route: "Abba Court Motel → Remarkables Park → 機場",
    mapLink: "https://www.google.com/maps/dir/?api=1&origin=Abba+Court+Motel,+Queenstown&destination=Queenstown+Airport&waypoints=New+World+Wakatipu",
    activities: [
      { time: "08:30", desc: "若想再吃一次 Fergburger，此時排隊最短", driveToNext: "車程 15 分鐘" },
      { time: "10:00", desc: "準時從 Abba Court Motel 退房，前往 Frankton", isHotel: true, driveToNext: "車程 5 分鐘" },
      { time: "11:00 - 15:30", desc: "New World 超市買 Whittaker's 朱古力、Manuka 蜂蜜", hours: "07:30 - 22:00", driveToNext: "車程 5 分鐘" },
      { time: "15:45", desc: "務必加滿油 (BP/NPD)，保留收據，抵達機場還車", isGasStation: true },
      { time: "16:30", desc: "辦理登機手續，飛往奧克蘭轉機回港" }
    ],
    stay: "回家 ✈️"
  }
];

const packingList = [
  {
    category: "法律與文件 📄",
    items: ["護照正本", "香港/台灣駕照正本 (極重要)", "國際駕照 (IDP)", "NZeTA 簽證紙本", "兩吋彩色大頭照"]
  },
  {
    category: "車內與電子裝備 📱",
    items: ["磁吸/夾式手機架", "多孔車充與延長線", "下載 Google Maps 離線地圖", "車窗防曬貼 (紐西蘭日照強)", "AirTag (放行李/背包)", "電話卡 & 卡針", "行動電源", "相機 & 腳架", "變壓器 (Lyanna)"]
  },
  {
    category: "車內與電子裝備 📱",
    items: ["磁吸/夾式手機架", "多孔車充與延長線", "下載 Google Maps 離線地圖", "AirTag (放行李/背包)", "電話卡 & 卡針", "行動電源", "相機 & 腳架", "變壓器 (Lyanna)"]
  },
  {
    category: "衣物與防曬 (洋蔥式穿法) 🧥",
    items: ["防水抗寒外套 (Gore-Tex)", "保暖內層", "太陽眼鏡 & 普通眼鏡", "高係數防曬乳", "駕駛防曬手套 (Lyanna)", "Barefoot"]
  },
  {
    category: "個人盥洗與清潔 🪥",
    items: ["牙刷 & 牙膏 (許多飯店不提供)", "沐浴露 & 洗頭水", "室內拖鞋", "洗衣梘 & 洗潔精", "紙巾 5 包", "風筒 (Tommy)", "一次性毛巾 & 內衣褲", "牙線棒"]
  },
  {
    category: "藥品與健康 (需申報) 💊",
    items: ["基礎急救包", "胃仙U", "Panadol (止痛退燒)", "安眠藥 (Sleeping pill)", "防蚊液 (當地買亦可)", "綜合感冒藥 & 過敏藥"]
  },
  {
    category: "廚房與生存用品 🍳",
    items: ["味霸 & 濃湯寶 (海關申報)", "保冷袋 (超市買鮮肉必備)", "保鮮袋 & 食物盒", "即棄筷子 (打邊爐用)", "環保購物袋", "3個黑色大垃圾膠袋"]
  }
];

const carGuideData = {
  budgetRental: [
    {
      title: "半桶油法則 (極重要) ⛽",
      icon: <Fuel className="text-red-500 w-5 h-5" />,
      content: "紐西蘭南島部分路段（如 Lindis Pass、前往 Glenorchy 的路上）加油站間距極遠。黃金法則：只要油表剩下一半 (Half Tank)，看到加油站就立刻加滿，切勿抱著「到下個鎮再加」的心態！"
    },
    {
      title: "取車流程 (基督城機場 CHC)",
      icon: <Key className="text-emerald-500 w-5 h-5" />,
      content: "Budget 櫃檯位於航廈內（國際抵達大廳附近）。準備好：護照、台灣駕照正本、國際駕照 (IDP)、主駕駛人名下的信用卡。"
    },
    {
      title: "驗車與拍照 (極重要) 📸",
      icon: <Camera className="text-blue-500 w-5 h-5" />,
      content: "出發前，務必用手機「錄影」繞車一圈，特別拍下輪框、擋風玻璃、前後保險桿的現有刮痕。即使買了全險，這也是保護自己的最佳方式。"
    },
    {
      title: "燃油與還車 (皇后鎮機場 ZQN)",
      icon: <Fuel className="text-orange-500 w-5 h-5" />,
      content: "規則是「滿油取車，滿油還車」。Day 9 前往機場前，務必在 Frankton 的 BP 或 NPD 加油站加滿油，並保留最後一次加油收據以備查驗。"
    },
    {
      title: "保險與道路救援",
      icon: <ShieldCheck className="text-purple-500 w-5 h-5" />,
      content: "南島碎石路多（擋風玻璃易碎）。若發生意外，第一時間撥打 Budget 租車合約上的 24 小時道路救援電話。紐西蘭緊急報警/救護車電話為 111。"
    }
  ],
  outlanderGuide: [
    {
      part: "方向燈 vs 雨刷 (右軚陷阱)",
      desc: "日系右軚車的【方向燈在右邊】，【雨刷在左邊】。剛開始駕駛時，轉彎極易誤打成雨刷，請駕駛與副駕互相提醒！"
    },
    {
      part: "電子手煞車 (EPB) & Auto Hold",
      desc: "位於排檔桿後方。向上拉為鎖定 (P)，踩煞車向下壓為解除。建議開啟 'Auto Hold' 按鈕，停紅燈時腳可離開煞車，踩油門即自動解除。"
    },
    {
      part: "定速巡航 (Cruise Control)",
      desc: "控制鍵在方向盤【右側】。紐西蘭警察抓超速極嚴格 (超速 4km/h 即可罰款)！在平原公路 (Day 2) 建議設定在 98km/h，避免超速。"
    },
    {
      part: "Apple CarPlay / Android Auto",
      desc: "中控台下方有 USB 孔，插入手機即可啟動 CarPlay 導航 (Google Maps) 及播放音樂。務必自備高品質的 USB 傳輸線。"
    },
    {
      part: "油箱蓋開啟",
      desc: "通常 Outlander 加的是 91 無鉛汽油 (Unleaded / 綠色油槍)。油箱蓋開關位於駕駛座右下方的地板拉桿，拉起即可打開。"
    }
  ]
};

// --- 組件區 ---

const TabButton = ({ active, icon: Icon, label, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 font-medium ${
      active 
        ? 'bg-emerald-600 text-white shadow-lg transform scale-105' 
        : 'bg-white text-slate-600 hover:bg-emerald-50'
    }`}
  >
    <Icon size={18} />
    <span>{label}</span>
  </button>
);

const ItineraryCard = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-xl mb-6">
      <div 
        className="p-5 cursor-pointer bg-gradient-to-r from-white to-slate-50 flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center space-x-4">
          <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl text-center min-w-[80px]">
            <div className="text-sm font-bold">Day {data.day}</div>
            <div className="text-xs">{data.date}</div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 flex items-center">
              {data.title}
              {data.title.includes('採購') && <ShoppingBag className="w-5 h-5 ml-2 text-orange-500" />}
            </h3>
            <p className="text-slate-500 text-sm flex items-center mt-1">
              <MapPin className="w-4 h-4 mr-1 text-emerald-500" />
              {data.location} | {data.route}
            </p>
          </div>
        </div>
        <div className="text-slate-400">
          {isOpen ? <ChevronUp /> : <ChevronDown />}
        </div>
      </div>

      {isOpen && (
        <div className="p-5 border-t border-slate-100 bg-slate-50/50">
          
          {/* Google Maps 按鈕 */}
          <div className="mb-6">
            <a 
              href={data.mapLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg shadow-sm transition-colors text-sm font-medium w-full sm:w-auto justify-center"
            >
              <Navigation className="w-4 h-4" />
              <span>Google Maps 點對點導航</span>
              <ExternalLink className="w-4 h-4 ml-1 opacity-70" />
            </a>
            <p className="text-xs text-slate-400 mt-2 flex items-center">
              <Info className="w-3 h-3 mr-1" /> 已預先載入起點、中途停靠站及終點
            </p>
          </div>

          <div className="space-y-5">
            {data.activities.map((act, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-start group">
                <div className="sm:w-32 flex-shrink-0 text-sm font-bold text-emerald-600 mt-0.5 mb-1 sm:mb-0">
                  {act.time}
                </div>
                <div className="text-slate-700 sm:pl-4 sm:border-l-2 sm:border-emerald-200 flex-1 pb-3">
                  <span className={act.isRestPoint ? "font-medium" : ""}>{act.desc}</span>
                  
                  {/* 營業時間 Tag */}
                  {act.hours && (
                    <div className="inline-flex items-center mt-1 sm:ml-2 bg-amber-50 text-amber-700 text-xs px-2 py-0.5 rounded border border-amber-200">
                      <Clock className="w-3 h-3 mr-1" />
                      營業時間: {act.hours}
                    </div>
                  )}
                  
                  {/* 休息站 Tag */}
                  {act.isRestPoint && (
                    <div className="inline-flex items-center mt-1 sm:ml-2 bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded border border-blue-200">
                      <Coffee className="w-3 h-3 mr-1" />
                      駕駛休息站
                    </div>
                  )}
                  
                  {/* 酒店 Tag */}
                  {act.isHotel && (
                    <div className="inline-flex items-center mt-1 sm:ml-2 bg-purple-50 text-purple-700 text-xs px-2 py-0.5 rounded border border-purple-200">
                      <Home className="w-3 h-3 mr-1" />
                      住宿/酒店
                    </div>
                  )}

                  {/* 加油站 Tag */}
                  {act.isGasStation && (
                    <div className="inline-flex items-center mt-1 sm:ml-2 bg-red-50 text-red-700 text-xs px-2 py-0.5 rounded border border-red-200 font-medium">
                      <Fuel className="w-3 h-3 mr-1" />
                      注意油量 / 建議加油點
                    </div>
                  )}

                  {/* 前往下一站的車程 */}
                  {act.driveToNext && (
                    <div className="mt-3 mb-1 flex items-center text-xs text-slate-500 bg-slate-100/80 w-fit px-2.5 py-1.5 rounded-md border border-slate-200 shadow-sm">
                      <Car className="w-3 h-3 mr-1.5 text-slate-400" />
                      前往下一站：<strong className="ml-1 text-slate-600">{act.driveToNext}</strong>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-slate-200 flex items-center text-sm text-slate-500 bg-white p-3 rounded-lg">
            <Heart className="w-4 h-4 mr-2 text-rose-400" />
            <span className="font-semibold mr-2">住宿:</span> {data.stay}
          </div>
        </div>
      )}
    </div>
  );
};

export default function NewZealandTripApp() {
  const [activeTab, setActiveTab] = useState('itinerary');
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (item) => {
    setCheckedItems(prev => ({ ...prev, [item]: !prev[item] }));
  };

  const calculateProgress = () => {
    const total = packingList.reduce((acc, cat) => acc + cat.items.length, 0);
    const checked = Object.values(checkedItems).filter(Boolean).length;
    return Math.round((checked / total) * 100) || 0;
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20">
      {/* Hero Section */}
      <header className="relative bg-teal-900 text-white overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1469521669194-babbdf9aa9bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-teal-900 via-transparent to-transparent"></div>
        <div className="relative max-w-5xl mx-auto px-6 py-24 md:py-32">
          <div className="inline-block bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 rounded-full px-4 py-1.5 text-emerald-100 text-sm font-semibold mb-6 tracking-wider">
            MASTER PLAN (UPDATED 2026)
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
            🇳🇿 紐西蘭南島 <br/>
            <span className="text-emerald-400">9天自駕終極行程</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 font-light flex items-center mt-6">
            <Calendar className="mr-3 text-emerald-400" />
            2026.03.28 - 04.06
          </p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="sticky top-0 z-50 bg-slate-100/80 backdrop-blur-xl border-b border-slate-200 shadow-sm py-4 px-6 flex justify-start md:justify-center space-x-2 md:space-x-6 overflow-x-auto no-scrollbar">
        <TabButton active={activeTab === 'info'} icon={AlertTriangle} label="行前必讀" onClick={() => setActiveTab('info')} />
        <TabButton active={activeTab === 'itinerary'} icon={Map} label="每日行程" onClick={() => setActiveTab('itinerary')} />
        <TabButton active={activeTab === 'car'} icon={Car} label="租車指南" onClick={() => setActiveTab('car')} />
        <TabButton active={activeTab === 'packing'} icon={CheckSquare} label="必備清單" onClick={() => setActiveTab('packing')} />
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        
        {/* VIEW: Info & Alerts */}
        {activeTab === 'info' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-slate-800 border-b-4 border-emerald-400 pb-2 inline-block">行前與航班資訊</h2>
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center">
                <Plane className="text-emerald-600 mr-3" />
                <h3 className="font-bold text-lg">航班資訊 (Singapore Airlines)</h3>
              </div>
              <div className="p-6 space-y-4 text-slate-700">
                <div className="flex items-start">
                  <div className="w-16 font-bold text-emerald-700">去程</div>
                  <div className="flex-1">{flightInfo.outbound}</div>
                </div>
                <div className="flex items-start">
                  <div className="w-16 font-bold text-emerald-700">回程</div>
                  <div className="flex-1">{flightInfo.inbound}</div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {alerts.map((alert, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                    {alert.icon}
                  </div>
                  <div className="flex items-center mb-4">
                    {alert.icon}
                    <h3 className="font-bold text-lg ml-3 text-slate-800">{alert.title}</h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-sm">{alert.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: Itinerary */}
        {activeTab === 'itinerary' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-2xl font-bold text-slate-800 border-b-4 border-emerald-400 pb-2 inline-block">路線總覽 (附 GPS 導航)</h2>
              <span className="text-sm text-slate-500 flex items-center"><Car className="w-4 h-4 mr-1"/> 總車程約 1,200km</span>
            </div>
            
            <div className="relative border-l-2 border-emerald-100 pl-6 md:pl-10 ml-4 md:ml-0 space-y-8">
              {itineraryData.map((day, index) => (
                <div key={index} className="relative">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[33px] md:-left-[49px] top-6 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-emerald-50"></div>
                  <ItineraryCard data={day} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: Car Rental Guide */}
        {activeTab === 'car' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
            {/* Budget Rental Section */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800 border-b-4 border-emerald-400 pb-2 inline-block mb-6">
                Budget 租車與自駕須知
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                {carGuideData.budgetRental.map((item, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-3">
                      <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 mr-3">
                        {item.icon}
                      </div>
                      <h3 className="font-bold text-slate-800">{item.title}</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.content}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mitsubishi Outlander Section */}
            <div className="pt-4">
              <div className="flex items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800 border-b-4 border-emerald-400 pb-2 inline-block">
                  Mitsubishi Outlander 操作速成 (右軚版)
                </h2>
                <Settings className="text-slate-400 w-6 h-6 ml-3 mb-1" />
              </div>
              
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-800 px-6 py-4 text-white flex justify-between items-center">
                  <span className="font-semibold">副駕必看：車輛操作小抄</span>
                  <Car className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="divide-y divide-slate-100">
                  {carGuideData.outlanderGuide.map((item, idx) => (
                    <div key={idx} className="p-5 flex flex-col sm:flex-row sm:items-start group hover:bg-slate-50 transition-colors">
                      <div className="sm:w-1/3 flex-shrink-0 font-bold text-emerald-700 mb-2 sm:mb-0 flex items-center">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 mr-2"></div>
                        {item.part}
                      </div>
                      <div className="sm:w-2/3 text-slate-600 text-sm sm:text-base leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-6 bg-blue-50 p-5 rounded-xl border border-blue-100 flex items-start">
                <Info className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-800">
                  <strong>溫馨提示：</strong> 紐西蘭南島交規有三大重點：「圓環 (Roundabout) 絕對禮讓右車」、「行人穿越道絕對讓行人」、「全車乘客（含後座）必須繫安全帶」。
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: Packing List */}
        {activeTab === 'packing' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <h2 className="text-2xl font-bold text-slate-800 border-b-4 border-emerald-400 pb-2 inline-block">自駕遊必備用品清單</h2>
              
              <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 flex items-center space-x-3 w-fit">
                <span className="text-sm text-slate-500 font-medium">執喼進度</span>
                <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500 ease-out"
                    style={{ width: `${calculateProgress()}%` }}
                  ></div>
                </div>
                <span className="text-sm font-bold text-emerald-600">{calculateProgress()}%</span>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {packingList.map((category, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-lg text-slate-800 mb-4 pb-2 border-b border-slate-100">
                    {category.category}
                  </h3>
                  <div className="space-y-3">
                    {category.items.map((item, itemIdx) => (
                      <label key={itemIdx} className="flex items-start space-x-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center mt-0.5">
                          <input 
                            type="checkbox" 
                            className="w-5 h-5 appearance-none border-2 border-slate-300 rounded focus:ring-emerald-500 checked:bg-emerald-500 checked:border-emerald-500 transition-colors"
                            checked={!!checkedItems[item]}
                            onChange={() => toggleCheck(item)}
                          />
                          {checkedItems[item] && <CheckSquare className="absolute w-4 h-4 text-white pointer-events-none" />}
                        </div>
                        <span className={`text-slate-700 transition-colors ${checkedItems[item] ? 'line-through text-slate-400' : 'group-hover:text-emerald-700'}`}>
                          {item}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 bg-orange-50 p-6 rounded-2xl border border-orange-100 text-orange-800 flex items-start">
              <AlertTriangle className="w-6 h-6 mr-3 flex-shrink-0 mt-1 text-orange-500" />
              <div>
                <h4 className="font-bold mb-1">特別提醒：海關嚴查</h4>
                <p className="text-sm opacity-90">紐西蘭海關非常嚴格。所有食物（尤其是調味料如味霸、濃湯寶）、藥物必須在入境卡誠實申報。戶外裝備（鞋、杖）必須清洗乾淨，不可沾有泥土或草籽。</p>
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer className="text-center py-8 text-slate-400 text-sm">
        <p>Bon Voyage! ✈️ 祝你有一個完美的 2026 紐西蘭假期！</p>
      </footer>
    </div>
  );
}