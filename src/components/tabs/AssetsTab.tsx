import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, Package, Coins, Zap, ArrowUpDown, Car as CarIcon, 
  Pizza, Home, Shirt, ShoppingBag, Truck, Check, BookOpen, Building2,
  ArrowLeft
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { 
  TRANSPORT_LEVELS, FOOD_LEVELS, RENT_LEVELS, ASSETS_MARKET, READ_BOOK_ENERGY_COST,
  MORTGAGE_OPTIONS, REAL_ESTATE_DOWN_PAYMENT_RATE
} from '../../constants';
import { FoodLevel, RentLevel, TransportLevel } from '../../types';

const AssetsTab: React.FC = () => {
  const {
    life, netWorth, expandedAssetsSection, setExpandedAssetsSection,
    marketTab, setMarketTab, buyAsset, sellAsset, readBook,
    setLifestyleLevel, showNotification, buyRealEstate, listPropertyForRent,
    cancelPropertyListing, acceptRentalOffer, rejectRentalOffer, repairProperty
  } = useGame();

  const [inventoryTab, setInventoryTab] = useState<'Book' | 'Apparel' | 'Vehicle' | 'House'>('Book');

  const assetsEstimatedValue = life.assets.reduce((acc, a) => acc + (a.type === 'House' ? (a.marketValue || a.price) : a.price), 0);
  const formatMoneyShort = (amount: number) => amount >= 1000000000
    ? `${(amount / 1000000000).toLocaleString(undefined, { maximumFractionDigits: 1 })} tỷ`
    : amount >= 1000000
      ? `${(amount / 1000000).toLocaleString(undefined, { maximumFractionDigits: 1 })}M`
      : `${amount.toLocaleString()}đ`;
  const getMonthlyRentEstimate = (asset: any) => Math.round(((asset.marketValue || asset.price) * (asset.monthlyYield || 0.004) * (0.65 + ((asset.condition ?? 100) / 100) * 0.35)) / 100000) * 100000;
  const marketTagLabel = { good: 'Giá tốt', fair: 'Đúng giá', overpriced: 'Bị thổi giá' } as const;

  const renderLifestylePanel = () => {
    return (
      <div className="space-y-6">
        {/* Transport */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <CarIcon className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Phương tiện di chuyển</h3>
          </div>
          <div className="space-y-2">
            {(TRANSPORT_LEVELS as TransportLevel[]).map((lvl, idx) => {
              const isActive = life.lifestyle.transportLevel === idx;
              let reqMessage = '';
              if (idx === 3 && !life.assets.some(a => a.type === 'Vehicle_Bicycle')) {
                reqMessage = 'Yêu cầu: Sở hữu Xe đạp';
              } else if (idx === 4) {
                const hasBike = life.assets.some(a => a.type === 'Vehicle_Motorbike');
                const hasLicense = life.skills.includes('driving_a1');
                if (!hasBike && !hasLicense) reqMessage = 'Yêu cầu: Có Xe máy & Bằng A1';
                else if (!hasBike) reqMessage = 'Yêu cầu: Có Xe máy';
                else if (!hasLicense) reqMessage = 'Yêu cầu: Có Bằng lái A1';
              } else if (idx === 5) {
                const hasCar = life.assets.some(a => a.type === 'Vehicle_Car');
                const hasLicense = life.skills.includes('driving_b2');
                if (!hasCar && !hasLicense) reqMessage = 'Yêu cầu: Có Ô tô & Bằng B2';
                else if (!hasCar) reqMessage = 'Yêu cầu: Có Ô tô';
                else if (!hasLicense) reqMessage = 'Yêu cầu: Có Bằng lái B2';
              }

              return (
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
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between active:scale-[0.99] ${
                    isActive
                      ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-lg shadow-emerald-500/5'
                      : reqMessage
                        ? 'bg-zinc-950/20 border-white/5 text-slate-500 opacity-60 cursor-not-allowed'
                        : 'bg-white/[0.03] border-white/5 text-slate-300 hover:bg-white/[0.06] hover:border-white/10'
                  }`}
                >
                  <div className="flex-1 min-w-0 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{lvl.name}</span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[8px] font-black uppercase tracking-wider">
                          Đang chọn
                        </span>
                      )}
                    </div>
                    {lvl.buffDesc && (
                      <div className={`text-xs mt-1 font-medium ${isActive ? 'text-emerald-400' : 'text-slate-500'}`}>
                        {lvl.buffDesc}
                      </div>
                    )}
                    {reqMessage && (
                      <div className="text-[10px] text-red-400/80 font-bold mt-1">
                        {reqMessage}
                      </div>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono font-bold">
                      {lvl.cost.toLocaleString()}đ
                    </div>
                    <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest mt-0.5">
                      Mỗi ngày
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Food */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
              <Pizza className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Chế độ ăn uống</h3>
          </div>
          <div className="space-y-2">
            {(FOOD_LEVELS as FoodLevel[]).map((lvl, idx) => {
              const isActive = life.lifestyle.foodLevel === idx;
              const canChoice = lvl.availability === 'always' ||
                (lvl.availability === 'family_only' && !life.lifestyle.hasBeenKickedOut) ||
                (lvl.availability === 'independent_only' && life.lifestyle.hasBeenKickedOut);
              
              let reqMessage = '';
              if (!canChoice) {
                if (lvl.availability === 'family_only') reqMessage = 'Chỉ dùng khi ở cùng gia đình';
                if (lvl.availability === 'independent_only') reqMessage = 'Chỉ dùng khi tự lập/ra ở riêng';
              }

              return (
                <button
                  key={lvl.name}
                  disabled={!canChoice}
                  onClick={() => setLifestyleLevel('food', idx)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between active:scale-[0.99] ${
                    isActive
                      ? 'bg-orange-500/10 border-orange-500 text-white shadow-lg shadow-orange-500/5'
                      : !canChoice
                        ? 'bg-zinc-950/20 border-white/5 text-slate-500 opacity-40 cursor-not-allowed'
                        : 'bg-white/[0.03] border-white/5 text-slate-300 hover:bg-white/[0.06] hover:border-white/10'
                  }`}
                >
                  <div className="flex-1 min-w-0 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{lvl.name}</span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-[8px] font-black uppercase tracking-wider">
                          Đang ăn
                        </span>
                      )}
                    </div>
                    {lvl.buffDesc && (
                      <div className={`text-xs mt-1 font-medium ${isActive ? 'text-orange-400' : 'text-slate-500'}`}>
                        {lvl.buffDesc}
                      </div>
                    )}
                    {reqMessage && (
                      <div className="text-[10px] text-red-400/80 font-bold mt-1">
                        {reqMessage}
                      </div>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono font-bold">
                      {lvl.cost.toLocaleString()}đ
                    </div>
                    <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest mt-0.5">
                      Mỗi ngày
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rent */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Home className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Chỗ ở cư trú</h3>
          </div>
          <div className="space-y-2">
            {(RENT_LEVELS as RentLevel[]).map((lvl, idx) => {
              const hasHouse = life.assets.some(a => a.type === 'House');
              const isActive = hasHouse ? idx === 0 : life.lifestyle.rentLevel === idx;
              const canChoice = lvl.availability === 'always' ||
                (lvl.availability === 'family_only' && !life.lifestyle.hasBeenKickedOut) ||
                (lvl.availability === 'independent_only' && life.lifestyle.hasBeenKickedOut);
              
              let displayName = lvl.name;
              let displayCost = `${lvl.cost.toLocaleString()}đ`;
              let displayBuff = lvl.buffDesc;

              if (hasHouse && idx === 0) {
                displayName = '🏠 Dinh thự sở hữu';
                displayCost = 'Miễn phí';
                displayBuff = 'Bạn đã sở hữu nhà riêng, không mất tiền thuê!';
              }

              let reqMessage = '';
              if (hasHouse && idx > 0) {
                reqMessage = 'Bạn đã có nhà riêng, không cần thuê nhà';
              } else if (!canChoice) {
                if (lvl.availability === 'family_only') reqMessage = 'Chỉ dùng khi ở cùng gia đình';
                if (lvl.availability === 'independent_only') reqMessage = 'Chỉ dùng khi tự lập/ra ở riêng';
              }

              const isBtnDisabled = hasHouse || !canChoice;

              return (
                <button
                  key={lvl.name}
                  disabled={isBtnDisabled}
                  onClick={() => setLifestyleLevel('rent', idx)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between active:scale-[0.99] ${
                    isActive
                      ? 'bg-blue-500/10 border-blue-500 text-white shadow-lg shadow-blue-500/5'
                      : isBtnDisabled
                        ? 'bg-zinc-950/20 border-white/5 text-slate-500 opacity-40 cursor-not-allowed'
                        : 'bg-white/[0.03] border-white/5 text-slate-300 hover:bg-white/[0.06] hover:border-white/10'
                  }`}
                >
                  <div className="flex-1 min-w-0 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{displayName}</span>
                      {isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-[8px] font-black uppercase tracking-wider">
                          Đang cư trú
                        </span>
                      )}
                    </div>
                    {displayBuff && (
                      <div className={`text-xs mt-1 font-medium ${isActive ? 'text-blue-400' : 'text-slate-500'}`}>
                        {displayBuff}
                      </div>
                    )}
                    {reqMessage && (
                      <div className="text-[10px] text-red-400/80 font-bold mt-1">
                        {reqMessage}
                      </div>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-mono font-bold">
                      {displayCost}
                    </div>
                    <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest mt-0.5">
                      {hasHouse && idx === 0 ? 'Phí bảo trì 0đ' : 'Mỗi ngày'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderMarketPanel = () => {
    const filteredAssets = (marketTab === 'House' ? life.availableRealEstateListings : ASSETS_MARKET.filter(asset => {
      if (marketTab === 'Apparel') return asset.type.startsWith('Apparel_');
      if (marketTab === 'Vehicle') return asset.type.startsWith('Vehicle_');
      return asset.type === 'House';
    })).sort((a, b) => {
      const isOwnedA = life.assets.some(asset => asset.id === a.id);
      const isOwnedB = life.assets.some(asset => asset.id === b.id);
      if (isOwnedA && !isOwnedB) return 1;
      if (!isOwnedA && isOwnedB) return -1;
      return a.price - b.price;
    });

    return (
      <div className="space-y-4">
        {/* Category Tabs */}
        <div className="flex gap-1.5 p-1 bg-white/[0.02] border border-white/5 rounded-2xl w-full">
          {( [
            { id: 'Apparel', label: 'Trang phục', icon: Shirt },
            { id: 'Vehicle', label: 'Phương tiện', icon: CarIcon },
            { id: 'House', label: 'Nhà đất', icon: Building2 },
          ] as const).map((tab) => {
            const TabIcon = tab.icon;
            const isSelected = marketTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMarketTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                  isSelected
                    ? 'bg-white text-black shadow-md'
                    : 'text-slate-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <TabIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-black' : 'text-slate-500'}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3">
          {filteredAssets.map((asset) => {
            const isOwned = life.assets.some(a => a.id === asset.id);
            const canAfford = life.money >= asset.price;
            const downPayment = Math.floor(asset.price * REAL_ESTATE_DOWN_PAYMENT_RATE);

            if (marketTab === 'House' && asset.propertyKind) {
              return (
                <div key={asset.id} className="relative flex flex-col p-3 rounded-xl border bg-white/[0.03] border-white/5 hover:border-blue-500/25 transition-all">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-white leading-tight">{asset.name}</h4>
                      <div className="text-[9px] text-slate-500 font-black uppercase tracking-wider mt-0.5">{asset.propertyKind}</div>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded text-[7px] font-black uppercase shrink-0 ${
                      asset.marketTag === 'good' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      asset.marketTag === 'overpriced' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                      'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}>
                      {marketTagLabel[asset.marketTag || 'fair']}
                    </span>
                  </div>

                  <div className="space-y-1.5 p-2 bg-black/20 rounded-lg border border-white/5 mb-2.5 text-[10px]">
                    <div className="flex justify-between gap-2"><span className="text-slate-500">Giá bán</span><span className="text-emerald-400 font-mono font-bold">{formatMoneyShort(asset.price)}</span></div>
                    <div className="flex justify-between gap-2"><span className="text-slate-500">Thuê thị trường</span><span className="text-blue-400 font-mono font-bold">{formatMoneyShort(getMonthlyRentEstimate(asset))}/tháng</span></div>
                    <div className="flex justify-between gap-2"><span className="text-slate-500">Chất lượng</span><span className="text-white font-bold">{Math.round(asset.condition || 100)}%</span></div>
                  </div>

                  <button
                    disabled={!canAfford}
                    onClick={() => buyRealEstate(asset.id)}
                    className={`w-full py-2 rounded-lg font-black text-[9px] uppercase tracking-wider transition-all mb-1.5 ${canAfford ? 'bg-white text-black hover:bg-blue-500 hover:text-white active:scale-95' : 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5'}`}
                  >
                    {canAfford ? 'Mua đứt' : `Thiếu ${(asset.price - life.money).toLocaleString()}đ`}
                  </button>
                  <div className="grid grid-cols-3 gap-1">
                    {([60, 120, 240] as const).map(months => {
                      const canPayDown = life.money >= downPayment;
                      return (
                        <button
                          key={months}
                          disabled={!canPayDown}
                          onClick={() => buyRealEstate(asset.id, months)}
                          className={`py-1.5 rounded-md text-[8px] font-black uppercase tracking-wider ${canPayDown ? 'bg-blue-500/15 text-blue-300 border border-blue-500/20 hover:bg-blue-500 hover:text-white' : 'bg-white/5 text-slate-600 cursor-not-allowed'}`}
                          title={`Trả trước ${downPayment.toLocaleString()}đ, lãi ${(MORTGAGE_OPTIONS[months].interestRate * 100).toFixed(0)}%/năm`}
                        >
                          TG {months}t
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            }

            // Benefits helper
            let benefitsText = '';
            if (asset.type === 'Apparel_Basic') benefitsText = 'Trang phục hàng ngày.';
            else if (asset.type === 'Apparel_Worker') benefitsText = 'Phù hợp lao động chân tay.';
            else if (asset.type === 'Apparel_Office') benefitsText = 'Chuyên dụng cho văn phòng.';
            else if (asset.type === 'Apparel_Formal') benefitsText = 'Yêu cầu cho Quản lý cao cấp.';
            else if (asset.type === 'Vehicle_Bicycle') benefitsText = 'Cải thiện sức khỏe, +1 việc làm.';
            else if (asset.type === 'Vehicle_Motorbike') benefitsText = 'Độ cơ động cao, +2 việc làm.';
            else if (asset.type === 'Vehicle_Truck') benefitsText = 'Mở khóa việc Vận tải, +3 việc làm.';
            else if (asset.type === 'Vehicle_Car') benefitsText = 'Khẳng định đẳng cấp, +4 việc làm.';
            else if (asset.type === 'House') benefitsText = 'Không lo tiền thuê nhà vĩnh viễn.';

            const formattedPrice = asset.price >= 1000000 
              ? `${(asset.price / 1000000).toLocaleString(undefined, { maximumFractionDigits: 1 })}Mđ`
              : `${(asset.price / 1000).toLocaleString()}Kđ`;

            return (
              <div
                key={asset.id}
                className={`relative flex flex-col p-3 rounded-xl border transition-all ${
                  isOwned
                    ? 'bg-emerald-500/[0.02] border-emerald-500/20 opacity-90'
                    : 'bg-white/[0.03] border-white/5 hover:border-white/10'
                }`}
              >
                {isOwned && (
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-md flex items-center gap-0.5">
                    <Check className="w-2.5 h-2.5 text-emerald-500" />
                    <span className="text-[7px] font-black text-emerald-500 uppercase">Đã có</span>
                  </div>
                )}

                {/* Icon & Details */}
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    asset.type.startsWith('Apparel_') ? 'bg-purple-500/10 text-purple-400' :
                    asset.type.startsWith('Vehicle_') ? 'bg-emerald-500/10 text-emerald-400' :
                    'bg-blue-500/10 text-blue-400'
                  }`}>
                    {asset.type.startsWith('Apparel_') && <Shirt className="w-5 h-5" />}
                    {asset.type === 'Vehicle_Bicycle' && <CarIcon className="w-5 h-5" />}
                    {asset.type === 'Vehicle_Motorbike' && <CarIcon className="w-5 h-5" />}
                    {asset.type === 'Vehicle_Truck' && <Truck className="w-5 h-5" />}
                    {asset.type === 'Vehicle_Car' && <CarIcon className="w-5 h-5" />}
                    {asset.type === 'House' && <Home className="w-5 h-5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-white truncate leading-tight">{asset.name}</h4>
                    <div className="text-emerald-400 font-mono font-bold text-xs mt-0.5">
                      {formattedPrice}
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="p-2 bg-black/20 rounded-lg border border-white/5 mb-2.5 flex-1 text-[10px] text-slate-400 font-medium">
                  {benefitsText}
                </div>

                {/* Buy Action */}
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
    // Map with original indexes to guarantee target indexes are always exact
    const itemsWithIndex = life.assets.map((asset, idx) => ({ asset, idx }));

    const books = itemsWithIndex.filter(item => item.asset.type.startsWith('Book'));
    const apparel = itemsWithIndex.filter(item => item.asset.type.startsWith('Apparel'));
    const vehicles = itemsWithIndex.filter(item => item.asset.type.startsWith('Vehicle'));
    const houses = itemsWithIndex.filter(item => item.asset.type === 'House');

    const currentTabItems = 
      inventoryTab === 'Book' ? books :
      inventoryTab === 'Apparel' ? apparel :
      inventoryTab === 'Vehicle' ? vehicles :
      houses;

    const currentTabLabel = 
      inventoryTab === 'Book' ? 'Sách học tập' :
      inventoryTab === 'Apparel' ? 'Trang phục' :
      inventoryTab === 'Vehicle' ? 'Phương tiện' :
      'Nhà đất & Bất động sản';

    const hasActiveReading = books.some(item => item.asset.isReading);

    const tabIcons = {
      Book: BookOpen,
      Apparel: Shirt,
      Vehicle: CarIcon,
      House: Home,
    };

    return (
      <div className="space-y-4">
        {/* Category Tabs */}
        <div className="flex gap-1 p-0.5 bg-white/[0.02] border border-white/5 rounded-2xl w-full justify-between">
          {([
            { id: 'Book', label: 'Sách', count: books.length },
            { id: 'Apparel', label: 'Mặc', count: apparel.length },
            { id: 'Vehicle', label: 'Xe cộ', count: vehicles.length },
            { id: 'House', label: 'Nhà', count: houses.length },
          ] as const).map((tab) => {
            const IconComponent = tabIcons[tab.id];
            const isSelected = inventoryTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setInventoryTab(tab.id)}
                className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all relative ${
                  isSelected
                    ? 'bg-white text-black shadow-md'
                    : 'text-slate-500 hover:text-white hover:bg-white/5'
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

        {/* Items List */}
        <div className="space-y-2">
          {currentTabItems.length === 0 ? (
            <div className="text-center py-10 bg-white/[0.02] border border-white/5 rounded-xl shadow-md">
              <Package className="w-8 h-8 text-slate-700 mx-auto mb-2" />
              <h4 className="text-slate-500 font-bold text-xs">Kho đồ trống</h4>
              <p className="text-[10px] text-slate-500 mt-1">
                {inventoryTab === 'Book' && 'Hãy vào Nhà sách trong tab Học tập để mua sách.'}
                {inventoryTab === 'Apparel' && 'Hãy mua trang phục từ Thị trường tài sản.'}
                {inventoryTab === 'Vehicle' && 'Hãy mua phương tiện từ Thị trường tài sản.'}
                {inventoryTab === 'House' && 'Hãy mua nhà đất từ Thị trường tài sản.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {currentTabItems.map(({ asset, idx }) => {
                const hasReadEnergy = life.energy >= READ_BOOK_ENERGY_COST;
                const isReading = !!asset.isReading;
                const isBookBlocked = inventoryTab === 'Book' && hasActiveReading && !isReading;
                const readingProgress = Math.min(100, Math.max(0, Math.round(asset.readingProgress || 0)));
                if (inventoryTab === 'House' && asset.propertyKind) {
                  const condition = Math.round(asset.condition || 100);
                  const marketValue = asset.marketValue || asset.price;
                  const marketRent = getMonthlyRentEstimate(asset);
                  const dailyRent = asset.rentalContract ? Math.floor(asset.rentalContract.rentPerMonth / 30) : 0;
                  const dailyMortgage = asset.mortgage?.remainingDays ? asset.mortgage.dailyPayment : 0;
                  const dailyNet = dailyRent - dailyMortgage - asset.dailyMaintenanceCost;
                  return (
                    <div key={idx} className="p-3 bg-white/[0.03] border border-white/5 rounded-xl shadow-md space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-white leading-tight">{asset.name}</h4>
                          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">{asset.propertyKind}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-md text-[8px] font-black uppercase ${dailyNet >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                          {dailyNet >= 0 ? '+' : ''}{dailyNet.toLocaleString()}/ngày
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <div className="p-2 bg-black/20 border border-white/5 rounded-lg">
                          <div className="text-slate-500 font-bold uppercase">Giá trị</div>
                          <div className="text-emerald-400 font-mono font-black">{formatMoneyShort(marketValue)}</div>
                        </div>
                        <div className="p-2 bg-black/20 border border-white/5 rounded-lg">
                          <div className="text-slate-500 font-bold uppercase">Thuê thị trường</div>
                          <div className="text-blue-400 font-mono font-black">{formatMoneyShort(marketRent)}/tháng</div>
                        </div>
                        <div className="p-2 bg-black/20 border border-white/5 rounded-lg">
                          <div className="text-slate-500 font-bold uppercase">Chất lượng</div>
                          <div className={condition < 60 ? 'text-red-400 font-black' : 'text-white font-black'}>{condition}%</div>
                        </div>
                        <div className="p-2 bg-black/20 border border-white/5 rounded-lg">
                          <div className="text-slate-500 font-bold uppercase">Trả góp</div>
                          <div className="text-orange-400 font-mono font-black">{dailyMortgage > 0 ? `${dailyMortgage.toLocaleString()}/ngày` : 'Đã xong'}</div>
                        </div>
                      </div>

                      {asset.rentalOffer && (
                        <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[10px]">
                          <div className="font-black text-blue-300 uppercase mb-1">Đề xuất thuê mới</div>
                          <div className="text-slate-300">Giá: <b>{asset.rentalOffer.rentPerMonth.toLocaleString()}đ/tháng</b> • {asset.rentalOffer.months} tháng</div>
                          <div className="grid grid-cols-2 gap-1.5 mt-2">
                            <button onClick={() => acceptRentalOffer(idx.toString())} className="py-1.5 rounded-md bg-emerald-500 text-white text-[8px] font-black uppercase">Chấp nhận</button>
                            <button onClick={() => rejectRentalOffer(idx.toString())} className="py-1.5 rounded-md bg-white/5 text-slate-400 text-[8px] font-black uppercase">Từ chối</button>
                          </div>
                        </div>
                      )}

                      {asset.rentalContract && (
                        <div className="text-[10px] text-emerald-400 font-bold">
                          Đang cho thuê: {asset.rentalContract.rentPerMonth.toLocaleString()}đ/tháng • còn {asset.rentalContract.remainingDays} ngày
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-1.5">
                        {asset.rentalContract ? (
                          <button disabled className="py-2 rounded-lg bg-emerald-500/10 text-emerald-400 text-[8px] font-black uppercase cursor-not-allowed">Đang thuê</button>
                        ) : asset.isListedForRent ? (
                          <button onClick={() => cancelPropertyListing(idx.toString())} className="py-2 rounded-lg bg-white/5 text-slate-300 text-[8px] font-black uppercase">Hủy đăng</button>
                        ) : (
                          <button onClick={() => listPropertyForRent(idx.toString())} className="py-2 rounded-lg bg-blue-500 text-white text-[8px] font-black uppercase">Đăng tin</button>
                        )}
                        <button onClick={() => repairProperty(idx.toString())} className="py-2 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/20 text-[8px] font-black uppercase">Sửa chữa</button>
                        <button onClick={() => sellAsset(idx.toString())} className="col-span-2 py-2 rounded-lg bg-zinc-850 hover:bg-red-500/20 hover:text-red-400 border border-white/5 text-orange-400 text-[8px] font-black uppercase">
                          Bán ({Math.floor(marketValue * 0.7).toLocaleString()}đ)
                        </button>
                      </div>
                    </div>
                  );
                }
                return (
                  <div
                    key={idx}
                    className={`p-3 border rounded-xl flex items-center justify-between gap-3 shadow-md transition-all ${
                      isReading
                        ? 'bg-indigo-500/[0.06] border-indigo-500/25'
                        : 'bg-white/[0.03] border-white/5 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        inventoryTab === 'Book' ? 'bg-indigo-500/10 text-indigo-400' :
                        inventoryTab === 'Apparel' ? 'bg-purple-500/10 text-purple-400' :
                        inventoryTab === 'Vehicle' ? 'bg-emerald-500/10 text-emerald-400' :
                        'bg-blue-500/10 text-blue-400'
                      }`}>
                        {inventoryTab === 'Book' && <BookOpen className="w-5 h-5" />}
                        {inventoryTab === 'Apparel' && <Shirt className="w-5 h-5" />}
                        {inventoryTab === 'Vehicle' && <CarIcon className="w-5 h-5" />}
                        {inventoryTab === 'House' && <Home className="w-5 h-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-white leading-tight truncate">{asset.name}</h4>
                          {isReading && (
                            <span className="px-1.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-[7px] font-black uppercase tracking-wider shrink-0">
                              Đang đọc
                            </span>
                          )}
                        </div>
                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
                          {isReading ? `${readingProgress}% hoàn thành` : currentTabLabel}
                        </p>
                        {isReading && (
                          <div className="mt-2 space-y-1">
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-indigo-500 rounded-full transition-all"
                                style={{ width: `${readingProgress}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-[8px] text-slate-500 font-bold uppercase tracking-wider">
                              <span>Tiến độ</span>
                              <span>{readingProgress}%</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {inventoryTab === 'Book' && (
                        <button
                          onClick={() => readBook(idx.toString())}
                          disabled={isReading || isBookBlocked || !hasReadEnergy}
                          className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors ${
                            isReading || isBookBlocked || !hasReadEnergy
                              ? 'relative bg-white/5 text-transparent cursor-not-allowed'
                              : 'bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95'
                          }`}
                        >
                          {(isReading || isBookBlocked || !hasReadEnergy) && (
                            <span className="absolute inset-0 flex items-center justify-center text-slate-600">
                              {isReading ? 'Đang đọc' : isBookBlocked ? 'Bận' : 'Quá mệt'}
                            </span>
                          )}
                          {hasReadEnergy ? 'Đọc sách' : 'Quá mệt'}
                        </button>
                      )}
                      <button
                        onClick={() => sellAsset(idx.toString())}
                        disabled={isReading}
                        className={`px-3 py-1.5 border border-white/5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all flex items-center gap-1 ${
                          isReading
                            ? 'relative bg-white/5 text-transparent cursor-not-allowed'
                            : 'bg-zinc-850 hover:bg-red-500/20 hover:text-red-400 text-orange-400 active:scale-95'
                        }`}
                      >
                        {isReading && (
                          <span className="absolute inset-0 flex items-center justify-center text-slate-600">
                            Khóa
                          </span>
                        )}
                        <Wallet className="w-3 h-3" />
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

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6 pb-10"
    >
      {/* Summary Stats Cards */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-zinc-900/40 border border-white/10 p-2.5 rounded-xl relative overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 p-1 opacity-5">
            <Wallet className="w-10 h-10 text-emerald-400" />
          </div>
          <h3 className="text-[8px] font-black text-slate-500 uppercase tracking-wider mb-1 truncate">Tổng tài sản</h3>
          <div className="text-xs font-black text-white font-mono tracking-tighter truncate">
            {netWorth.toLocaleString()}
          </div>
          <div className="text-[7px] text-emerald-400 font-bold uppercase mt-0.5 tracking-widest truncate">Net Worth</div>
        </div>

        <div className="bg-zinc-900/40 border border-white/10 p-2.5 rounded-xl relative overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 p-1 opacity-5">
            <Package className="w-10 h-10 text-blue-400" />
          </div>
          <h3 className="text-[8px] font-black text-slate-500 uppercase tracking-wider mb-1 truncate">Vật dụng</h3>
          <div className="text-xs font-black text-white font-mono tracking-tighter truncate">{life.assets.length}</div>
          <div className="text-[7px] text-blue-400 font-bold uppercase mt-0.5 tracking-widest truncate">Items</div>
        </div>

        <div className="bg-zinc-900/40 border border-white/10 p-2.5 rounded-xl relative overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 p-1 opacity-5">
            <Coins className="w-10 h-10 text-orange-400" />
          </div>
          <h3 className="text-[8px] font-black text-slate-500 uppercase tracking-wider mb-1 truncate">Giá trị</h3>
          <div className="text-xs font-black text-white font-mono tracking-tighter truncate font-bold">
            {assetsEstimatedValue.toLocaleString()}
          </div>
          <div className="text-[7px] text-orange-400 font-bold uppercase mt-0.5 tracking-widest truncate">Market Value</div>
        </div>
      </div>

      {/* Grid of Action Cards */}
      <div className="grid grid-cols-1 gap-3">
        {/* Lifestyle Card */}
        <button
          onClick={() => setExpandedAssetsSection('lifestyle')}
          className="w-full text-left p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 hover:border-emerald-500/45 hover:from-emerald-500/15 transition-all flex items-center justify-between group active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow shadow-emerald-500/10 group-hover:scale-105 transition-transform shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Phong cách sống</h4>
              <p className="text-[10px] text-slate-400 mt-0.5 font-medium leading-tight">
                Ăn: <span className="text-orange-400 font-bold">{FOOD_LEVELS[life.lifestyle.foodLevel].name}</span> • Đi: <span className="text-emerald-400 font-bold">{TRANSPORT_LEVELS[life.lifestyle.transportLevel].name}</span> • Nhà: <span className="text-blue-400 font-bold">{life.assets.some(a => a.type === 'House') ? 'Dinh thự riêng' : RENT_LEVELS[life.lifestyle.rentLevel].name}</span>
              </p>
            </div>
          </div>
          <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-white/10 group-hover:text-white transition-all shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 rotate-90" />
          </div>
        </button>

        {/* Market Card */}
        <button
          onClick={() => setExpandedAssetsSection('market')}
          className="w-full text-left p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/20 hover:border-blue-500/45 hover:from-blue-500/15 transition-all flex items-center justify-between group active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shadow shadow-blue-500/10 group-hover:scale-105 transition-transform shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Thị trường tài sản</h4>
              <p className="text-[10px] text-slate-400 mt-0.5 font-medium leading-tight">
                Nâng cấp Trang phục, Xe cộ & Nhà đất mới
              </p>
            </div>
          </div>
          <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-white/10 group-hover:text-white transition-all shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 rotate-90" />
          </div>
        </button>

        {/* Inventory Card */}
        <button
          onClick={() => setExpandedAssetsSection('inventory')}
          className="w-full text-left p-4 rounded-xl bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/20 hover:border-orange-500/45 hover:from-orange-500/15 transition-all flex items-center justify-between group active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shadow shadow-orange-500/10 group-hover:scale-105 transition-transform shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Kho đồ cá nhân</h4>
              <p className="text-[10px] text-slate-400 mt-0.5 font-medium leading-tight">
                Đang có <span className="text-orange-400 font-bold">{life.assets.length}</span> vật phẩm • Bán thanh lý hoặc đọc sách
              </p>
            </div>
          </div>
          <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-white/10 group-hover:text-white transition-all shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 rotate-90" />
          </div>
        </button>
      </div>

      {/* Full-Screen Slide-Up Detail Panels */}
      <AnimatePresence>
        {expandedAssetsSection !== 'none' && (
          <motion.div
            initial={{ y: '100%', opacity: 0.95 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.95 }}
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#050505] flex flex-col overflow-hidden"
          >
            {/* Top Bar Header with Android Status Bar Space */}
            <div className="flex items-center justify-between px-3 pb-2.5 pt-[calc(10px+env(safe-area-inset-top,0px))] border-b border-white/5 bg-zinc-950/90 sticky top-0 z-10 pt-safe">
              <button
                onClick={() => setExpandedAssetsSection('none')}
                className="flex items-center justify-center w-12 h-12 rounded-full hover:bg-white/5 text-slate-300 active:scale-90 transition-all touch-target"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <h2 className="text-sm font-black text-white uppercase tracking-wider">
                {expandedAssetsSection === 'lifestyle' && 'Cấu hình Lối sống'}
                {expandedAssetsSection === 'market' && 'Thị trường sản phẩm'}
                {expandedAssetsSection === 'inventory' && 'Kho đồ sở hữu'}
              </h2>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl select-none">
                <span className="text-xs font-mono font-black text-emerald-400">
                  {life.money.toLocaleString()}đ
                </span>
              </div>
            </div>

            {/* Scrollable Content Container with gesture safety padding */}
            <div className="flex-1 overflow-y-auto px-4 py-4 pb-[calc(env(safe-area-inset-bottom,0px)+80px)] no-scrollbar">
              {expandedAssetsSection === 'lifestyle' && renderLifestylePanel()}
              {expandedAssetsSection === 'market' && renderMarketPanel()}
              {expandedAssetsSection === 'inventory' && renderInventoryPanel()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AssetsTab;
