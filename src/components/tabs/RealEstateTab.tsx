import React from 'react';
import { motion } from 'motion/react';
import {
  Building2, Home, Wallet, Coins, Wrench, FileText, BadgeCheck,
  TrendingUp, CalendarDays, HandCoins
} from 'lucide-react';
import { useGame } from '../../contexts/GameContext';
import { MORTGAGE_OPTIONS, REAL_ESTATE_DOWN_PAYMENT_RATE } from '../../constants';
import { LifeAsset } from '../../types';

const marketTagLabel = {
  good: 'Giá tốt',
  fair: 'Đúng giá',
  overpriced: 'Bị thổi giá',
} as const;

const formatMoneyShort = (amount: number) => amount >= 1000000000
  ? `${(amount / 1000000000).toLocaleString(undefined, { maximumFractionDigits: 1 })} tỷ`
  : amount >= 1000000
    ? `${(amount / 1000000).toLocaleString(undefined, { maximumFractionDigits: 1 })}M`
    : `${amount.toLocaleString()}đ`;

const getConditionFactor = (condition = 100) => 0.65 + (Math.max(0, Math.min(100, condition)) / 100) * 0.35;

const getMonthlyRentEstimate = (asset: LifeAsset) => (
  Math.round(((asset.marketValue || asset.price) * (asset.monthlyYield || 0.004) * getConditionFactor(asset.condition)) / 100000) * 100000
);

const RealEstateTab: React.FC = () => {
  const {
    life, dailyStats, buyRealEstate, listPropertyForRent, cancelPropertyListing,
    acceptRentalOffer, rejectRentalOffer, repairProperty, sellAsset
  } = useGame();

  const ownedProperties = life.assets
    .map((asset, idx) => ({ asset, idx }))
    .filter(item => item.asset.type === 'House');

  const portfolioValue = ownedProperties.reduce((total, item) => total + (item.asset.marketValue || item.asset.price), 0);

  const renderListingCard = (asset: LifeAsset) => {
    const canAfford = life.money >= asset.price;
    const downPayment = Math.floor(asset.price * REAL_ESTATE_DOWN_PAYMENT_RATE);
    const tag = asset.marketTag || 'fair';

    const isVilla = asset.name.toLowerCase().includes('biệt thự') || asset.name.toLowerCase().includes('villa');
    const isApartment = asset.name.toLowerCase().includes('căn hộ') || asset.name.toLowerCase().includes('chung cư') || asset.name.toLowerCase().includes('apartment');
    const photoUrl = isVilla
      ? 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=92'
      : isApartment
        ? 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=92'
        : 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=600&q=92';

    return (
      <div key={asset.id} className="p-4 rounded-xl border border-white/5 hover:border-blue-500/25 transition-all space-y-3 relative overflow-hidden group bg-zinc-950/40">
        {/* Background image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={photoUrl}
            alt=""
            className="w-full h-full object-cover opacity-35 group-hover:scale-102 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
        </div>

        <div className="flex items-start justify-between gap-3 relative z-10">
          <div className="min-w-0">
            <h4 className="text-sm font-black text-white leading-tight text-shadow-premium">{asset.name}</h4>
            <div className="text-[10px] text-slate-300 font-bold uppercase tracking-wider mt-1 text-shadow-subtle">
              {asset.propertyKind || 'Bất động sản'}
            </div>
          </div>
          <span className={`px-2 py-1 rounded-md text-[8px] font-black uppercase shrink-0 border text-shadow-subtle ${
            tag === 'good' ? 'bg-emerald-500/30 text-emerald-300 border-emerald-500/30' :
            tag === 'overpriced' ? 'bg-red-500/30 text-red-300 border-red-500/30' :
            'bg-blue-500/30 text-blue-300 border-blue-500/30'
          }`}>
            {marketTagLabel[tag]}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[10px] relative z-10">
          <div className="p-2 bg-black/20 border border-white/5 rounded-lg">
            <div className="text-slate-500 font-bold uppercase">Giá bán</div>
            <div className="text-emerald-400 font-mono font-black">{formatMoneyShort(asset.price)}</div>
          </div>
          <div className="p-2 bg-black/20 border border-white/5 rounded-lg">
            <div className="text-slate-500 font-bold uppercase">Thuê thị trường</div>
            <div className="text-blue-400 font-mono font-black">{formatMoneyShort(getMonthlyRentEstimate(asset))}/tháng</div>
          </div>
          <div className="p-2 bg-black/20 border border-white/5 rounded-lg">
            <div className="text-slate-500 font-bold uppercase">Chất lượng</div>
            <div className="text-white font-black">{Math.round(asset.condition || 100)}%</div>
          </div>
        </div>

        <button
          disabled={!canAfford}
          onClick={() => buyRealEstate(asset.id)}
          className={`w-full py-2.5 rounded-lg font-black text-[10px] uppercase tracking-wider transition-all relative z-10 ${
            canAfford
              ? 'bg-white text-black hover:bg-blue-500 hover:text-white active:scale-95'
              : 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5'
          }`}
        >
          {canAfford ? 'Mua đứt' : `Thiếu ${(asset.price - life.money).toLocaleString()}đ`}
        </button>

        <div className="grid grid-cols-3 gap-1.5 relative z-10">
          {([60, 120, 240] as const).map(months => {
            const canPayDown = life.money >= downPayment;
            return (
              <button
                key={months}
                disabled={!canPayDown}
                onClick={() => buyRealEstate(asset.id, months)}
                className={`py-2 rounded-md text-[8px] font-black uppercase tracking-wider transition-all ${
                  canPayDown
                    ? 'bg-blue-500/15 text-blue-300 border border-blue-500/20 hover:bg-blue-500 hover:text-white active:scale-95'
                    : 'bg-white/5 text-slate-600 cursor-not-allowed'
                }`}
                title={`Trả trước ${downPayment.toLocaleString()}đ, lãi ${(MORTGAGE_OPTIONS[months].interestRate * 100).toFixed(0)}%/năm`}
              >
                TG {months}t
              </button>
            );
          })}
        </div>
        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider relative z-10">
          Trả góp cần trước {downPayment.toLocaleString()}đ
        </div>
      </div>
    );
  };

  const renderOwnedProperty = ({ asset, idx }: { asset: LifeAsset; idx: number }) => {
    const condition = Math.round(asset.condition || 100);
    const marketValue = asset.marketValue || asset.price;
    const marketRent = getMonthlyRentEstimate(asset);
    const dailyRent = asset.rentalContract ? Math.floor(asset.rentalContract.rentPerMonth / 30) : 0;
    const dailyMortgage = asset.mortgage?.remainingDays ? asset.mortgage.dailyPayment : 0;
    const dailyNet = dailyRent - dailyMortgage - asset.dailyMaintenanceCost;

    return (
      <div key={`${asset.id}-${idx}`} className="p-4 border border-white/5 rounded-xl shadow-md space-y-3 relative overflow-hidden group bg-zinc-950/40">
        {/* Background image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=92"
            alt=""
            className="w-full h-full object-cover opacity-40 group-hover:scale-102 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/60 to-zinc-950/20" />
        </div>

        <div className="flex items-start justify-between gap-3 relative z-10">
          <div className="min-w-0">
            <h4 className="text-sm font-black text-white leading-tight text-shadow-premium">{asset.name}</h4>
            <p className="text-[10px] text-slate-300 font-bold uppercase tracking-wider mt-1 text-shadow-subtle">
              {asset.propertyKind || 'Bất động sản'}
            </p>
          </div>
          <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase shrink-0 ${
            dailyNet >= 0 ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'bg-red-500/10 text-red-400 font-bold'
          }`}>
            {dailyNet >= 0 ? '+' : ''}{dailyNet.toLocaleString()}/ngày
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px] relative z-10">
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
            <div className="text-orange-400 font-mono font-black">
              {dailyMortgage > 0 ? `${dailyMortgage.toLocaleString()}/ngày` : 'Đã xong'}
            </div>
          </div>
        </div>

        {asset.rentalOffer && (
          <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[10px] relative z-10">
            <div className="font-black text-blue-300 uppercase mb-1 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              Đề xuất thuê mới
            </div>
            <div className="text-slate-300">
              Giá: <b>{asset.rentalOffer.rentPerMonth.toLocaleString()}đ/tháng</b> • {asset.rentalOffer.months} tháng
            </div>
            <div className="grid grid-cols-2 gap-1.5 mt-2">
              <button onClick={() => acceptRentalOffer(idx.toString())} className="py-2 rounded-md bg-emerald-500 text-white text-[8px] font-black uppercase">
                Chấp nhận
              </button>
              <button onClick={() => rejectRentalOffer(idx.toString())} className="py-2 rounded-md bg-white/5 text-slate-400 text-[8px] font-black uppercase">
                Từ chối
              </button>
            </div>
          </div>
        )}

        {asset.rentalContract && (
          <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-bold relative z-10">
            <BadgeCheck className="w-3.5 h-3.5" />
            Đang cho thuê: {asset.rentalContract.rentPerMonth.toLocaleString()}đ/tháng • còn {asset.rentalContract.remainingDays} ngày
          </div>
        )}

        <div className="grid grid-cols-2 gap-1.5 relative z-10">
          {asset.rentalContract ? (
            <button disabled className="py-2 rounded-lg bg-emerald-500/10 text-emerald-400 text-[8px] font-black uppercase cursor-not-allowed">
              Đang thuê
            </button>
          ) : asset.isListedForRent ? (
            <button onClick={() => cancelPropertyListing(idx.toString())} className="py-2 rounded-lg bg-white/5 text-slate-300 text-[8px] font-black uppercase">
              Hủy đăng
            </button>
          ) : (
            <button onClick={() => listPropertyForRent(idx.toString())} className="py-2 rounded-lg bg-blue-500 text-white text-[8px] font-black uppercase">
              Đăng tin
            </button>
          )}
          <button onClick={() => repairProperty(idx.toString())} className="py-2 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/20 text-[8px] font-black uppercase flex items-center justify-center gap-1">
            <Wrench className="w-3 h-3" />
            Sửa chữa
          </button>
          <button onClick={() => sellAsset(idx.toString())} className="col-span-2 py-2 rounded-lg bg-zinc-850 hover:bg-red-500/20 hover:text-red-400 border border-white/5 text-orange-400 text-[8px] font-black uppercase">
            Bán ({Math.floor(marketValue * 0.7).toLocaleString()}đ)
          </button>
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
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-zinc-900/40 border border-white/10 p-2.5 rounded-xl relative overflow-hidden shadow-md">
          <Building2 className="absolute top-1 right-1 w-10 h-10 text-blue-400 opacity-5" />
          <h3 className="text-[8px] font-black text-slate-500 uppercase tracking-wider mb-1 truncate">Tin bán</h3>
          <div className="text-xs font-black text-white font-mono tracking-tighter truncate">{life.availableRealEstateListings.length}</div>
          <div className="text-[7px] text-blue-400 font-bold uppercase mt-0.5 tracking-widest truncate">Market</div>
        </div>
        <div className="bg-zinc-900/40 border border-white/10 p-2.5 rounded-xl relative overflow-hidden shadow-md">
          <Home className="absolute top-1 right-1 w-10 h-10 text-emerald-400 opacity-5" />
          <h3 className="text-[8px] font-black text-slate-500 uppercase tracking-wider mb-1 truncate">Sở hữu</h3>
          <div className="text-xs font-black text-white font-mono tracking-tighter truncate">{ownedProperties.length}</div>
          <div className="text-[7px] text-emerald-400 font-bold uppercase mt-0.5 tracking-widest truncate">{formatMoneyShort(portfolioValue)}</div>
        </div>
        <div className="bg-zinc-900/40 border border-white/10 p-2.5 rounded-xl relative overflow-hidden shadow-md">
          <HandCoins className="absolute top-1 right-1 w-10 h-10 text-orange-400 opacity-5" />
          <h3 className="text-[8px] font-black text-slate-500 uppercase tracking-wider mb-1 truncate">Lãi/ngày</h3>
          <div className={`text-xs font-black font-mono tracking-tighter truncate ${(dailyStats?.realEstateNetProfit || 0) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {(dailyStats?.realEstateNetProfit || 0).toLocaleString()}
          </div>
          <div className="text-[7px] text-orange-400 font-bold uppercase mt-0.5 tracking-widest truncate">Net Profit</div>
        </div>
      </div>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              Thị trường BĐS
            </h2>
            <p className="text-[10px] text-slate-500 font-bold mt-1">
              Danh sách reset mỗi 30 ngày, giá tăng theo thời gian game.
            </p>
          </div>
          <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl select-none">
            <span className="text-xs font-mono font-black text-emerald-400">{life.money.toLocaleString()}đ</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {life.availableRealEstateListings.map(renderListingCard)}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-emerald-400" />
            BĐS sở hữu
          </h2>
          <p className="text-[10px] text-slate-500 font-bold mt-1">
            Đăng tin cho thuê, xử lý offer, sửa chữa và bán tài sản.
          </p>
        </div>

        {ownedProperties.length === 0 ? (
          <div className="text-center py-10 border border-white/5 rounded-xl shadow-md relative overflow-hidden group bg-zinc-950/20">
            {/* Background image */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=92"
                alt=""
                className="w-full h-full object-cover opacity-25 group-hover:scale-102 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/60 to-transparent" />
            </div>

            <Home className="w-8 h-8 text-slate-400 mx-auto mb-2 relative z-10 text-shadow-premium" />
            <h4 className="text-slate-350 font-black text-xs relative z-10 text-shadow-premium">Chưa sở hữu BĐS</h4>
            <p className="text-[10px] text-slate-400 mt-1 relative z-10 text-shadow-subtle">Mua từ thị trường để bắt đầu cho thuê.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {ownedProperties.map(renderOwnedProperty)}
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default RealEstateTab;
