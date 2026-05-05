import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, Package, Coins, Zap, ArrowUpDown, Car as CarIcon, 
  Pizza, Home, Shirt, ShoppingBag, Truck, Check, BookOpen, Building2 
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { 
  TRANSPORT_LEVELS, FOOD_LEVELS, RENT_LEVELS, ASSETS_MARKET 
} from '../../constants';
import { FoodLevel, RentLevel, TransportLevel } from '../../types';

const AssetsTab: React.FC = () => {
  const {
    life, netWorth, expandedAssetsSection, setExpandedAssetsSection,
    marketTab, setMarketTab, buyAsset, sellAsset, readBook,
    setLifestyleLevel, showNotification
  } = useGame();

  const assetsEstimatedValue = life.assets.reduce((acc, a) => acc + a.price, 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 pb-10"
    >
      {/* Summary Stats Card */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-2 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-2 sm:p-4 opacity-5">
            <Wallet className="w-8 h-8 sm:w-16 sm:h-16 text-emerald-400" />
          </div>
          <h3 className="text-[8px] sm:text-[10px] font-black text-slate-500 uppercase tracking-[0.1em] sm:tracking-[0.3em] mb-1 sm:mb-4 truncate">Tổng tài sản</h3>
          <div className="text-xs sm:text-2xl font-black text-white font-mono tracking-tighter truncate">
            {netWorth.toLocaleString()} <span className="hidden sm:inline text-[10px] text-slate-500">VND</span>
          </div>
          <div className="text-[7px] sm:text-[9px] text-emerald-400 font-bold uppercase mt-0.5 sm:mt-1 tracking-widest truncate">Net Worth</div>
        </div>

        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-2 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-2 sm:p-4 opacity-5">
            <Package className="w-8 h-8 sm:w-16 sm:h-16 text-blue-400" />
          </div>
          <h3 className="text-[8px] sm:text-[10px] font-black text-slate-500 uppercase tracking-[0.1em] sm:tracking-[0.3em] mb-1 sm:mb-4 truncate">Vật dụng</h3>
          <div className="text-xs sm:text-2xl font-black text-white font-mono tracking-tighter truncate">{life.assets.length}</div>
          <div className="text-[7px] sm:text-[9px] text-blue-400 font-bold uppercase mt-0.5 sm:mt-1 tracking-widest truncate">Items</div>
        </div>

        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-2 sm:p-6 rounded-xl sm:rounded-3xl relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-2 sm:p-4 opacity-5">
            <Coins className="w-8 h-8 sm:w-16 sm:h-16 text-orange-400" />
          </div>
          <h3 className="text-[8px] sm:text-[10px] font-black text-slate-500 uppercase tracking-[0.1em] sm:tracking-[0.3em] mb-1 sm:mb-4 truncate">Giá trị</h3>
          <div className="text-xs sm:text-2xl font-black text-white font-mono tracking-tighter truncate">
            {assetsEstimatedValue.toLocaleString()}
          </div>
          <div className="text-[7px] sm:text-[9px] text-orange-400 font-bold uppercase mt-0.5 sm:mt-1 tracking-widest truncate">Market Value</div>
        </div>
      </div>

      {/* Lifestyle Configuration */}
      <div className="space-y-4">
        <button
          onClick={() => setExpandedAssetsSection(expandedAssetsSection === 'lifestyle' ? 'none' : 'lifestyle')}
          className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex items-center justify-between group ${expandedAssetsSection === 'lifestyle' ? 'bg-emerald-500/10 border-emerald-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60 transition-all'}`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${expandedAssetsSection === 'lifestyle' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-white/5 text-slate-500'}`}>
              <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Phong cách sống</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Cấu hình chi tiêu & Hưởng thụ</p>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedAssetsSection === 'lifestyle' ? 'bg-emerald-500/20 text-emerald-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence>
          {expandedAssetsSection === 'lifestyle' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2 pb-6">
                {/* Transport Lifestyle */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl">
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <CarIcon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black text-white uppercase tracking-wider">Di chuyển</span>
                  </div>
                  <div className="space-y-2">
                    {(TRANSPORT_LEVELS as TransportLevel[]).map((lvl, idx) => (
                      <button
                        key={lvl.name}
                        onClick={() => {
                          if (idx === 3) {
                            if (!life.assets.some(a => a.type === 'Vehicle_Bicycle')) {
                              showNotification('Bạn cần mua Xe đạp trong cửa hàng trước!');
                              return;
                            }
                          }
                          if (idx === 4) {
                            if (!life.assets.some(a => a.type === 'Vehicle_Motorbike')) {
                              showNotification('Bạn cần mua Xe máy trong cửa hàng trước!');
                              return;
                            }
                            if (!life.skills.includes('driving_a1')) {
                              showNotification('Bạn chưa có Bằng lái xe máy! Hãy học trong Thư viện.');
                              return;
                            }
                          }
                          if (idx === 5) {
                            if (!life.assets.some(a => a.type === 'Vehicle_Car')) {
                              showNotification('Bạn cần sở hữu Ô tô trước!');
                              return;
                            }
                            if (!life.skills.includes('driving_b2')) {
                              showNotification('Bạn chưa có Bằng lái ô tô! Hãy học khóa B1/B2 trong Thư viện.');
                              return;
                            }
                          }
                          setLifestyleLevel('transport', idx);
                        }}
                        className={`w-full p-3 rounded-xl text-left text-[10px] font-bold transition-all flex flex-col justify-between items-start gap-1 ${life.lifestyle.transportLevel === idx
                            ? 'bg-emerald-500 text-black shadow-lg scale-[1.02]'
                            : 'bg-white/5 text-slate-400 hover:bg-white/10'
                          }`}
                      >
                        <div className="flex w-full justify-between items-center">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[11px] font-black">{lvl.name}</span>
                          </div>
                          <span className={`${life.lifestyle.transportLevel === idx ? 'text-black/60' : 'text-slate-600'} font-mono`}>
                            {lvl.cost.toLocaleString()}đ/n
                          </span>
                        </div>
                        {lvl.buffDesc && (
                          <span className={`text-[9px] ${life.lifestyle.transportLevel === idx ? 'text-black/80 font-black' : 'text-emerald-500'}`}>
                            {lvl.buffDesc}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Food Lifestyle */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl">
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className="w-8 h-8 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                      <Pizza className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black text-white uppercase tracking-wider">Ăn uống</span>
                  </div>
                  <div className="space-y-2">
                    {(FOOD_LEVELS as FoodLevel[]).map((lvl, idx) => {
                      const canChoice = lvl.availability === 'always' ||
                        (lvl.availability === 'family_only' && !life.lifestyle.hasBeenKickedOut) ||
                        (lvl.availability === 'independent_only' && life.lifestyle.hasBeenKickedOut);
                      return (
                        <button
                          key={lvl.name}
                          onClick={() => canChoice && setLifestyleLevel('food', idx)}
                          disabled={!canChoice}
                          className={`w-full p-3 rounded-xl text-left text-[10px] font-bold transition-all flex flex-col justify-between items-start gap-1 ${life.lifestyle.foodLevel === idx
                              ? 'bg-orange-500 text-black shadow-lg scale-[1.02]'
                              : canChoice ? 'bg-white/5 text-slate-400 hover:bg-white/10' : 'bg-white/2 text-slate-800 cursor-not-allowed opacity-30'
                            }`}
                        >
                          <div className="flex w-full justify-between items-center">
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[11px] font-black">{lvl.name}</span>
                            </div>
                            <span className={`${life.lifestyle.foodLevel === idx ? 'text-black/60' : 'text-slate-600'} font-mono`}>
                              {lvl.cost.toLocaleString()}đ/n
                            </span>
                          </div>
                          {lvl.buffDesc && (
                            <span className={`text-[9px] ${life.lifestyle.foodLevel === idx ? 'text-black/80 font-black' : 'text-orange-500'}`}>
                              {lvl.buffDesc}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Rent Lifestyle */}
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl">
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                      <Home className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black text-white uppercase tracking-wider">Cư trú</span>
                  </div>
                  <div className="space-y-2">
                    {(RENT_LEVELS as RentLevel[]).map((lvl, idx) => {
                      const hasHouse = life.assets.some(a => a.type === 'House');
                      const canChoice = lvl.availability === 'always' ||
                        (lvl.availability === 'family_only' && !life.lifestyle.hasBeenKickedOut) ||
                        (lvl.availability === 'independent_only' && life.lifestyle.hasBeenKickedOut);
                      return (
                        <button
                          key={lvl.name}
                          onClick={() => !hasHouse && canChoice && setLifestyleLevel('rent', idx)}
                          disabled={hasHouse || !canChoice}
                          className={`w-full p-3 rounded-xl text-left text-[10px] font-bold transition-all flex flex-col justify-between items-start gap-1 ${(life.lifestyle.rentLevel === idx && !hasHouse)
                              ? 'bg-blue-500 text-white shadow-lg scale-[1.02]'
                              : (hasHouse || !canChoice) ? 'bg-white/2 text-slate-800 cursor-not-allowed opacity-30' : 'bg-white/5 text-slate-400 hover:bg-white/10'
                            }`}
                        >
                          <div className="flex w-full justify-between items-center">
                            <div className="flex flex-col gap-0.5">
                              <span className={`text-[11px] font-black ${hasHouse && idx === 0 ? 'text-emerald-400' : ''}`}>
                                {hasHouse && idx === 0 ? '🏠 DINH THỰ CÁ NHÂN' : lvl.name}
                              </span>
                            </div>
                            <span className={`${(life.lifestyle.rentLevel === idx || (hasHouse && idx === 0)) ? 'text-white' : 'text-slate-600'} font-mono`}>
                              {hasHouse && idx === 0 ? 'MIỄN PHÍ' : `${lvl.cost.toLocaleString()}đ/n`}
                            </span>
                          </div>
                          {lvl.buffDesc && !hasHouse && (
                            <span className={`text-[9px] ${(life.lifestyle.rentLevel === idx && !hasHouse) ? 'text-blue-100 font-black' : 'text-blue-500'}`}>
                              {lvl.buffDesc}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Assets Market */}
      <div className="space-y-4">
        <button
          onClick={() => setExpandedAssetsSection(expandedAssetsSection === 'market' ? 'none' : 'market')}
          className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex items-center justify-between group ${expandedAssetsSection === 'market' ? 'bg-blue-500/10 border-blue-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60 transition-all'}`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${expandedAssetsSection === 'market' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'bg-white/5 text-slate-500'}`}>
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Thị trường Tài sản</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Nâng cấp Trang phục, Xe & Nhà</p>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedAssetsSection === 'market' ? 'bg-blue-500/20 text-blue-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence>
          {expandedAssetsSection === 'market' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-8 pt-2 pb-6">
                <div className="flex gap-2 p-1.5 bg-white/[0.02] backdrop-blur-md border border-white/5 rounded-3xl w-full sm:w-fit shadow-lg">
                  {( [
                    { id: 'Apparel', label: 'Trang phục', icon: Shirt },
                    { id: 'Vehicle', label: 'Phương tiện', icon: CarIcon },
                    { id: 'House', label: 'Nhà đất', icon: Building2 },
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setMarketTab(tab.id)}
                      className={`flex-1 sm:flex-none flex items-center justify-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 rounded-2xl text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all ${
                        marketTab === tab.id
                          ? 'bg-white text-black shadow-lg shadow-white/10'
                          : 'text-slate-500 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <tab.icon className={`w-4 h-4 ${marketTab === tab.id ? 'text-black' : 'text-slate-500'}`} />
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ASSETS_MARKET.filter(asset => {
                    if (marketTab === 'Apparel') return asset.type.startsWith('Apparel_');
                    if (marketTab === 'Vehicle') return asset.type.startsWith('Vehicle_');
                    return asset.type === 'House';
                  })
                  .sort((a, b) => {
                    const isOwnedA = life.assets.some(asset => asset.id === a.id);
                    const isOwnedB = life.assets.some(asset => asset.id === b.id);
                    if (isOwnedA && !isOwnedB) return 1;
                    if (!isOwnedA && isOwnedB) return -1;
                    return a.price - b.price;
                  })
                  .map((asset, i) => {
                    const isOwned = life.assets.some(a => a.id === asset.id);
                    const canAfford = life.money >= asset.price;
                    
                    return (
                      <motion.div
                        key={asset.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`group relative flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all duration-500 ${
                          isOwned 
                            ? 'bg-emerald-500/[0.02] backdrop-blur-md border-emerald-500/20' 
                            : 'bg-white/[0.03] backdrop-blur-md border-white/5 hover:border-white/20 hover:bg-white/[0.05]'
                        } shadow-xl hover:shadow-2xl transition-all`}
                      >
                        {isOwned && (
                          <div className="absolute top-4 right-4 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
                            <Check className="w-3 h-3 text-emerald-500" />
                            <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Đã sở hữu</span>
                          </div>
                        )}

                        <div className="flex items-start gap-4 sm:gap-5 mb-8">
                          <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-500 ${
                            asset.type.startsWith('Apparel_') ? 'bg-purple-500/10 text-purple-400' :
                            asset.type.startsWith('Vehicle_') ? 'bg-emerald-500/10 text-emerald-400' :
                            'bg-blue-500/10 text-blue-400'
                          }`}>
                            {asset.type.startsWith('Apparel_') && <Shirt className="w-6 h-6 sm:w-8 sm:h-8" />}
                            {asset.type === 'Vehicle_Bicycle' && <CarIcon className="w-6 h-6 sm:w-8 sm:h-8" />}
                            {asset.type === 'Vehicle_Motorbike' && <CarIcon className="w-6 h-6 sm:w-8 sm:h-8" />}
                            {asset.type === 'Vehicle_Truck' && <Truck className="w-6 h-6 sm:w-8 sm:h-8" />}
                            {asset.type === 'Vehicle_Car' && <CarIcon className="w-6 h-6 sm:w-8 sm:h-8" />}
                            {asset.type === 'House' && <Home className="w-6 h-6 sm:w-8 sm:h-8" />}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-base sm:text-lg font-black text-white tracking-tight leading-tight group-hover:text-blue-400 transition-colors">{asset.name}</h4>
                            <div className="text-emerald-400 font-mono font-bold text-sm mt-1">
                              {(asset.price / 1000000) >= 1 ? `${(asset.price / 1000000).toLocaleString()}M` : `${(asset.price / 1000).toLocaleString()}K`}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4 mb-8 flex-1">
                          <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                            <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Ưu điểm & Lợi ích</div>
                            <div className="text-[11px] text-slate-400 leading-relaxed font-medium">
                              {asset.type === 'Apparel_Basic' && "Trang phục hàng ngày."}
                              {asset.type === 'Apparel_Worker' && "Phù hợp lao động chân tay."}
                              {asset.type === 'Apparel_Office' && "Chuyên dụng cho văn phòng."}
                              {asset.type === 'Apparel_Formal' && "Yêu cầu cho Quản lý cao cấp."}
                              {asset.type === 'Vehicle_Bicycle' && "Cải thiện sức khỏe, +1 việc."}
                              {asset.type === 'Vehicle_Motorbike' && "Tăng độ cơ động, +2 việc."}
                              {asset.type === 'Vehicle_Truck' && "Mở khóa việc Vận tải, +3 việc."}
                              {asset.type === 'Vehicle_Car' && "Khẳng định đẳng cấp, +4 việc."}
                              {asset.type === 'House' && "Không còn lo tiền thuê nhà."}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => buyAsset(asset)}
                          disabled={isOwned || !canAfford}
                          className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                            isOwned 
                              ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                              : canAfford
                                ? 'bg-white text-black hover:bg-blue-500 hover:text-white shadow-xl active:scale-95'
                                : 'bg-white/5 text-slate-700 cursor-not-allowed border border-white/5'
                          }`}
                        >
                          {isOwned ? 'ĐANG SỞ HỮU' : canAfford ? 'MUA NGAY' : `THIẾU ${(asset.price - life.money).toLocaleString()}đ`}
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Inventory */}
      <div className="space-y-4">
        <button
          onClick={() => setExpandedAssetsSection(expandedAssetsSection === 'inventory' ? 'none' : 'inventory')}
          className={`w-full p-4 sm:p-6 rounded-2xl sm:rounded-[32px] border transition-all flex items-center justify-between group ${expandedAssetsSection === 'inventory' ? 'bg-orange-500/10 border-orange-500/30 backdrop-blur-md' : 'bg-zinc-900/40 backdrop-blur-xl border-white/5 hover:border-white/20 hover:bg-zinc-900/60 transition-all'}`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all ${expandedAssetsSection === 'inventory' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-white/5 text-slate-500'}`}>
              <Package className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Kho đồ cá nhân</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Quản lý và thanh lý tài sản</p>
            </div>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedAssetsSection === 'inventory' ? 'bg-orange-500/20 text-orange-400 rotate-180' : 'bg-white/5 text-slate-700'}`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence>
          {expandedAssetsSection === 'inventory' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-6 pt-2 pb-6">
                {life.assets.length === 0 ? (
                  <div className="text-center py-10 bg-white/[0.03] backdrop-blur-md border border-white/5 rounded-3xl shadow-xl">
                    <Package className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <h4 className="text-slate-400 font-bold">Kho đồ trống</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Hãy mua sắm tại Thị trường Tài sản hoặc Tiệm sách</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {life.assets.map((asset, idx) => (
                      <div key={idx} className="p-4 sm:p-5 bg-white/[0.03] backdrop-blur-md border border-white/5 rounded-2xl sm:rounded-3xl flex flex-col gap-4 shadow-lg hover:bg-white/[0.05] transition-all">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                            asset.type.startsWith('Book') ? 'bg-indigo-500/10 text-indigo-400' :
                            asset.type.startsWith('Apparel') ? 'bg-purple-500/10 text-purple-400' :
                            asset.type.startsWith('Vehicle') ? 'bg-emerald-500/10 text-emerald-400' :
                            asset.type === 'House' ? 'bg-blue-500/10 text-blue-400' : 'bg-orange-500/10 text-orange-400'
                          }`}>
                            {asset.type.startsWith('Book') && <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />}
                            {asset.type.startsWith('Apparel') && <Shirt className="w-5 h-5 sm:w-6 sm:h-6" />}
                            {asset.type.startsWith('Vehicle') && <CarIcon className="w-5 h-5 sm:w-6 sm:h-6" />}
                            {asset.type === 'House' && <Home className="w-5 h-5 sm:w-6 sm:h-6" />}
                            {!asset.type.startsWith('Book') && !asset.type.startsWith('Apparel') && !asset.type.startsWith('Vehicle') && asset.type !== 'House' && <Package className="w-5 h-5 sm:w-6 sm:h-6" />}
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-white">{asset.name}</h4>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                              {asset.type.startsWith('Book') ? 'Sách' : asset.type.startsWith('Apparel') ? 'Trang phục' : asset.type.startsWith('Vehicle') ? 'Phương tiện' : asset.type === 'House' ? 'Bất động sản' : 'Vật phẩm'}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 mt-auto pt-2 border-t border-white/5">
                          {asset.type.startsWith('Book') && (
                            <button
                              onClick={() => readBook(idx.toString())}
                              className="flex-1 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors"
                            >
                              Đọc sách
                            </button>
                          )}
                          <button
                            onClick={() => sellAsset(idx.toString())}
                            className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-orange-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Wallet className="w-3.5 h-3.5" />
                            Bán ({(asset.price * 0.7).toLocaleString()}đ)
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default AssetsTab;
