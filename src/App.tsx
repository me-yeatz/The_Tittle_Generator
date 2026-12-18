/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft, Globe, Home } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CategorySelectionPage } from './components/CategorySelectionPage';
import { Header } from './components/Header';
import { HistoryView } from './components/HistoryView';
import { HomePbtPage } from './components/HomePbtPage';
import { IntroductionView } from './components/IntroductionView';
import { PbtDirectoryView } from './components/PbtDirectoryView';
import { PbtIcon, hasCustomPbtLogo } from './components/PbtIcon';
import { SaveFolderView } from './components/SaveFolderView';
import { SuratRasmiView } from './components/SuratRasmiView';
import { TermsView } from './components/TermsView';
import { TitleForm } from './components/TitleForm';
import { TitleOutputPanel } from './components/TitleOutputPanel';
import { Toast } from './components/Toast';
import {
  INITIAL_FORM_DATA,
  PERMIT_BUILDING_OPTIONS,
  SAMPLE_PRESETS,
  SELANGOR_PBTS,
  WORK_TYPE_OPTIONS,
} from './data/pbtData';
import { UI_COPY } from './i18n/translations';
import {
  AppView,
  Language,
  PbtInfo,
  PbtStatus,
  ProjectHistoryItem,
  SamplePreset,
  SavedSuratProfile,
  SuratQuickFillFields,
  TitleFormData,
  WorkType,
} from './types/tittle';
import {
  loadFormDraft,
  loadProjectHistory,
  loadSavedSuratProfiles,
  loadSuratQuickFillDraft,
  saveFormDraft,
  saveProjectHistory,
  saveSavedSuratProfiles,
  saveSuratQuickFillDraft,
} from './utils/storage';
import { generatePlanTitle } from './utils/titleGenerator';

const LANG_STORAGE_KEY = 'tittle_language_v1';

/**
 * Pastikan jenis bangunan sepadan dengan format jenis kerja yang dipilih.
 * PERMIT SEMENTARA hanya menerima senarai bangunan sedia ada yang tersendiri.
 */
function normalizeBuildingForWorkType(workType: WorkType, building: string): string {
  const isPermitBuilding = PERMIT_BUILDING_OPTIONS.includes(building);
  if (workType === WorkType.PERMIT_SEMENTARA) {
    return isPermitBuilding ? building : PERMIT_BUILDING_OPTIONS[0];
  }
  return isPermitBuilding ? INITIAL_FORM_DATA.jenisBangunan : building;
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' ? 'en' : 'ms';
    } catch {
      return 'ms';
    }
  });
  const [formData, setFormData] = useState<TitleFormData>(() => loadFormDraft());
  const [history, setHistory] = useState<ProjectHistoryItem[]>(() => loadProjectHistory());
  const [suratFields, setSuratFields] = useState<SuratQuickFillFields>(() => loadSuratQuickFillDraft());
  const [savedSuratProfiles, setSavedSuratProfiles] = useState<SavedSuratProfile[]>(() =>
    loadSavedSuratProfiles(),
  );
  const [inspectedPbt, setInspectedPbt] = useState<PbtInfo>(() => {
    const initial = SELANGOR_PBTS.find((p) => p.kod === loadFormDraft().pbtKod);
    return initial || SELANGOR_PBTS[0];
  });
  const [showErrors, setShowErrors] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [presetIndex, setPresetIndex] = useState(0);
  const toastTimerRef = useRef<number | null>(null);

  const copy = UI_COPY[language];

  useEffect(() => {
    saveFormDraft(formData);
  }, [formData]);

  useEffect(() => {
    saveSuratQuickFillDraft(suratFields);
  }, [suratFields]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Abaikan ralat storan pelayar
    }
  }, [language]);

  const triggerToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const generatedResult = useMemo(() => generatePlanTitle(formData), [formData]);

  const activePbt = useMemo(
    () => SELANGOR_PBTS.find((p) => p.kod === formData.pbtKod) || SELANGOR_PBTS[0],
    [formData.pbtKod],
  );

  const activeWorkOption = useMemo(
    () => WORK_TYPE_OPTIONS.find((w) => w.value === formData.jenisKerja) || WORK_TYPE_OPTIONS[0],
    [formData.jenisKerja],
  );

  const handleNavigate = useCallback((view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleFieldChange = useCallback(
    <K extends keyof TitleFormData>(field: K, value: TitleFormData[K]) => {
      setFormData((prev) => {
        const next = { ...prev, [field]: value };
        if (field === 'jenisKerja') {
          next.jenisBangunan = normalizeBuildingForWorkType(
            value as WorkType,
            prev.jenisBangunan,
          );
        }
        return next;
      });
    },
    [],
  );

  // Klik mana-mana PBT di halaman pertama -> buka halaman pilihan 4 kategori
  const handleSelectPbtFromHome = useCallback(
    (pbt: PbtInfo) => {
      setInspectedPbt(pbt);
      if (pbt.status === PbtStatus.AKTIF) {
        setFormData((prev) => ({ ...prev, pbtKod: pbt.kod }));
      }
      handleNavigate('category');
    },
    [handleNavigate],
  );

  // Klik salah satu pilihan di bawah PELAN BANGUNAN -> terus ke halaman Borang Pelan
  const handleChooseWorkType = useCallback(
    (pbt: PbtInfo, workType: WorkType) => {
      if (pbt.status !== PbtStatus.AKTIF) {
        setInspectedPbt(pbt);
        triggerToast(copy.treeUpcomingNotice);
        return;
      }

      setFormData((prev) => ({
        ...prev,
        pbtKod: pbt.kod,
        jenisKerja: workType,
        jenisBangunan: normalizeBuildingForWorkType(workType, prev.jenisBangunan),
      }));
      setShowErrors(false);
      handleNavigate('generator');
    },
    [copy.treeUpcomingNotice, handleNavigate, triggerToast],
  );

  const handleSwitchToMbsa = useCallback(() => {
    const mbsa = SELANGOR_PBTS[0];
    setInspectedPbt(mbsa);
    setFormData((prev) => ({ ...prev, pbtKod: mbsa.kod }));
  }, []);

  // Simpan rekod dan buka halaman berasingan "Tajuk Pelan Rasmi"
  const handleGenerateAndPreview = useCallback(() => {
    if (!generatedResult.validation.isValid) {
      setShowErrors(true);
      triggerToast(copy.toastMissingFields);
      return;
    }

    setShowErrors(false);
    const newItem: ProjectHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      pbtKod: formData.pbtKod,
      jenisKerja: formData.jenisKerja,
      tajukPenuh: generatedResult.tajukPenuh,
      jumlahAksara: generatedResult.jumlahAksara,
      formData: { ...formData },
    };

    setHistory((prev) => {
      const updated = [newItem, ...prev.filter((item) => item.tajukPenuh !== newItem.tajukPenuh)];
      saveProjectHistory(updated);
      return updated;
    });

    triggerToast(copy.toastSaved);
    handleNavigate('preview');
  }, [copy.toastMissingFields, copy.toastSaved, formData, generatedResult, handleNavigate, triggerToast]);

  const handleResetForm = useCallback(() => {
    setFormData((prev) => ({
      ...INITIAL_FORM_DATA,
      pbtKod: prev.pbtKod,
      jenisKerja: prev.jenisKerja,
    }));
    setShowErrors(false);
    triggerToast(copy.toastClearedForm);
  }, [copy.toastClearedForm, triggerToast]);

  const handleCopyText = useCallback(
    async (text: string, label: string = copy.toastCopied) => {
      try {
        await navigator.clipboard.writeText(text);
        triggerToast(label);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        triggerToast(label);
      }
    },
    [copy.toastCopied, triggerToast],
  );

  const handleSelectPreset = useCallback(
    (preset: SamplePreset) => {
      const matchedPbt = SELANGOR_PBTS.find((p) => p.kod === preset.data.pbtKod) || SELANGOR_PBTS[0];
      setInspectedPbt(matchedPbt);
      setFormData({ ...preset.data });
      setShowErrors(false);
      handleNavigate('preview');
      const label = language === 'ms' ? preset.labelMs : preset.labelEn;
      triggerToast(`${copy.toastLoadedSample} ${label}`);
    },
    [copy.toastLoadedSample, handleNavigate, language, triggerToast],
  );

  const handleCycleSample = useCallback(() => {
    const preset = SAMPLE_PRESETS[presetIndex % SAMPLE_PRESETS.length];
    setPresetIndex((prev) => prev + 1);
    handleSelectPreset(preset);
  }, [handleSelectPreset, presetIndex]);

  const handleLoadHistoryItem = useCallback(
    (item: ProjectHistoryItem) => {
      const matchedPbt = SELANGOR_PBTS.find((p) => p.kod === item.formData.pbtKod) || SELANGOR_PBTS[0];
      setInspectedPbt(matchedPbt);
      setFormData({ ...item.formData });
      setShowErrors(false);
      handleNavigate('preview');
      triggerToast(copy.toastLoadedHistory);
    },
    [copy.toastLoadedHistory, handleNavigate, triggerToast],
  );

  const handleDeleteHistoryItem = useCallback(
    (id: string) => {
      setHistory((prev) => {
        const updated = prev.filter((item) => item.id !== id);
        saveProjectHistory(updated);
        return updated;
      });
      triggerToast(copy.toastDeletedHistory);
    },
    [copy.toastDeletedHistory, triggerToast],
  );

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    saveProjectHistory([]);
    triggerToast(copy.toastClearedHistory);
  }, [copy.toastClearedHistory, triggerToast]);

  const handleSaveSuratProfile = useCallback(
    (fieldsToSave: SuratQuickFillFields) => {
      const label =
        fieldsToSave.namaProjek.trim() ||
        fieldsToSave.namaFirma.trim() ||
        fieldsToSave.namaPemilik.trim() ||
        fieldsToSave.rujukanKami.trim() ||
        (language === 'ms' ? 'Profil Tanpa Tajuk' : 'Untitled Profile');

      const newProfile: SavedSuratProfile = {
        id: `surat_${Date.now()}`,
        createdAt: new Date().toISOString(),
        label,
        fields: { ...fieldsToSave },
      };

      setSavedSuratProfiles((prev) => {
        const updated = [newProfile, ...prev];
        saveSavedSuratProfiles(updated);
        return updated;
      });

      triggerToast(
        language === 'ms'
          ? 'Maklumat surat disimpan ke Save Folder'
          : 'Letter details saved to Save Folder',
      );
    },
    [language, triggerToast],
  );

  const handleLoadSuratProfile = useCallback(
    (profile: SavedSuratProfile) => {
      setSuratFields({ ...profile.fields });
      handleNavigate('templat-surat');
      triggerToast(
        language === 'ms'
          ? 'Maklumat tersimpan dimuatkan ke Templat Surat'
          : 'Saved details loaded into Letter Templates',
      );
    },
    [handleNavigate, language, triggerToast],
  );

  const handleDeleteSuratProfile = useCallback(
    (id: string) => {
      setSavedSuratProfiles((prev) => {
        const updated = prev.filter((item) => item.id !== id);
        saveSavedSuratProfiles(updated);
        return updated;
      });
      triggerToast(language === 'ms' ? 'Profil tersimpan dipadam' : 'Saved profile deleted');
    },
    [language, triggerToast],
  );

  const handleClearSuratProfiles = useCallback(() => {
    setSavedSuratProfiles([]);
    saveSavedSuratProfiles([]);
    triggerToast(
      language === 'ms' ? 'Semua profil dalam Save Folder dipadam' : 'Save Folder cleared',
    );
  }, [language, triggerToast]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0E0E0E] overflow-x-hidden">
      <Header
        activeView={activeView}
        copy={copy}
        historyCount={history.length}
        savedFolderCount={savedSuratProfiles.length}
        onNavigate={handleNavigate}
        onLoadSample={handleCycleSample}
      />

      <main className="flex-1">
        {/* HALAMAN 1: UTAMA (Senarai PBT sahaja) */}
        {activeView === 'home' && (
          <HomePbtPage
            language={language}
            copy={copy}
            onSelectPbt={handleSelectPbtFromHome}
          />
        )}

        {/* HALAMAN PENGENALAN */}
        {activeView === 'pengenalan' && (
          <IntroductionView
            language={language}
            onStartNow={() => handleNavigate('home')}
            onViewDirectory={() => handleNavigate('direktori')}
          />
        )}

        {/* HALAMAN 2: PILIHAN KATEGORI */}
        {activeView === 'category' && (
          <CategorySelectionPage
            selectedPbt={inspectedPbt}
            selectedWorkType={formData.jenisKerja}
            language={language}
            copy={copy}
            onBackToPbtList={() => handleNavigate('home')}
            onChooseWorkType={handleChooseWorkType}
            onSwitchToMbsa={handleSwitchToMbsa}
          />
        )}

        {/* HALAMAN 3: BORANG PELAN */}
        {activeView === 'generator' && (
          <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0E0E0E]">
              <button
                type="button"
                onClick={() => handleNavigate('category')}
                className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.backToCategories}</span>
              </button>

              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#525252]">
                {copy.step3FormBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Kolum Kiri (1–4): Ringkasan Konteks PBT & Jenis Kerja */}
              <aside className="lg:col-span-4 border border-[#0E0E0E] bg-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#0E0E0E] bg-[#0E0E0E] px-5 py-3 text-[#FFFFFF]">
                  <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em]">
                    {activePbt.kod} · {copy.treeCategoryTitle}
                  </span>
                  <span className="font-mono-tech text-[11px] font-bold uppercase">
                    {copy.pbtActiveBadge}
                  </span>
                </div>

                <div className="p-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-12 w-12 items-center justify-center border shrink-0 overflow-hidden ${
                        hasCustomPbtLogo(activePbt.kod)
                          ? 'border-[#D4D4D0] bg-[#FFFFFF] p-1'
                          : 'border-[#0E0E0E] bg-[#F4F4F1] text-[#0E0E0E]'
                      }`}
                    >
                      <PbtIcon iconKey={activePbt.iconKey} kod={activePbt.kod} className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-mono-tech text-xs font-bold text-[#525252]">
                        {activeWorkOption.kodRasmi}
                      </div>
                      <h1 className="mt-1 font-display text-xl font-extrabold text-[#0E0E0E]">
                        {copy.generatorPageTitle}
                      </h1>
                    </div>
                  </div>

                  <p className="border-t border-[#D4D4D0] pt-4 text-xs leading-relaxed text-[#525252]">
                    {copy.generatorPageSub}
                  </p>
                </div>
              </aside>

              {/* Kolum Kanan (5–12): Borang Input Terstruktur */}
              <div className="lg:col-span-8">
                <TitleForm
                  formData={formData}
                  validation={generatedResult.validation}
                  showErrors={showErrors}
                  language={language}
                  copy={copy}
                  onChange={handleFieldChange}
                  onSubmit={handleGenerateAndPreview}
                  onReset={handleResetForm}
                />
              </div>
            </div>
          </div>
        )}

        {/* HALAMAN 4: TAJUK PELAN RASMI */}
        {activeView === 'preview' && (
          <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0E0E0E]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNavigate('generator')}
                  className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.editFormBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#F4F4F1] px-4 py-2 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.chooseAnotherPbtBtn}</span>
                </button>
              </div>

              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#525252]">
                {copy.step4PrevBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-2 border-t border-[#0E0E0E] pt-4">
                <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#525252]">
                  {formData.pbtKod} · {activeWorkOption.kodRasmi}
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0E0E0E]">
                  {copy.previewPageTitle}
                </h1>
                <p className="text-sm text-[#525252] leading-relaxed">{copy.previewPageSub}</p>
              </div>

              <div className="lg:col-span-8">
                <TitleOutputPanel
                  result={generatedResult}
                  jenisKerja={formData.jenisKerja}
                  pbtKod={formData.pbtKod}
                  language={language}
                  copy={copy}
                  onCopy={handleCopyText}
                  onSelectPreset={handleSelectPreset}
                />
              </div>
            </div>
          </div>
        )}

        {/* HALAMAN 5: DIREKTORI 12 PBT SELANGOR */}
        {activeView === 'direktori' && (
          <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            <PbtDirectoryView
              language={language}
              copy={copy}
              onUseMbsa={() => {
                handleSwitchToMbsa();
                handleNavigate('category');
              }}
            />
          </div>
        )}

        {/* HALAMAN 6: SEJARAH PROJEK TERSIMPAN */}
        {activeView === 'sejarah' && (
          <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            <HistoryView
              items={history}
              language={language}
              copy={copy}
              onCopy={handleCopyText}
              onLoadItem={handleLoadHistoryItem}
              onDeleteItem={handleDeleteHistoryItem}
              onClearAll={handleClearHistory}
              onGoToGenerator={() => handleNavigate('home')}
            />
          </div>
        )}

        {/* HALAMAN 7: TERMA & SYARAT */}
        {activeView === 'terma' && (
          <TermsView language={language} onBackHome={() => handleNavigate('home')} />
        )}

        {/* HALAMAN 8: TEMPLAT SURAT RASMI */}
        {activeView === 'templat-surat' && (
          <SuratRasmiView
            language={language}
            fields={suratFields}
            onChangeFields={setSuratFields}
            onSaveProfile={handleSaveSuratProfile}
            onCopy={handleCopyText}
          />
        )}

        {/* HALAMAN 9: SAVE FOLDER */}
        {activeView === 'save-folder' && (
          <SaveFolderView
            profiles={savedSuratProfiles}
            language={language}
            onLoadProfile={handleLoadSuratProfile}
            onDeleteProfile={handleDeleteSuratProfile}
            onClearAll={handleClearSuratProfiles}
            onGoToTemplates={() => handleNavigate('templat-surat')}
          />
        )}
      </main>

      {/* Footer Monograf 12-Kolum */}
      <footer className="no-print border-t border-[#0E0E0E] bg-[#F4F4F1]">
        <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-2.5">
            <div className="inline-flex items-baseline gap-2.5">
              <span className="font-display text-xl font-extrabold tracking-[-0.03em] text-[#0E0E0E]">
                TITTLE
              </span>
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[#525252]">
                / {copy.phaseTag}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#525252] max-w-sm">
              {copy.footerTagline}
            </p>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#0E0E0E] mb-3">
              {copy.footerNavHeading}
            </h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#525252]">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="inline-flex items-center gap-1.5 hover:text-[#0E0E0E] cursor-pointer"
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.navHome}</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('pengenalan')}
                className="hover:text-[#0E0E0E] cursor-pointer"
              >
                {copy.navIntro}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('templat-surat')}
                className="hover:text-[#0E0E0E] cursor-pointer"
              >
                {copy.navGenerator}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('direktori')}
                className="hover:text-[#0E0E0E] cursor-pointer"
              >
                {copy.navDirectory}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('sejarah')}
                className="hover:text-[#0E0E0E] cursor-pointer"
              >
                {copy.navHistory}
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('terma')}
                className="hover:text-[#0E0E0E] cursor-pointer"
              >
                {copy.navTerms}
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <h3 className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#0E0E0E]">
              {copy.footerScopeHeading}
            </h3>
            <p className="font-mono-tech text-xs text-[#525252]">{copy.footerScopeText}</p>
            <div className="pt-1">
              <div
                role="group"
                aria-label="Language selection Malay or English"
                className="inline-flex items-center border border-[#0E0E0E] bg-[#FFFFFF]"
              >
                <span className="px-2.5 py-1.5 border-r border-[#D4D4D0] text-[#525252]">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <button
                  type="button"
                  onClick={() => setLanguage('ms')}
                  aria-pressed={language === 'ms'}
                  className={`px-3 py-1.5 font-mono-tech text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    language === 'ms'
                      ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#525252] hover:text-[#0E0E0E]'
                  }`}
                >
                  BM
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  className={`border-l border-[#0E0E0E] px-3 py-1.5 font-mono-tech text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    language === 'en'
                      ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#525252] hover:text-[#0E0E0E]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Jalur Hak Cipta & Terma */}
        <div className="border-t border-[#D4D4D0] bg-[#F4F4F1]">
          <div className="mx-auto max-w-[1320px] px-4 py-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-tech text-[11px] font-bold tracking-[0.08em] text-[#0E0E0E]">
              {copy.copyrightText}
            </span>
            <button
              type="button"
              onClick={() => handleNavigate('terma')}
              className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252] hover:text-[#0E0E0E] underline underline-offset-4 cursor-pointer"
            >
              {copy.navTerms}
            </button>
          </div>
        </div>
      </footer>

      <Toast message={toastMessage} />
    </div>
  );
}
