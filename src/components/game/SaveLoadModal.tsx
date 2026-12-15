import React, { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { soundManager } from '../../utils/audio';
import { applyProgressFile, readProgressFile, saveProgress } from '../../utils/progressSave';
import { ModalShell, useT } from './ui';

type Lang = 'fr' | 'ar' | 'en';
const TEXTS: Record<Lang, {
  saveTitle: string; loadTitle: string; saveSub: string; saveBtn: string; saved: string; downloaded: string;
  loadSub: string; pick: string; preview: (n: number, date: string) => string; replace: string; invalid: string; failed: string;
}> = {
  fr: {
    saveTitle: 'Sauvegarder', loadTitle: 'Charger',
    saveSub: 'Crée un fichier avec toute ta progression : étoiles, aventure, défis, classement, succès. Garde-le en lieu sûr pour le retrouver après une réinstallation ou sur un autre appareil.',
    saveBtn: 'Créer la sauvegarde', saved: 'Sauvegarde créée.', downloaded: 'Fichier téléchargé.',
    loadSub: 'Choisis un fichier de sauvegarde NOUR. Ta progression actuelle sera remplacée.',
    pick: 'Choisir le fichier', preview: (n, date) => `Sauvegarde du ${date} · ${n} données`,
    replace: 'Remplacer ma progression', invalid: 'Ce fichier n’est pas une sauvegarde NOUR.', failed: 'La sauvegarde n’a pas pu être créée.',
  },
  ar: {
    saveTitle: 'حِفْظُ التَّقَدُّمِ', loadTitle: 'تَحْمِيلُ التَّقَدُّمِ',
    saveSub: 'أَنْشِئْ مَلَفًّا يَضُمُّ تَقَدُّمَكَ: النُّجُومَ وَالْمُغَامَرَةَ وَالتَّحَدِّيَاتِ وَالتَّرْتِيبَ وَالْإِنْجَازَاتِ. احْفَظْهُ فِي مَكَانٍ آمِنٍ.',
    saveBtn: 'إِنْشَاءُ الْمَلَفِّ', saved: 'تَمَّ إِنْشَاءُ الْحِفْظِ.', downloaded: 'تَمَّ تَنْزِيلُ الْمَلَفِّ.',
    loadSub: 'اخْتَرْ مَلَفَّ حِفْظِ NOUR. سَيُسْتَبْدَلُ تَقَدُّمُكَ الْحَالِيُّ.',
    pick: 'اخْتِيَارُ الْمَلَفِّ', preview: (n, date) => `حِفْظٌ بِتَارِيخ ${date} · ${n} بَيَانَاتٍ`,
    replace: 'اسْتِبْدَالُ تَقَدُّمِي', invalid: 'هَذَا الْمَلَفُّ لَيْسَ حِفْظًا لِـNOUR.', failed: 'تَعَذَّرَ إِنْشَاءُ الْحِفْظِ.',
  },
  en: {
    saveTitle: 'Save progress', loadTitle: 'Load progress',
    saveSub: 'Creates a file with all your progress: stars, adventure, challenges, ranking, achievements. Keep it somewhere safe to restore it after a reinstall or on another device.',
    saveBtn: 'Create the save file', saved: 'Save file created.', downloaded: 'File downloaded.',
    loadSub: 'Choose a NOUR save file. Your current progress will be replaced.',
    pick: 'Choose the file', preview: (n, date) => `Saved on ${date} · ${n} items`,
    replace: 'Replace my progress', invalid: 'This file is not a NOUR save.', failed: 'The save file could not be created.',
  },
};

/** Sauvegarde ou chargement de la progression, ouverts depuis l'accueil. */
export const SaveLoadModal: React.FC<{ mode: 'save' | 'load'; onClose: () => void }> = ({ mode, onClose }) => {
  const { language, isRtl } = useLanguage();
  const t = useT();
  const L = TEXTS[(language as Lang)] ?? TEXTS.fr;
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState<{ text: string; count: number; savedAt: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const doSave = async () => {
    soundManager.playSelect();
    setError('');
    try {
      const how = await saveProgress();
      if (how === 'shared') setMessage(L.saved);
      else if (how === 'downloaded') setMessage(L.downloaded);
    } catch {
      setError(L.failed);
    }
  };

  const onPicked = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setMessage('');
    try {
      const text = await file.text();
      const info = readProgressFile(text);
      setPending({ text, count: info.count, savedAt: info.savedAt });
    } catch {
      setPending(null);
      setError(L.invalid);
    }
  };

  const doLoad = () => {
    if (!pending) return;
    try {
      applyProgressFile(pending.text);
      // Recharge l'application : tous les écrans relisent la progression restaurée
      window.location.reload();
    } catch {
      setError(L.failed);
    }
  };

  const btn = 'n-btn n-btn-gold w-full';

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="n-root select-none">
      <ModalShell onClose={onClose} title={mode === 'save' ? L.saveTitle : L.loadTitle} icon={mode === 'save' ? <Download className="h-5 w-5" /> : <Upload className="h-5 w-5" />}>
        {mode === 'save' ? (
          <div className="flex flex-col gap-3 text-center">
            <p className="text-sm font-bold text-[#3b2a14]">{L.saveSub}</p>
            <button type="button" onClick={doSave} className={btn}>
              <Download className="h-5 w-5" />
              {L.saveBtn}
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 text-center">
            <p className="text-sm font-bold text-[#3b2a14]">{L.loadSub}</p>
            <input
              ref={fileRef}
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={(e) => { void onPicked(e.target.files?.[0]); e.target.value = ''; }}
            />
            {!pending && (
              <button type="button" onClick={() => { soundManager.playSelect(); fileRef.current?.click(); }} className={btn}>
                <Upload className="h-5 w-5" />
                {L.pick}
              </button>
            )}
            {pending && (
              <div className="flex flex-col gap-2">
                <p className="text-sm font-extrabold text-[#0a3d56]">
                  {L.preview(pending.count, pending.savedAt ? new Date(pending.savedAt).toLocaleDateString(language) : '—')}
                </p>
                <button type="button" onClick={doLoad} className="n-btn n-btn-green w-full">
                  <Upload className="h-5 w-5" />
                  {L.replace}
                </button>
                <button type="button" onClick={() => setPending(null)} className="n-btn n-btn-teal n-btn-sm w-full">
                  {t.cancel}
                </button>
              </div>
            )}
          </div>
        )}
        {message && <p className="mt-3 text-center text-sm font-extrabold text-[#1f7a2b]">{message}</p>}
        {error && <p className="mt-3 text-center text-sm font-extrabold text-[#b3361f]">{error}</p>}
      </ModalShell>
    </div>
  );
};

export default SaveLoadModal;
