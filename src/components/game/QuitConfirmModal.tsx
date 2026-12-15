import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { ModalShell, useT } from './ui';

/** Retour pendant une partie : on demande avant de la quitter, pour ne pas perdre la partie par erreur. */
export const QuitConfirmModal: React.FC<{ onStay: () => void; onLeave: () => void }> = ({ onStay, onLeave }) => {
  const { isRtl } = useLanguage();
  const t = useT();
  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-root select-none">
      <ModalShell onClose={onStay} title={t.quitAskTitle}>
        <div className="flex flex-col gap-3 text-center">
          <p className="text-sm font-bold text-[#3b2a14]">{t.quitAskSub}</p>
          <button type="button" onClick={() => { soundManager.playSelect(); onStay(); }} className="n-btn n-btn-green w-full">
            {t.keepPlaying}
          </button>
          <button type="button" onClick={() => { soundManager.playSelect(); onLeave(); }} className="n-btn n-btn-teal n-btn-sm w-full">
            {t.leaveGame}
          </button>
        </div>
      </ModalShell>
    </div>
  );
};

export default QuitConfirmModal;
