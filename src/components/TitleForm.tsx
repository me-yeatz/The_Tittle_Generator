import { ArrowRight, RotateCcw } from 'lucide-react';
import { FormEvent } from 'react';
import {
  BUILDING_TYPE_OPTIONS,
  PERMIT_BUILDING_OPTIONS,
  TEMPORARY_BUILDING_OPTIONS,
  TEMPORARY_STRUCTURE_OPTIONS,
  WORK_TYPE_OPTIONS,
} from '../data/pbtData';
import { UiCopy } from '../i18n/translations';
import { Language, TitleFormData, ValidationResult, WorkType } from '../types/tittle';

interface TitleFormProps {
  formData: TitleFormData;
  validation: ValidationResult;
  showErrors: boolean;
  language: Language;
  copy: UiCopy;
  onChange: <K extends keyof TitleFormData>(field: K, value: TitleFormData[K]) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function TitleForm({
  formData,
  validation,
  showErrors,
  language,
  copy,
  onChange,
  onSubmit,
  onReset,
}: TitleFormProps) {
  const isAlteration = formData.jenisKerja === WorkType.TAMBAHAN_UBAHSUAI;
  const isPermit = formData.jenisKerja === WorkType.PERMIT_SEMENTARA;
  const isTemporaryBuilding = formData.jenisKerja === WorkType.BANGUNAN_SEMENTARA;
  const hideLot = isAlteration || isPermit || isTemporaryBuilding;
  const requireHouseNo = hideLot;

  const hasError = (field: keyof TitleFormData) =>
    showErrors && validation.missingFields.some((item) => item.field === field);

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      className="border border-[#0E0E0E] bg-[#FFFFFF] divide-y divide-[#0E0E0E]"
    >
      {/* Bahagian 01: Butiran Kerja */}
      <fieldset className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#D4D4D0]">
          <legend className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#0E0E0E]">
            {copy.formSec1}
          </legend>
          <span className="font-mono-tech text-[11px] font-medium text-[#737373]">
            {copy.formRequiredHint}
          </span>
        </div>

        {/* Jenis Kerja* */}
        <div>
          <label className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2.5">
            {copy.formWorkType} <span className="text-[#B91C1C]">*</span>
          </label>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#0E0E0E]"
            role="radiogroup"
            aria-label={copy.formWorkType}
          >
            {WORK_TYPE_OPTIONS.map((option) => {
              const active = formData.jenisKerja === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChange('jenisKerja', option.value as WorkType)}
                  className={`border-r border-b border-[#0E0E0E] px-3.5 py-3 text-center font-mono-tech text-[11px] font-bold transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E0E0E] ${
                    active
                      ? 'bg-[#0E0E0E] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#0E0E0E] hover:bg-[#F4F4F1]'
                  }`}
                >
                  <span className="block whitespace-nowrap truncate">{option.kodRasmi}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Jenis Binaan Sementara* — khusus PERMIT SEMENTARA */}
        {isPermit && (
          <div>
            <label
              htmlFor="jenisBinaanSementara"
              className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
            >
              {copy.formTemporaryStructure} <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              id="jenisBinaanSementara"
              type="text"
              list="temporary-structure-options"
              value={formData.jenisBinaanSementara}
              onChange={(e) => onChange('jenisBinaanSementara', e.target.value)}
              placeholder={copy.formTemporaryStructurePlaceholder}
              aria-invalid={hasError('jenisBinaanSementara')}
              className={`swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
                hasError('jenisBinaanSementara') ? 'swiss-input-error' : ''
              }`}
            />
            <datalist id="temporary-structure-options">
              {TEMPORARY_STRUCTURE_OPTIONS.map((option) => (
                <option key={option} value={option} />
              ))}
            </datalist>
            {hasError('jenisBinaanSementara') && (
              <p className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[#B91C1C]">
                {copy.formTemporaryStructureErr}
              </p>
            )}
          </div>
        )}

        {/* Bangunan Sementara — jenis & tujuan (khusus BANGUNAN SEMENTARA) */}
        {isTemporaryBuilding && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="jenisBangunanSementara"
                className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
              >
                {copy.formTemporaryBuilding} <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="jenisBangunanSementara"
                type="text"
                list="temporary-building-options"
                value={formData.jenisBangunanSementara}
                onChange={(e) => onChange('jenisBangunanSementara', e.target.value)}
                placeholder={copy.formTemporaryBuildingPlaceholder}
                aria-invalid={hasError('jenisBangunanSementara')}
                className={`swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
                  hasError('jenisBangunanSementara') ? 'swiss-input-error' : ''
                }`}
              />
              <datalist id="temporary-building-options">
                {TEMPORARY_BUILDING_OPTIONS.map((option) => (
                  <option key={option} value={option} />
                ))}
              </datalist>
              {hasError('jenisBangunanSementara') && (
                <p className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[#B91C1C]">
                  {copy.formTemporaryBuildingErr}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="tujuanBangunanSementara"
                className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
              >
                {copy.formTemporaryBuildingPurpose} <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="tujuanBangunanSementara"
                type="text"
                value={formData.tujuanBangunanSementara}
                onChange={(e) => onChange('tujuanBangunanSementara', e.target.value)}
                placeholder={copy.formTemporaryBuildingPurposePlaceholder}
                aria-invalid={hasError('tujuanBangunanSementara')}
                className={`swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
                  hasError('tujuanBangunanSementara') ? 'swiss-input-error' : ''
                }`}
              />
              {hasError('tujuanBangunanSementara') && (
                <p className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[#B91C1C]">
                  {copy.formTemporaryBuildingPurposeErr}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Jenis Bangunan / Rumah — tidak digunakan untuk BANGUNAN SEMENTARA */}
        {!isTemporaryBuilding && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            {/* Jenis Bangunan / Rumah* */}
            <div className="sm:col-span-8">
            <label
              htmlFor="jenisBangunan"
              className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
            >
              {isPermit
                ? copy.formExistingBuilding
                : isAlteration
                  ? copy.formHouseType
                  : copy.formBuildingType}{' '}
              <span className="text-[#B91C1C]">*</span>
            </label>
            <select
              id="jenisBangunan"
              value={formData.jenisBangunan}
              onChange={(e) => onChange('jenisBangunan', e.target.value)}
              className={`swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
                hasError('jenisBangunan') ? 'swiss-input-error' : ''
              }`}
            >
              {isPermit
                ? PERMIT_BUILDING_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))
                : BUILDING_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {language === 'ms'
                        ? `${opt.labelMs} (${opt.kategoriMs})`
                        : `${opt.labelEn} (${opt.kategoriEn})`}
                    </option>
                  ))}
            </select>
          </div>

          {/* Bilangan Tingkat */}
          <div className="sm:col-span-4">
            <label
              htmlFor="bilanganTingkat"
              className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
            >
              {isPermit ? copy.formStoreysExisting : copy.formStoreys}
            </label>
            <input
              id="bilanganTingkat"
              type="text"
              value={formData.bilanganTingkat}
              onChange={(e) => onChange('bilanganTingkat', e.target.value)}
              placeholder={copy.formStoreysPlaceholder}
              className="swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px]"
            />
          </div>
        </div>
        )}
      </fieldset>

      {/* Bahagian 02: Butiran Lot / Premis & Lokasi */}
      <fieldset className="p-6 sm:p-8 space-y-6">
        <div className="pb-3 border-b border-[#D4D4D0]">
          <legend className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#0E0E0E]">
            {hideLot ? copy.formSec2Alteration : copy.formSec2Lot}
          </legend>
        </div>

        <div className={`grid grid-cols-1 ${hideLot ? '' : 'sm:grid-cols-2'} gap-5`}>
          {/* No. Lot / PT* (disembunyikan untuk TAMBAHAN DAN PINDAAN & PERMIT SEMENTARA) */}
          {!hideLot && (
            <div>
              <label
                htmlFor="noLot"
                className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
              >
                {copy.formLotNo} <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="noLot"
                type="text"
                value={formData.noLot}
                onChange={(e) => onChange('noLot', e.target.value)}
                placeholder={copy.formLotPlaceholder}
                aria-invalid={hasError('noLot')}
                className={`swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
                  hasError('noLot') ? 'swiss-input-error' : ''
                }`}
              />
              {hasError('noLot') && (
                <p className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[#B91C1C]">
                  {copy.formLotErr}
                </p>
              )}
            </div>
          )}

          {/* No. Rumah / Pintu (Wajib untuk TAMBAHAN DAN PINDAAN, Pilihan untuk Cadangan Baru) */}
          <div>
            <label
              htmlFor="noRumah"
              className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
            >
              {copy.formHouseNo} {requireHouseNo && <span className="text-[#B91C1C]">*</span>}
            </label>
            <input
              id="noRumah"
              type="text"
              value={formData.noRumah}
              onChange={(e) => onChange('noRumah', e.target.value)}
              placeholder={
                requireHouseNo
                  ? copy.formHousePlaceholderRequired
                  : copy.formHousePlaceholderOptional
              }
              aria-invalid={hasError('noRumah')}
              className={`swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
                hasError('noRumah') ? 'swiss-input-error' : ''
              }`}
            />
            {hasError('noRumah') && (
              <p className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[#B91C1C]">
                {copy.formHouseErr}
              </p>
            )}
          </div>
        </div>

        <div className={`grid grid-cols-1 ${isPermit ? '' : 'sm:grid-cols-2'} gap-5`}>
          {/* Nama Jalan* */}
          <div>
            <label
              htmlFor="namaJalan"
              className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
            >
              {copy.formStreet} <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              id="namaJalan"
              type="text"
              value={formData.namaJalan}
              onChange={(e) => onChange('namaJalan', e.target.value)}
              placeholder={copy.formStreetPlaceholder}
              aria-invalid={hasError('namaJalan')}
              className={`swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
                hasError('namaJalan') ? 'swiss-input-error' : ''
              }`}
            />
            {hasError('namaJalan') && (
              <p className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[#B91C1C]">
                {copy.formStreetErr}
              </p>
            )}
          </div>

          {/* Nama Taman / Kawasan — tidak digunakan dalam format PERMIT SEMENTARA */}
          {!isPermit && (
            <div>
              <label
                htmlFor="namaTaman"
                className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
              >
                {copy.formTaman}
              </label>
              <input
                id="namaTaman"
                type="text"
                value={formData.namaTaman}
                onChange={(e) => onChange('namaTaman', e.target.value)}
                placeholder={copy.formTamanPlaceholder}
                className="swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px]"
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Seksyen / Mukim */}
          <div>
            <label
              htmlFor="seksyen"
              className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
            >
              {copy.formSection}
            </label>
            <input
              id="seksyen"
              type="text"
              value={formData.seksyen}
              onChange={(e) => onChange('seksyen', e.target.value)}
              placeholder={copy.formSectionPlaceholder}
              className="swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px]"
            />
          </div>

          {/* Poskod* */}
          <div>
            <label
              htmlFor="poskod"
              className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
            >
              {copy.formPostcode} <span className="text-[#B91C1C]">*</span>
            </label>
            <input
              id="poskod"
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={formData.poskod}
              onChange={(e) => onChange('poskod', e.target.value)}
              placeholder="40470"
              aria-invalid={hasError('poskod')}
              className={`swiss-input font-mono-tech w-full px-3.5 py-2.5 text-sm font-semibold min-h-[44px] ${
                hasError('poskod') ? 'swiss-input-error' : ''
              }`}
            />
            {hasError('poskod') && (
              <p className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[#B91C1C]">
                {copy.formPostcodeErr}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Bahagian 03: Butiran Pemilik / Penyewa Bangunan */}
      <fieldset className="p-6 sm:p-8 space-y-5">
        <div className="pb-3 border-b border-[#D4D4D0]">
          <legend className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#0E0E0E]">
            {copy.formSec3}
          </legend>
        </div>

        <div>
          <label
            htmlFor="namaPemilik"
            className="block font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#0E0E0E] mb-2"
          >
            {copy.formOwner} <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="namaPemilik"
            type="text"
            value={formData.namaPemilik}
            onChange={(e) => onChange('namaPemilik', e.target.value)}
            placeholder={copy.formOwnerPlaceholder}
            aria-invalid={hasError('namaPemilik')}
            className={`swiss-input w-full px-3.5 py-2.5 text-sm font-medium min-h-[44px] ${
              hasError('namaPemilik') ? 'swiss-input-error' : ''
            }`}
          />
          {hasError('namaPemilik') && (
            <p className="mt-1.5 font-mono-tech text-[11px] font-semibold text-[#B91C1C]">
              {copy.formOwnerErr}
            </p>
          )}
        </div>
      </fieldset>

      {/* Butang Tindakan Borang */}
      <div className="bg-[#F4F4F1] px-6 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 border border-[#0E0E0E] bg-[#FFFFFF] px-4 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] text-[#0E0E0E] transition-colors duration-150 hover:bg-[#0E0E0E] hover:text-[#FFFFFF] cursor-pointer min-h-[44px] whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.formReset}</span>
        </button>

        <button
          type="submit"
          className="group inline-flex items-center gap-3 border border-[#0E0E0E] bg-[#0E0E0E] px-6 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors duration-150 hover:bg-[#262626] cursor-pointer min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
        >
          <span>{copy.formSubmit}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </form>
  );
}
