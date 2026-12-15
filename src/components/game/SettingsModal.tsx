import React, { useRef, useState } from 'react';
import { Languages, Volume2, VolumeX, Vibrate, VibrateOff, Info, RotateCcw, Globe, Trash2, Eye } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { Language } from '../../i18n/translations';
import { soundManager } from '../../utils/audio';
import { loadSoundEnabled, saveSoundEnabled, loadPseudo, savePseudoName } from '../../utils/settings';
import { haptics, hapticsAvailable, loadHapticsEnabled, saveHapticsEnabled } from '../../utils/haptics';
import { billingAvailable } from '../../utils/billing';
import { PlusPaywall } from './PlusPaywall';
import { ModalShell, useT } from './ui';
import { PixelFlag } from '../PixelFlag';

const APP_VERSION = 'v1.3.4';
const LANGS: Array<{ code: Language; name: string }> = [
  { code: 'fr', name: 'Français' },
  { code: 'ar', name: 'العربية' },
  { code: 'en', name: 'English' },
];

/** Paramètres : langue, son, pseudo, à propos. Toutes les données restent sur l'appareil. */
export const SettingsModal: React.FC<{
  onClose: () => void;
  onOpenAbout: () => void;
  onShowIntro: () => void;
  onReset: () => void;
  onOpenLanding?: () => void;
}> = ({ onClose, onOpenAbout, onShowIntro, onReset, onOpenLanding }) => {
  const { language, setLanguage, isRtl } = useLanguage();
  const t = useT();
  const [soundOn, setSoundOn] = useState<boolean>(loadSoundEnabled);
  const [hapticsOn, setHapticsOn] = useState<boolean>(loadHapticsEnabled);
  const [pseudo, setPseudo] = useState<string>(loadPseudo);
  const [askReset, setAskReset] = useState(false);
  // Accès testeur à NOUR Plus (Android) : 7 appuis sur le numéro de version.
  const versionTaps = useRef(0);
  const [showPlus, setShowPlus] = useState(false);
  const tapVersion = () => {
    if (!billingAvailable() && !import.meta.env.DEV) return;
    versionTaps.current += 1;
    if (versionTaps.current >= 7) { versionTaps.current = 0; haptics.tap(); setShowPlus(true); }
  };

  const rowBtn = 'n-btn n-btn-teal n-btn-sm';

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-root select-none">
      <ModalShell onClose={onClose} title={t.settings} icon={<Languages className="h-5 w-5" />}>
        {/* Langue */}
        <div className="n-card-inset flex flex-wrap items-center justify-between gap-2 p-3">
          <span className="n-card-title">{t.language}</span>
          <div className="flex flex-wrap gap-2">
            {LANGS.map(({ code, name }) => (
              <button
                key={code}
                type="button"
                aria-pressed={language === code}
                onClick={() => { soundManager.playSelect(); setLanguage(code); }}
                className={`flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-sm font-bold transition-all cursor-pointer ${
                  language === code
                    ? 'border-[#f6b52e] bg-[#fff1c9] text-[#7a4603] shadow-[0_2px_0_#d99b1e]'
                    : 'border-[#d9c397] bg-white text-[#6b5230] hover:bg-[#fff8e3]'
                }`}
              >
                <PixelFlag lang={code} className="h-4 w-5" />
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Son */}
        <div className="n-card-inset mt-2.5 flex items-center justify-between gap-2 p-3">
          <span className="n-card-title">{t.sound}</span>
          <button
            type="button"
            aria-pressed={soundOn}
            onClick={() => {
              soundManager.playSelect();
              saveSoundEnabled(!soundOn);
              setSoundOn(!soundOn);
            }}
            className={rowBtn}
          >
            {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {soundOn ? t.on : t.off}
          </button>
        </div>

        {/* Vibrations (application seulement) */}
        {hapticsAvailable() && (
          <div className="n-card-inset mt-2.5 flex items-center justify-between gap-2 p-3">
            <span className="n-card-title">{t.vibrations}</span>
            <button
              type="button"
              aria-pressed={hapticsOn}
              onClick={() => {
                soundManager.playSelect();
                saveHapticsEnabled(!hapticsOn);
                setHapticsOn(!hapticsOn);
                if (!hapticsOn) haptics.tap();
              }}
              className={rowBtn}
            >
              {hapticsOn ? <Vibrate className="h-4 w-4" /> : <VibrateOff className="h-4 w-4" />}
              {hapticsOn ? t.on : t.off}
            </button>
          </div>
        )}

        {/* Pseudo des records */}
        <label className="n-card-inset mt-2.5 block p-3">
          <span className="n-card-title">{t.pseudo}</span>
          <input
            type="text"
            maxLength={20}
            value={pseudo}
            onChange={(e) => { setPseudo(e.target.value); savePseudoName(e.target.value); }}
            className="n-field mt-2"
          />
        </label>

        <div className="mt-2.5 grid grid-cols-1 gap-2.5">
          <button type="button" onClick={() => { soundManager.playSelect(); onShowIntro(); }} className={rowBtn}>
            <Eye className="h-4 w-4" />
            {t.showIntro}
          </button>
          <button type="button" onClick={() => { soundManager.playSelect(); onOpenAbout(); }} className={rowBtn}>
            <Info className="h-4 w-4" />
            {t.about}
          </button>
          {onOpenLanding && (
            <button type="button" onClick={() => { soundManager.playSelect(); onOpenLanding(); }} className={rowBtn}>
              <Globe className="h-4 w-4" />
              {t.site}
            </button>
          )}
        </div>

        {/* Progression */}
        <div className="mt-3 border-t-2 border-dashed border-[#e3cd9f] pt-3">
          {askReset ? (
            <div>
              <p className="text-sm font-bold text-[#3b2a14]">{t.resetAsk}</p>
              <div className="mt-2.5 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => { soundManager.playSelect(); onReset(); setAskReset(false); onClose(); }}
                  className="n-btn n-btn-sm flex-1 !border-[#e5533d] !bg-[#e5533d] !text-white [--n-shadow:#8f2314]"
                >
                  <Trash2 className="h-4 w-4" />
                  {t.resetConfirm}
                </button>
                <button type="button" onClick={() => setAskReset(false)} className="n-btn n-btn-teal n-btn-sm flex-1">
                  {t.cancel}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAskReset(true)}
              className="flex w-full items-center justify-center gap-2 rounded-full py-2 text-sm font-bold text-[#b3361f] cursor-pointer transition-colors hover:bg-[#ffe3e0]"
            >
              <RotateCcw className="h-4 w-4" />
              {t.reset}
            </button>
          )}
        </div>

        <p className="mt-3 text-center text-xs font-bold text-[#8a6d45]" onClick={tapVersion}>
          {t.version} {APP_VERSION} · playnour.online
        </p>
      </ModalShell>
      {showPlus && <PlusPaywall onClose={() => setShowPlus(false)} />}
    </div>
  );
};
