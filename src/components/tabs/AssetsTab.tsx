import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wallet, Package, Coins, Zap, ArrowUpDown, Car as CarIcon,
  Pizza, Home, Shirt, ShoppingBag, Truck, Check, BookOpen, ArrowLeft,
  TrendingUp, TrendingDown, Landmark, AlertTriangle
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import {
  TRANSPORT_LEVELS, FOOD_LEVELS, RENT_LEVELS, ASSETS_MARKET, READ_BOOK_ENERGY_COST
} from '../../constants';
import { FoodLevel, RentLevel, TransportLevel } from '../../types';

const AssetsTab: React.FC = () => {
  const {
    life, netWorth, expandedAssetsSection, setExpandedAssetsSection,
    marketTab, setMarketTab, buyAsset, sellAsset, readBook,
    setLifestyleLevel, showNotification,
    depositSavings, withdrawSavings, buyStock, sellStock
  } = useGame();

  const [inventoryTab, setInventoryTab] = useState<'Book' | 'Apparel' | 'Vehicle'>('Book');
  const [savingsAmount, setSavingsAmount] = useState<string>('');
  const [stockTradeQty, setStockTradeQty] = useState<Record<string, string>>({
    TECH: '',
    AGRI: '',
    PROP: ''
  });
  const isHospitalized = !!life.hospitalizedUntil && life.time < life.hospitalizedUntil;
  const nonRealEstateAssets = life.assets.filter(asset => asset.type !== 'House');
  const assetsEstimatedValue = nonRealEstateAssets.reduce((acc, asset) => acc + asset.price, 0);
  const hasHouse = life.assets.some(asset => asset.type === 'House');

  const [lifestyleSubTab, setLifestyleSubTab] = useState<'transport' | 'food' | 'rent'>('transport');

  const renderLifestylePanel = () => (
    <div className="space-y-4">
      {/* Sub-Category segment tabs */}
      <div className="flex gap-1.5 p-1 bg-white/[0.02] border border-white/5 rounded-2xl w-full">
        {([
          { id: 'transport', label: 'Di chuyển', icon: CarIcon },
          { id: 'food', label: 'Ăn uống', icon: Pizza },
          { id: 'rent', label: 'Chỗ ở', icon: Home }
        ] as const).map(tab => {
          const TabIcon = tab.icon;
          const isSelected = lifestyleSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setLifestyleSubTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                isSelected ? 'bg-white text-black shadow-md' : 'text-slate-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <TabIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-black' : 'text-slate-500'}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {lifestyleSubTab === 'transport' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-1 px-1">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <CarIcon className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider">Phương tiện di chuyển</h3>
          </div>
          <div className="space-y-2">
            {(TRANSPORT_LEVELS as TransportLevel[]).map((lvl, idx) => {
              const isActive = life.lifestyle.transportLevel === idx;
              let reqMessage = '';

              if (idx === 3 && !life.assets.some(asset => asset.type === 'Vehicle_Bicycle')) {
                reqMessage = 'Yêu cầu: Sở hữu Xe đạp';
              } else if (idx === 4) {
                const hasBike = life.assets.some(asset => asset.type === 'Vehicle_Motorbike');
                const hasLicense = life.skills.includes('driving_a1');
                if (!hasBike && !hasLicense) reqMessage = 'Yêu cầu: Có Xe máy & Bằng A1';
                else if (!hasBike) reqMessage = 'Yêu cầu: Có Xe máy';
                else if (!hasLicense) reqMessage = 'Yêu cầu: Có Bằng lái A1';
              } else if (idx === 5) {
                const hasCar = life.assets.some(asset => asset.type === 'Vehicle_Car');
                const hasLicense = life.skills.includes('driving_b2');
                if (!hasCar && !hasLicense) reqMessage = 'Yêu cầu: Có Ô tô & Bằng B2';
                else if (!hasCar) reqMessage = 'Yêu cầu: Có Ô tô';
                else if (!hasLicense) reqMessage = 'Yêu cầu: Có Bằng lái B2';
              }

              const transportPhotos = [
                'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=600&q=92', // Đi bộ
                'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=92', // Xe buýt
                'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=92', // Xe ôm / Grab
                'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=92', // Xe đạp
                'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=92', // Xe máy
                'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=92', // Ô tô
              ];

              return (
                <button
                  key={lvl.name}
                  onClick={() => {
                    if (reqMessage) {
                      showNotification(reqMessage);
                      return;
                    }
                    setLifestyleLevel('transport', idx);
                  }}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between active:scale-[0.99] relative overflow-hidden group ${
                    isActive
                      ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-lg shadow-emerald-500/5'
                      : reqMessage
                        ? 'bg-zinc-950/20 border-white/5 text-slate-500 opacity-60 cursor-not-allowed'
                        : 'bg-white/[0.03] border-white/5 text-slate-300 hover:bg-white/[0.06] hover:border-white/10'
                  }`}
                >
                  {/* Background Photo */}
                  <div className="absolute inset-0 z-0 pointer-events-none">
                    <img
                      src={transportPhotos[idx]}
                      alt=""
                      className={`w-full h-full object-cover ${isActive ? 'opacity-[0.45]' : 'opacity-[0.20]'} group-hover:scale-105 transition-transform duration-700 ease-out`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/65 to-transparent" />
                  </div>

                  <div className="flex-1 min-w-0 pr-4 relative z-10">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-shadow-premium">{lvl.name}</span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 text-[8px] font-black uppercase tracking-wider text-shadow-subtle">
                          Đang chọn
                        </span>
                      )}
                    </div>
                    {lvl.buffDesc && <div className={`text-xs mt-1 font-medium text-shadow-subtle ${isActive ? 'text-emerald-300 font-bold' : 'text-slate-400'}`}>{lvl.buffDesc}</div>}
                    {reqMessage && <div className="text-[10px] text-red-400/90 font-bold mt-1 text-shadow-subtle">{reqMessage}</div>}
                  </div>
                  <div className="text-right shrink-0 relative z-10">
                    <div className="text-xs font-mono font-bold text-white text-shadow-premium">{lvl.cost.toLocaleString()}đ</div>
                    <div className="text-[9px] text-slate-300 uppercase font-black tracking-widest mt-0.5 text-shadow-subtle">Mỗi ngày</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {lifestyleSubTab === 'food' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-1 px-1">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
              <Pizza className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider">Chế độ ăn uống</h3>
          </div>
          <div className="space-y-2">
            {(FOOD_LEVELS as FoodLevel[]).map((lvl, idx) => {
              const isActive = life.lifestyle.foodLevel === idx;
              let canChoose = lvl.availability === 'always' ||
                (lvl.availability === 'family_only' && !life.lifestyle.hasBeenKickedOut) ||
                (lvl.availability === 'independent_only' && life.lifestyle.hasBeenKickedOut);
              
              let reqMessage = !canChoose
                ? lvl.availability === 'family_only'
                  ? 'Chỉ dùng khi ở cùng gia đình'
                  : 'Chỉ dùng khi tự lập/ra ở riêng'
                : '';

              if (canChoose) {
                if (idx === 4 && !life.assets.some(a => a.type === 'Apparel_Formal')) {
                  canChoose = false;
                  reqMessage = 'Yêu cầu: Sở hữu Âu phục';
                } else if (idx === 5 && !life.assets.some(a => a.type === 'House')) {
                  canChoose = false;
                  reqMessage = 'Yêu cầu: Sở hữu Nhà riêng';
                }
              }

              const foodPhotos = [
                'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=600&q=92', // Ăn cùng gia đình
                'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=92', // Mì gói cầm hơi
                'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=92', // Cơm bình dân
                'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=92', // Cơm văn phòng
                'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=92', // Nhà hàng sang trọng
                'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=92', // Đầu bếp riêng
              ];

              return (
                <button
                  key={lvl.name}
                  disabled={!canChoose}
                  onClick={() => setLifestyleLevel('food', idx)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between active:scale-[0.99] relative overflow-hidden group ${
                    isActive
                      ? 'bg-orange-500/10 border-orange-500 text-white shadow-lg shadow-orange-500/5'
                      : !canChoose
                        ? 'bg-zinc-950/20 border-white/5 text-slate-500 opacity-40 cursor-not-allowed'
                        : 'bg-white/[0.03] border-white/5 text-slate-300 hover:bg-white/[0.06] hover:border-white/10'
                  }`}
                >
                  {/* Background Photo */}
                  <div className="absolute inset-0 z-0 pointer-events-none">
                    <img
                      src={foodPhotos[idx]}
                      alt=""
                      className={`w-full h-full object-cover ${isActive ? 'opacity-[0.45]' : 'opacity-[0.20]'} group-hover:scale-105 transition-transform duration-700 ease-out`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/65 to-transparent" />
                  </div>

                  <div className="flex-1 min-w-0 pr-4 relative z-10">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-shadow-premium">{lvl.name}</span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-orange-500/30 text-orange-300 text-[8px] font-black uppercase tracking-wider text-shadow-subtle">
                          Đang ăn
                        </span>
                      )}
                    </div>
                    {lvl.buffDesc && <div className={`text-xs mt-1 font-medium text-shadow-subtle ${isActive ? 'text-orange-300 font-bold' : 'text-slate-400'}`}>{lvl.buffDesc}</div>}
                    {reqMessage && <div className="text-[10px] text-red-400/90 font-bold mt-1 text-shadow-subtle">{reqMessage}</div>}
                  </div>
                  <div className="text-right shrink-0 relative z-10">
                    <div className="text-xs font-mono font-bold text-white text-shadow-premium">{lvl.cost.toLocaleString()}đ</div>
                    <div className="text-[9px] text-slate-300 uppercase font-black tracking-widest mt-0.5 text-shadow-subtle">Mỗi ngày</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {lifestyleSubTab === 'rent' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-1 px-1">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Home className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-black text-white uppercase tracking-wider">Chỗ ở cư trú</h3>
          </div>
          <div className="space-y-2">
            {(RENT_LEVELS as RentLevel[]).map((lvl, idx) => {
              const isActive = hasHouse ? idx === 0 : life.lifestyle.rentLevel === idx;
              const canChoose = lvl.availability === 'always' ||
                (lvl.availability === 'family_only' && !life.lifestyle.hasBeenKickedOut) ||
                (lvl.availability === 'independent_only' && life.lifestyle.hasBeenKickedOut);
              const displayName = hasHouse && idx === 0 ? 'Nhà riêng sở hữu' : lvl.name;
              const displayCost = hasHouse && idx === 0 ? 'Miễn phí' : `${lvl.cost.toLocaleString()}đ`;
              const displayBuff = hasHouse && idx === 0 ? 'Bạn đã sở hữu BĐS, không mất tiền thuê sinh hoạt.' : lvl.buffDesc;
              let reqMessage = '';
              if (hasHouse && idx > 0) reqMessage = 'Bạn đã có nhà riêng, không cần thuê nhà';
              else if (!canChoose) reqMessage = lvl.availability === 'family_only' ? 'Chỉ dùng khi ở cùng gia đình' : 'Chỉ dùng khi tự lập/ra ở riêng';
              const isDisabled = hasHouse || !canChoose;

              const rentPhotos = [
                'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=92', // Ở với phụ huynh
                'https://images.unsplash.com/photo-1536768139911-e290a590027b?auto=format&fit=crop&w=600&q=92', // Gầm cầu
                'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=92', // Ký túc xá
                'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=92', // Phòng trọ
                'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=92', // Căn hộ chung cư
                'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=92', // Căn hộ cao cấp
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=92', // Penthouse
              ];

              return (
                <button
                  key={lvl.name}
                  disabled={isDisabled}
                  onClick={() => setLifestyleLevel('rent', idx)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between active:scale-[0.99] relative overflow-hidden group ${
                    isActive
                      ? 'bg-blue-500/10 border-blue-500 text-white shadow-lg shadow-blue-500/5'
                      : isDisabled
                        ? 'bg-zinc-950/20 border-white/5 text-slate-500 opacity-40 cursor-not-allowed'
                        : 'bg-white/[0.03] border-white/5 text-slate-300 hover:bg-white/[0.06] hover:border-white/10'
                  }`}
                >
                  {/* Background Photo */}
                  <div className="absolute inset-0 z-0 pointer-events-none">
                    <img
                      src={rentPhotos[idx]}
                      alt=""
                      className={`w-full h-full object-cover ${isActive ? 'opacity-[0.45]' : 'opacity-[0.20]'} group-hover:scale-105 transition-transform duration-700 ease-out`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/65 to-transparent" />
                  </div>

                  <div className="flex-1 min-w-0 pr-4 relative z-10">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-shadow-premium">{displayName}</span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-300 text-[8px] font-black uppercase tracking-wider text-shadow-subtle">
                          Đang cư trú
                        </span>
                      )}
                    </div>
                    {displayBuff && <div className={`text-xs mt-1 font-medium text-shadow-subtle ${isActive ? 'text-blue-300 font-bold' : 'text-slate-400'}`}>{displayBuff}</div>}
                    {reqMessage && <div className="text-[10px] text-red-400/90 font-bold mt-1 text-shadow-subtle">{reqMessage}</div>}
                  </div>
                  <div className="text-right shrink-0 relative z-10">
                    <div className="text-xs font-mono font-bold text-white text-shadow-premium">{displayCost}</div>
                    <div className="text-[9px] text-slate-300 uppercase font-black tracking-widest mt-0.5 text-shadow-subtle">
                      {hasHouse && idx === 0 ? 'Phí bảo trì 0đ' : 'Mỗi ngày'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const renderMarketPanel = () => {
    const filteredAssets = ASSETS_MARKET.filter(asset => {
      if (marketTab === 'Apparel') return asset.type.startsWith('Apparel_');
      return asset.type.startsWith('Vehicle_');
    }).sort((a, b) => {
      const isOwnedA = life.assets.some(asset => asset.id === a.id);
      const isOwnedB = life.assets.some(asset => asset.id === b.id);
      if (isOwnedA && !isOwnedB) return 1;
      if (!isOwnedA && isOwnedB) return -1;
      return a.price - b.price;
    });

    return (
      <div className="space-y-4">
        <div className="flex gap-1.5 p-1 bg-white/[0.02] border border-white/5 rounded-2xl w-full">
          {([
            { id: 'Apparel', label: 'Trang phục', icon: Shirt },
            { id: 'Vehicle', label: 'Phương tiện', icon: CarIcon },
          ] as const).map(tab => {
            const TabIcon = tab.icon;
            const isSelected = marketTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMarketTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                  isSelected ? 'bg-white text-black shadow-md' : 'text-slate-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <TabIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-black' : 'text-slate-500'}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {filteredAssets.map(asset => {
            const isOwned = life.assets.some(item => item.id === asset.id);
            const canAfford = life.money >= asset.price;
            let benefitsText = '';
            if (asset.type === 'Apparel_Basic') benefitsText = 'Trang phục hàng ngày.';
            else if (asset.type === 'Apparel_Worker') benefitsText = 'Phù hợp lao động chân tay.';
            else if (asset.type === 'Apparel_Office') benefitsText = 'Chuyên dụng cho văn phòng.';
            else if (asset.type === 'Apparel_Formal') benefitsText = 'Yêu cầu cho Quản lý cao cấp.';
            else if (asset.type === 'Vehicle_Bicycle') benefitsText = 'Cải thiện sức khỏe, +1 việc làm.';
            else if (asset.type === 'Vehicle_Motorbike') benefitsText = 'Độ cơ động cao, +2 việc làm.';
            else if (asset.type === 'Vehicle_Truck') benefitsText = 'Mở khóa việc Vận tải, +3 việc làm.';
            else if (asset.type === 'Vehicle_Car') benefitsText = 'Khẳng định đẳng cấp, +4 việc làm.';

            const formattedPrice = asset.price >= 1000000
              ? `${(asset.price / 1000000).toLocaleString(undefined, { maximumFractionDigits: 1 })}Mđ`
              : `${(asset.price / 1000).toLocaleString()}Kđ`;

            return (
              <div
                key={asset.id}
                className={`relative flex flex-col p-3 rounded-xl border transition-all ${
                  isOwned ? 'bg-emerald-500/[0.02] border-emerald-500/20 opacity-90' : 'bg-white/[0.03] border-white/5 hover:border-white/10'
                }`}
              >
                {isOwned && (
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-md flex items-center gap-0.5">
                    <Check className="w-2.5 h-2.5 text-emerald-500" />
                    <span className="text-[7px] font-black text-emerald-500 uppercase">Đã có</span>
                  </div>
                )}

                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    asset.type.startsWith('Apparel_') ? 'bg-purple-500/10 text-purple-400' : 'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    {asset.type.startsWith('Apparel_') && <Shirt className="w-5 h-5" />}
                    {asset.type === 'Vehicle_Bicycle' && <CarIcon className="w-5 h-5" />}
                    {asset.type === 'Vehicle_Motorbike' && <CarIcon className="w-5 h-5" />}
                    {asset.type === 'Vehicle_Truck' && <Truck className="w-5 h-5" />}
                    {asset.type === 'Vehicle_Car' && <CarIcon className="w-5 h-5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-white truncate leading-tight">{asset.name}</h4>
                    <div className="text-emerald-400 font-mono font-bold text-xs mt-0.5">{formattedPrice}</div>
                  </div>
                </div>

                <div className="p-2 bg-black/20 rounded-lg border border-white/5 mb-2.5 flex-1 text-[10px] text-slate-400 font-medium">
                  {benefitsText}
                </div>

                <button
                  disabled={isOwned || !canAfford}
                  onClick={() => buyAsset(asset)}
                  className={`w-full py-2 rounded-lg font-black text-[9px] uppercase tracking-wider transition-all ${
                    isOwned
                      ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/15'
                      : canAfford
                        ? 'bg-white text-black hover:bg-blue-500 hover:text-white shadow-md active:scale-95'
                        : 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5'
                  }`}
                >
                  {isOwned ? 'SỞ HỮU' : canAfford ? 'MUA' : `THIẾU ${(asset.price - life.money).toLocaleString()}đ`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderInventoryPanel = () => {
    const itemsWithIndex = life.assets.map((asset, idx) => ({ asset, idx }));
    const books = itemsWithIndex.filter(item => item.asset.type.startsWith('Book'));
    const apparel = itemsWithIndex.filter(item => item.asset.type.startsWith('Apparel'));
    const vehicles = itemsWithIndex.filter(item => item.asset.type.startsWith('Vehicle'));
    const currentTabItems = inventoryTab === 'Book' ? books : inventoryTab === 'Apparel' ? apparel : vehicles;
    const currentTabLabel = inventoryTab === 'Book' ? 'Sách học tập' : inventoryTab === 'Apparel' ? 'Trang phục' : 'Phương tiện';
    const hasActiveReading = books.some(item => item.asset.isReading);
    const tabIcons = { Book: BookOpen, Apparel: Shirt, Vehicle: CarIcon };

    return (
      <div className="space-y-4">
        <div className="flex gap-1 p-0.5 bg-white/[0.02] border border-white/5 rounded-2xl w-full justify-between">
          {([
            { id: 'Book', label: 'Sách', count: books.length },
            { id: 'Apparel', label: 'Mặc', count: apparel.length },
            { id: 'Vehicle', label: 'Xe cộ', count: vehicles.length },
          ] as const).map(tab => {
            const IconComponent = tabIcons[tab.id];
            const isSelected = inventoryTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setInventoryTab(tab.id)}
                className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all relative ${
                  isSelected ? 'bg-white text-black shadow-md' : 'text-slate-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <IconComponent className={`w-3.5 h-3.5 mb-0.5 ${isSelected ? 'text-black' : 'text-slate-500'}`} />
                <div className="flex items-center gap-1">
                  <span>{tab.label}</span>
                  {tab.count > 0 && (
                    <span className={`px-1 py-0.25 text-[7px] font-black rounded ${isSelected ? 'bg-black/10 text-black' : 'bg-white/10 text-slate-400'}`}>
                      {tab.count}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          {currentTabItems.length === 0 ? (
            <div className="text-center py-10 bg-white/[0.02] border border-white/5 rounded-xl shadow-md">
              <Package className="w-8 h-8 text-slate-700 mx-auto mb-2" />
              <h4 className="text-slate-500 font-bold text-xs">Kho đồ trống</h4>
              <p className="text-[10px] text-slate-500 mt-1">
                {inventoryTab === 'Book' && 'Hãy vào Nhà sách trong tab Học tập để mua sách.'}
                {inventoryTab === 'Apparel' && 'Hãy mua trang phục từ Thị trường tài sản.'}
                {inventoryTab === 'Vehicle' && 'Hãy mua phương tiện từ Thị trường tài sản.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {currentTabItems.map(({ asset, idx }) => {
                const isReading = !!asset.isReading;
                const hasReadEnergy = life.energy >= READ_BOOK_ENERGY_COST;
                const isBookBlocked = inventoryTab === 'Book' && hasActiveReading && !isReading;
                const readingProgress = isReading
                  ? Math.min(100, Math.max(0, Math.round(((asset.readingProgress || 0) / (asset.duration || 7)) * 100)))
                  : 0;

                return (
                  <div
                    key={idx}
                    className={`p-3 border rounded-xl flex flex-col justify-between gap-2 shadow transition-all min-h-[110px] ${
                      isReading ? 'bg-indigo-500/[0.06] border-indigo-500/25' : 'bg-white/[0.03] border-white/5 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex gap-2 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        inventoryTab === 'Book' ? 'bg-indigo-500/10 text-indigo-400' :
                        inventoryTab === 'Apparel' ? 'bg-purple-500/10 text-purple-400' :
                        'bg-emerald-500/10 text-emerald-400'
                      }`}>
                        {inventoryTab === 'Book' && <BookOpen className="w-4 h-4" />}
                        {inventoryTab === 'Apparel' && <Shirt className="w-4 h-4" />}
                        {inventoryTab === 'Vehicle' && <CarIcon className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 flex-wrap">
                          <h4 className="text-[10px] font-bold text-white leading-tight truncate max-w-[80px]" title={asset.name}>{asset.name}</h4>
                          {isReading && (
                            <span className="px-1 py-0.25 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-[6px] font-black uppercase tracking-wider shrink-0">
                              Đọc
                            </span>
                          )}
                        </div>
                        <p className="text-[7px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
                          {isReading ? `${readingProgress}%` : currentTabLabel}
                        </p>
                      </div>
                    </div>

                    {isReading && (
                      <div className="space-y-0.5">
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${readingProgress}%` }} />
                        </div>
                        <div className="text-[7px] text-indigo-400/70 font-medium text-right">
                          {Math.floor(asset.readingProgress || 0)}/{asset.duration || 7} ngày
                        </div>
                      </div>
                    )}

                    <div className="flex flex-col gap-1 pt-1.5 border-t border-white/5">
                      {inventoryTab === 'Book' && (
                        <button
                          onClick={() => readBook(idx.toString())}
                          disabled={isHospitalized || isReading || isBookBlocked}
                          className={`w-full py-2 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all min-h-[40px] ${
                            isHospitalized || isReading || isBookBlocked || !hasReadEnergy
                              ? 'bg-white/5 text-slate-600 cursor-not-allowed'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95'
                          }`}
                        >
                          {isHospitalized ? 'Điều trị' : isReading ? 'Đang đọc' : isBookBlocked ? 'Bận' : !hasReadEnergy ? 'Mệt' : 'Đọc sách'}
                        </button>
                      )}
                      <button
                        onClick={() => sellAsset(idx.toString())}
                        disabled={isReading}
                        className={`w-full py-2 border border-white/5 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-0.5 min-h-[40px] ${
                          isReading
                            ? 'bg-white/5 text-slate-600 cursor-not-allowed'
                            : 'bg-zinc-850 hover:bg-red-500/20 hover:text-red-400 text-orange-400 active:scale-95'
                        }`}
                      >
                        <Wallet className="w-2.5 h-2.5 shrink-0" />
                        Bán ({(asset.price * 0.7).toLocaleString()}đ)
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderInvestmentPanel = () => {
    const tickers = ['TECH', 'AGRI', 'PROP'] as const;
    const tickerNames = {
      TECH: { name: 'Công nghệ cao (TECH)', desc: 'Rủi ro cao, biến động mạnh (-15% đến +20%)' },
      AGRI: { name: 'Nông nghiệp sạch (AGRI)', desc: 'An toàn, biến động nhẹ (-3% đến +5%)' },
      PROP: { name: 'Địa ốc Bán lẻ (PROP)', desc: 'Trung bình, tăng trưởng bền vững (-8% đến +12%)' }
    };

    return (
      <div className="space-y-6">
        {/* BANK SAVINGS SECTION */}
        <div className="bg-zinc-900/40 border border-white/5 p-4 rounded-xl space-y-4 relative overflow-hidden group">
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-30 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
          </div>

          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shadow shadow-indigo-500/10">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-wider text-shadow-premium">Tiết kiệm ngân hàng</h3>
              <p className="text-[9px] text-slate-300 mt-0.5 text-shadow-subtle">Kỳ hạn 30 ngày • Lãi suất 0.5% / chu kỳ (6%/năm)</p>
            </div>
            {(life.savingsBalance || 0) > 0 && (
              <div className="ml-auto px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[9px] font-bold text-indigo-400">
                Gửi {life.savingsDuration || 0} ngày liên tục
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 bg-zinc-950/40 p-3 rounded-lg border border-white/5">
            <div>
              <div className="text-[8px] font-black text-slate-500 uppercase tracking-wider mb-0.5">Số dư tiết kiệm</div>
              <div className="text-sm font-black text-indigo-400 font-mono tracking-tight">{(life.savingsBalance || 0).toLocaleString()}đ</div>
            </div>
            <div>
              <div className="text-[8px] font-black text-slate-500 uppercase tracking-wider mb-0.5">Dự kiến lãi 30 ngày</div>
              <div className="text-sm font-black text-emerald-400 font-mono tracking-tight">{Math.floor((life.savingsBalance || 0) * 0.005).toLocaleString()}đ</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Nhập số tiền..."
                  value={savingsAmount}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9]/g, '');
                    setSavingsAmount(val);
                  }}
                  className="w-full bg-zinc-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50"
                />
                <span className="absolute right-3 top-2.5 text-[9px] font-bold text-slate-500 font-mono">VND</span>
              </div>
              <button
                onClick={() => {
                  const val = parseInt(savingsAmount);
                  if (val > 0) {
                    depositSavings(val);
                    setSavingsAmount('');
                  }
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-xs font-black rounded-lg uppercase tracking-wider transition-all"
              >
                Gửi
              </button>
              <button
                onClick={() => {
                  const val = parseInt(savingsAmount);
                  if (val > 0) {
                    withdrawSavings(val);
                    setSavingsAmount('');
                  }
                }}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 hover:text-white active:scale-95 text-slate-300 text-xs font-black rounded-lg uppercase tracking-wider transition-all"
              >
                Rút
              </button>
            </div>

            <div className="flex gap-1.5 justify-end">
              <button
                onClick={() => setSavingsAmount(Math.floor(life.money * 0.25).toString())}
                className="px-2 py-0.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 text-[8px] font-bold rounded"
              >
                25% mặt
              </button>
              <button
                onClick={() => setSavingsAmount(Math.floor(life.money * 0.5).toString())}
                className="px-2 py-0.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 text-[8px] font-bold rounded"
              >
                50% mặt
              </button>
              <button
                onClick={() => setSavingsAmount(life.money.toString())}
                className="px-2 py-0.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 text-[8px] font-bold rounded"
              >
                Tất tay
              </button>
              {(life.savingsBalance || 0) > 0 && (
                <button
                  onClick={() => setSavingsAmount((life.savingsBalance || 0).toString())}
                  className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 text-[8px] font-bold rounded"
                >
                  Rút hết
                </button>
              )}
            </div>

            {(life.savingsBalance || 0) > 0 && (
              <div className="flex gap-1.5 p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-400 text-[9px] leading-relaxed">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Rút tiết kiệm trước chu kỳ 30 ngày sẽ mất toàn bộ tiền lãi của tháng hiện tại (ngày tích lũy sẽ reset về 0).</span>
              </div>
            )}
          </div>
        </div>

        {/* STOCK MARKET SECTION */}
        <div className="bg-zinc-900/40 border border-white/5 p-4 rounded-xl space-y-4 relative overflow-hidden group">
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-30 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
          </div>

          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-lg bg-violet-500/20 text-violet-400 flex items-center justify-center shadow shadow-violet-500/10">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-wider text-shadow-premium">Giao dịch Chứng khoán</h3>
              <p className="text-[9px] text-slate-300 mt-0.5 text-shadow-subtle">Biến động giá mỗi 15 ngày game • Đọc tin tức để lướt sóng</p>
            </div>
          </div>

          {/* Economic News Impact Banner */}
          {life.stockNewsImpact && (
            <div className="p-3 bg-violet-500/10 border border-violet-500/20 rounded-lg space-y-1 animate-pulse">
              <div className="text-[8px] font-black text-violet-400 uppercase tracking-wider">Tin tức kinh tế mới nhận</div>
              <p className="text-[10px] text-slate-200 leading-relaxed font-semibold italic">{life.stockNewsImpact.message}</p>
            </div>
          )}

          <div className="space-y-3">
            {tickers.map((ticker) => {
              const currentPrice = life.stockPrices[ticker] || 10000;
              const prevPrice = life.stockPrevPrices[ticker] || currentPrice;
              const diff = currentPrice - prevPrice;
              const pct = prevPrice > 0 ? (diff / prevPrice) * 100 : 0;
              const owned = life.stocksOwned[ticker] || 0;
              const currentQty = stockTradeQty[ticker] || '';

              const stockPhotos = {
                TECH: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=92', // Chip/Data Center
                AGRI: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=92', // Cánh đồng lúa
                PROP: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=92', // Tòa nhà địa ốc
              };

              return (
                <div key={ticker} className="bg-zinc-950/40 border border-white/5 p-3 rounded-lg space-y-3 relative overflow-hidden group">
                  {/* Background image */}
                  <div className="absolute inset-0 z-0 pointer-events-none">
                    <img
                      src={stockPhotos[ticker]}
                      alt=""
                      className="w-full h-full object-cover opacity-[0.25] group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
                  </div>

                  <div className="flex items-start justify-between relative z-10">
                    <div>
                      <h4 className="text-xs font-black text-white">{tickerNames[ticker].name}</h4>
                      <p className="text-[8px] text-slate-500 mt-0.5">{tickerNames[ticker].desc}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-black text-white font-mono tracking-tighter">{currentPrice.toLocaleString()}đ</div>
                      <div className={`flex items-center justify-end gap-0.5 text-[9px] font-bold font-mono mt-0.5 ${diff > 0 ? 'text-emerald-400' : diff < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                        {diff > 0 ? (
                          <>
                            <TrendingUp className="w-2.5 h-2.5" />
                            <span>+{pct.toFixed(1)}%</span>
                          </>
                        ) : diff < 0 ? (
                          <>
                            <TrendingDown className="w-2.5 h-2.5" />
                            <span>{pct.toFixed(1)}%</span>
                          </>
                        ) : (
                          <span>0.0%</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[9px] border-t border-white/5 pt-2">
                    <span className="text-slate-400 font-medium">Sở hữu: <strong className="text-white font-black">{owned.toLocaleString()} CP</strong></span>
                    <span className="text-slate-400 font-medium">Trị giá: <strong className="text-violet-400 font-black">{(owned * currentPrice).toLocaleString()}đ</strong></span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="Số lượng..."
                          value={currentQty}
                          onChange={(e) => {
                            const val = e.target.value.replace(/[^0-9]/g, '');
                            setStockTradeQty(prev => ({ ...prev, [ticker]: val }));
                          }}
                          className="w-full bg-zinc-950 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-violet-500/50"
                        />
                        <span className="absolute right-3 top-2 text-[9px] font-bold text-slate-500 font-mono">CP</span>
                      </div>
                      <button
                        onClick={() => {
                          const val = parseInt(currentQty);
                          if (val > 0) {
                            buyStock(ticker, val);
                            setStockTradeQty(prev => ({ ...prev, [ticker]: '' }));
                          }
                        }}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-[10px] font-black rounded-lg uppercase tracking-wider transition-all"
                      >
                        Mua
                      </button>
                      <button
                        onClick={() => {
                          const val = parseInt(currentQty);
                          if (val > 0) {
                            sellStock(ticker, val);
                            setStockTradeQty(prev => ({ ...prev, [ticker]: '' }));
                          }
                        }}
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-500 active:scale-95 text-white text-[10px] font-black rounded-lg uppercase tracking-wider transition-all"
                      >
                        Bán
                      </button>
                    </div>

                    <div className="flex gap-1 justify-end">
                      <button
                        onClick={() => {
                          const maxBuy = Math.floor(life.money / currentPrice);
                          setStockTradeQty(prev => ({ ...prev, [ticker]: maxBuy.toString() }));
                        }}
                        className="px-1.5 py-0.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 text-[8px] font-bold rounded"
                      >
                        Mua tối đa ({Math.floor(life.money / currentPrice)})
                      </button>
                      {owned > 0 && (
                        <button
                          onClick={() => {
                            setStockTradeQty(prev => ({ ...prev, [ticker]: owned.toString() }));
                          }}
                          className="px-1.5 py-0.5 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 text-[8px] font-bold rounded"
                        >
                          Bán hết ({owned})
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* BẢNG TIN TÀI CHÍNH */}
          <div className="bg-zinc-950/60 border border-white/5 p-3 rounded-lg space-y-2 select-none">
            <div className="flex items-center gap-1.5 border-b border-white/5 pb-1.5">
              <span className="text-[10px] font-black text-violet-400 uppercase tracking-wider">Bảng tin tài chính gần đây</span>
            </div>
            <div className="space-y-1.5 max-h-40 overflow-y-auto no-scrollbar">
              {!life.recentNews || life.recentNews.length === 0 ? (
                <p className="text-[9px] text-slate-500 text-center italic py-2">Chưa có tin tức kinh tế nào được ghi nhận.</p>
              ) : (
                life.recentNews.map((news, idx) => (
                  <div key={idx} className="flex gap-2 text-[9px] leading-relaxed border-b border-white/5 last:border-b-0 pb-1.5 last:pb-0 pt-0.5">
                    <span className="text-violet-400 font-bold shrink-0 font-mono">[Ngày {news.time}]</span>
                    <span className="text-slate-300">{news.message.replace(/\[Tin tức\]\s*/g, '')}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4 pb-10"
    >
      {/* Tight Top Overview Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-zinc-900/40 border border-white/5 p-2 rounded-xl relative overflow-hidden shadow">
          <Wallet className="absolute top-1 right-1 w-6 h-6 text-emerald-400 opacity-5" />
          <h3 className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-wider truncate">Tổng tài sản</h3>
          <div className="text-xs font-black text-white font-mono tracking-tighter truncate mt-0.5">{netWorth.toLocaleString()}</div>
          <div className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest truncate">Net Worth</div>
        </div>
        <div className="bg-zinc-900/40 border border-white/5 p-2 rounded-xl relative overflow-hidden shadow">
          <Package className="absolute top-1 right-1 w-6 h-6 text-blue-400 opacity-5" />
          <h3 className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-wider truncate">Vật dụng</h3>
          <div className="text-xs font-black text-white font-mono tracking-tighter truncate mt-0.5">{nonRealEstateAssets.length}</div>
          <div className="text-[9px] text-blue-400 font-bold uppercase tracking-widest truncate">Items</div>
        </div>
        <div className="bg-zinc-900/40 border border-white/5 p-2 rounded-xl relative overflow-hidden shadow">
          <Coins className="absolute top-1 right-1 w-6 h-6 text-orange-400 opacity-5" />
          <h3 className="text-[10px] sm:text-xs font-black text-slate-500 uppercase tracking-wider truncate">Giá trị</h3>
          <div className="text-xs font-black text-white font-mono tracking-tighter truncate mt-0.5">{assetsEstimatedValue.toLocaleString()}</div>
          <div className="text-[9px] text-orange-400 font-bold uppercase tracking-widest truncate">Market Value</div>
        </div>
      </div>

      {/* 2x2 Glassmorphism Dashboard Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Lifestyle Card */}
        <button
          onClick={() => setExpandedAssetsSection('lifestyle')}
          className="p-3.5 rounded-xl border border-emerald-500/15 hover:border-emerald-500/35 transition-all text-left flex flex-col justify-between h-[90px] group active:scale-[0.98] relative overflow-hidden bg-zinc-950/40"
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
          </div>

          <div className="relative z-10 w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow shadow-emerald-500/10 group-hover:scale-105 transition-transform shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div className="relative z-10">
            <h4 className="text-[10px] font-black text-white uppercase tracking-wider leading-none text-shadow-premium">Lối sống</h4>
            <p className="text-[8px] text-slate-200 mt-1 truncate text-shadow-subtle">
              Ăn: <span className="text-orange-300 font-black">{FOOD_LEVELS[life.lifestyle.foodLevel].name}</span>
            </p>
          </div>
        </button>

        {/* Market Card */}
        <button
          onClick={() => setExpandedAssetsSection('market')}
          className="p-3.5 rounded-xl border border-blue-500/15 hover:border-blue-500/35 transition-all text-left flex flex-col justify-between h-[90px] group active:scale-[0.98] relative overflow-hidden bg-zinc-950/40"
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
          </div>

          <div className="relative z-10 w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shadow shadow-blue-500/10 group-hover:scale-105 transition-transform shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div className="relative z-10">
            <h4 className="text-[10px] font-black text-white uppercase tracking-wider leading-none text-shadow-premium">Cửa hàng</h4>
            <p className="text-[8px] text-slate-200 mt-1 truncate text-shadow-subtle">Mua sắm xe, quần áo</p>
          </div>
        </button>

        {/* Inventory Card */}
        <button
          onClick={() => setExpandedAssetsSection('inventory')}
          className="p-3.5 rounded-xl border border-orange-500/15 hover:border-orange-500/35 transition-all text-left flex flex-col justify-between h-[90px] group active:scale-[0.98] relative overflow-hidden bg-zinc-950/40"
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
          </div>

          <div className="relative z-10 w-7 h-7 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shadow shadow-orange-500/10 group-hover:scale-105 transition-transform shrink-0">
            <Package className="w-4 h-4" />
          </div>
          <div className="relative z-10">
            <h4 className="text-[10px] font-black text-white uppercase tracking-wider leading-none text-shadow-premium">Kho đồ</h4>
            <p className="text-[8px] text-slate-200 mt-1 truncate text-shadow-subtle">
              Có <span className="text-orange-300 font-black">{nonRealEstateAssets.length}</span> vật phẩm
            </p>
          </div>
        </button>

        {/* Investment Card */}
        <button
          onClick={() => setExpandedAssetsSection('investment')}
          className="p-3.5 rounded-xl border border-violet-500/15 hover:border-violet-500/35 transition-all text-left flex flex-col justify-between h-[90px] group active:scale-[0.98] relative overflow-hidden bg-zinc-950/40"
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=92"
              alt=""
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
          </div>

          <div className="relative z-10 w-7 h-7 rounded-lg bg-violet-500/20 text-violet-400 flex items-center justify-center shadow shadow-violet-500/10 group-hover:scale-105 transition-transform shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="relative z-10">
            <h4 className="text-[10px] font-black text-white uppercase tracking-wider leading-none text-shadow-premium">Đầu tư</h4>
            <p className="text-[8px] text-slate-200 mt-1 truncate text-shadow-subtle">
              Gửi: <span className="text-violet-300 font-black">{(life.savingsBalance || 0).toLocaleString()}đ</span>
            </p>
          </div>
        </button>
      </div>

      <AnimatePresence>
        {expandedAssetsSection !== 'none' && (
          <motion.div
            initial={{ y: '100%', opacity: 0.95 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.95 }}
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#050505] flex flex-col overflow-hidden animate-safe"
          >
            <div className="flex items-center justify-between px-3 pb-2.5 pt-[calc(10px+env(safe-area-inset-top,0px))] border-b border-white/5 bg-zinc-950/90 sticky top-0 z-10 pt-safe">
              <button
                onClick={() => setExpandedAssetsSection('none')}
                className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/5 text-slate-300 active:scale-90 transition-all shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-xs font-black text-white uppercase tracking-wider truncate px-2">
                {expandedAssetsSection === 'lifestyle' && 'Cấu hình Lối sống'}
                {expandedAssetsSection === 'market' && 'Thị trường sản phẩm'}
                {expandedAssetsSection === 'inventory' && 'Kho đồ sở hữu'}
                {expandedAssetsSection === 'investment' && 'Đầu tư tài chính'}
              </h2>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl select-none shrink-0">
                <span className="text-xs font-mono font-black text-emerald-400">{life.money.toLocaleString()}đ</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(env(safe-area-inset-bottom,0px)+40px)] no-scrollbar">
              {expandedAssetsSection === 'lifestyle' && renderLifestylePanel()}
              {expandedAssetsSection === 'market' && renderMarketPanel()}
              {expandedAssetsSection === 'inventory' && renderInventoryPanel()}
              {expandedAssetsSection === 'investment' && renderInvestmentPanel()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AssetsTab;
