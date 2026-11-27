import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGame } from '../../store/GameContext.js';
import { selectLevelProgress, selectStreak } from '../../store/selectors.js';
import { Logo } from '../ui/Logo.js';
import { CharacterStage } from '../game/CharacterStage.js';
import { ShoppingBag, Flame, Share2, Award, Shirt, User, Settings, Menu, X, RotateCcw, PanelLeftOpen } from 'lucide-react';
import { ShareModal } from '../share/ShareModal.js';
import { ResetDataModal } from '../ui/ResetDataModal.js';
import { CharacterSelectModal } from '../game/CharacterSelectModal.js';

export interface HeaderProps {
  isSidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isSidebarCollapsed, onToggleSidebar }) => {
  const { state, now } = useGame();
  const navigate = useNavigate();
  const levelProg = selectLevelProgress(state);
  const streak = selectStreak(state, now);

  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isCharModalOpen, setIsCharModalOpen] = useState(false);

  const cartCount = state.cart.length;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#0B1124]/82 backdrop-blur-xl border-b border-indigo-200/12 px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Logo & Sidebar toggle */}
          <div className="flex items-center gap-2.5">
            {onToggleSidebar && isSidebarCollapsed && (
              <button
                type="button"
                onClick={onToggleSidebar}
                className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#162040]/90 hover:bg-indigo-500/20 border border-indigo-300/25 hover:border-cyan-300/50 text-indigo-200 hover:text-white transition-all cursor-pointer shadow-sm group"
                title="Mở thanh công cụ bên trái (Expand Toolbar)"
                aria-label="Mở thanh công cụ"
              >
                <PanelLeftOpen className="w-4 h-4 text-cyan-300 group-hover:scale-110 transition-transform" />
                <span className="text-caption font-bold font-heading">Menu</span>
              </button>
            )}
            <Link to="/" className="flex items-center gap-2 select-none hover:opacity-90 transition-opacity">
              <Logo size="sm" showSlogan={false} />
            </Link>
          </div>


          {/* Center / Right controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Streak Counter */}
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-caption font-bold font-pixel transition-colors ${
                streak.hasCompletedToday
                  ? 'bg-amber-950/80 border-amber-500/60 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                  : streak.currentStreak > 0
                  ? 'bg-slate-800/80 border-slate-600 text-slate-300'
                  : 'bg-slate-900 border-slate-800 text-slate-500'
              }`}
              title={`Streak hiện tại: ${streak.currentStreak} ngày liên tiếp (Kỷ lục: ${streak.longestStreak} ngày)`}
            >
              <Flame className={`w-3.5 h-3.5 ${streak.hasCompletedToday ? 'text-amber-400 fill-amber-400' : ''}`} />
              <span>{streak.currentStreak}</span>
            </div>

            {/* Cart Icon with Badge */}
            <Link
              to="/cart"
              className="relative p-2 rounded-xl bg-[#162040]/85 border border-indigo-200/15 hover:border-cyan-300/50 text-slate-200 hover:text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              aria-label={`Giỏ hàng mở khóa (${cartCount} gói)`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-indigo-500 border border-[#0B1124] text-white text-caption font-bold font-pixel flex items-center justify-center shadow-lg">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Share Modal Trigger */}
            <button
              type="button"
              onClick={() => setIsShareOpen(true)}
              className="hidden sm:flex items-center justify-center p-2 rounded-xl bg-[#162040]/85 border border-indigo-200/15 hover:border-cyan-300/50 text-slate-200 hover:text-white transition-all min-w-[44px] min-h-[44px] cursor-pointer"
              title="Chia sẻ & Quét mã QR"
              aria-label="Chia sẻ ứng dụng"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* User Avatar & Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsUserMenuOpen(prev => !prev)}
                className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full bg-[#162040]/90 border border-indigo-300/25 hover:border-cyan-300/55 transition-all select-none cursor-pointer"
                aria-label="Menu điều hướng và cá nhân"
                aria-expanded={isUserMenuOpen}
              >
                <span className="hidden md:block"><CharacterStage size="mini" /></span><Menu className="w-5 h-5 md:hidden" />
                <div className="flex flex-col text-left leading-tight hidden xs:block">
                  <span className="text-caption text-cyan-300 uppercase font-semibold font-pixel">
                    LV.{levelProg.level}
                  </span>
                  <span className="text-caption font-bold text-slate-100 max-w-[80px] min-w-0 break-normal">
                    {state.profile.nickname || 'Tân Binh'}
                  </span>
                </div>
              </button>

              {/* Dropdown Menu */}
              {isUserMenuOpen && (
                <div
                  className="mobile-more-menu absolute right-0 mt-2 w-52 bg-[#141E3B]/95 backdrop-blur-xl border border-indigo-200/20 rounded-2xl shadow-2xl p-2 z-50 animate-slide-up flex flex-col gap-1"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <div className="px-3 py-2 border-b border-slate-700/60 mb-1">
                    <p className="text-caption font-bold text-slate-100 min-w-0 break-normal">
                      {state.profile.nickname || 'Tân Binh'}
                    </p>
                    <p className="text-caption text-violet-400 font-pixel">
                      Level {levelProg.level} • {levelProg.title}
                    </p>
                  </div>

                  <div className="md:hidden mobile-extra-links">
                    <Link to="/play/map">Bản đồ &amp; thời khóa biểu</Link>
                    <Link to="/play/events">Sự kiện &amp; lịch thi</Link>
                    <Link to="/packages">Gói nhiệm vụ</Link>
                    <Link to="/play/map?view=assignments">Quản lý bài tập</Link>
                    <Link to="/contact">Liên hệ &amp; FAQ</Link>
                  </div>
                  <Link
                    to="/play/profile"
                    className="flex items-center gap-2.5 px-3 py-2 text-caption font-medium text-slate-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                  >
                    <User className="w-4 h-4 text-violet-400" />
                    <span>Hồ sơ người chơi</span>
                  </Link>

                  <Link
                    to="/play/wardrobe"
                    className="flex items-center gap-2.5 px-3 py-2 text-caption font-medium text-slate-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                  >
                    <Shirt className="w-4 h-4 text-cyan-400" />
                    <span>Nhân vật</span>
                  </Link>

                  <Link
                    to="/play/achievements"
                    className="flex items-center gap-2.5 px-3 py-2 text-caption font-medium text-slate-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                  >
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>Thành tựu (17)</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsShareOpen(true)}
                    className="flex items-center gap-2.5 px-3 py-2 text-caption font-medium text-slate-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors w-full text-left sm:hidden"
                  >
                    <Share2 className="w-4 h-4 text-emerald-400" />
                    <span>Chia sẻ & Mã QR</span>
                  </button>

                  <Link
                    to="/about"
                    className="flex items-center gap-2.5 px-3 py-2 text-caption font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                  >
                    <span>Về dự án</span>
                  </Link>

                  <div className="pt-1 border-t border-slate-700/60 mt-1">
                    <button
                      type="button"
                      onClick={() => setIsResetModalOpen(true)}
                      className="flex items-center gap-2.5 px-3 py-2 text-caption font-semibold text-rose-400 hover:text-rose-200 hover:bg-rose-950/40 rounded-xl transition-colors w-full text-left cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 text-rose-400" />
                      <span>Đặt lại dữ liệu</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Modals */}
      <ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
      <ResetDataModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onSuccess={() => setIsCharModalOpen(true)}
      />
      <CharacterSelectModal
        isOpen={isCharModalOpen}
        onClose={() => setIsCharModalOpen(false)}
        title="Bắt Đầu Hành Trình Mới"
        subtitle="Dữ liệu đã được làm mới thành công! Hãy chọn nhân vật và nhập biệt danh mới để bắt đầu."
      />
    </>
  );
};
