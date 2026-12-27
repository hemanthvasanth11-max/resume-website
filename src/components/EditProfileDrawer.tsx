import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import type { ProfileData } from '../data/profile';

interface EditProfileDrawerProps {
  open: boolean;
  profile: ProfileData;
  onClose: () => void;
  onSave: (next: ProfileData) => void;
  onReset: () => void;
  onExportJson: () => void;
}

type EditorTab = 'identity' | 'biodata' | 'education' | 'backup';

export function EditProfileDrawer({
  open,
  profile,
  onClose,
  onSave,
  onReset,
  onExportJson,
}: EditProfileDrawerProps) {
  const [tab, setTab] = useState<EditorTab>('identity');
  const [draft, setDraft] = useState<ProfileData>(profile);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const updateBioField = <K extends keyof ProfileData['bioData']>(
    key: K,
    value: ProfileData['bioData'][K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      bioData: { ...prev.bioData, [key]: value },
    }));
  };

  const handleSave = () => {
    onSave({
      ...draft,
      bioData: {
        ...draft.bioData,
        fullName: draft.bioData.fullName || draft.name,
      },
    });
    onClose();
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as ProfileData;
        if (!parsed.name || !parsed.bioData) {
          setImportError('Invalid dossier JSON file.');
          return;
        }
        setDraft(parsed);
        onSave(parsed);
        setImportError(null);
        onClose();
      } catch {
        setImportError('Could not read JSON. Please check the file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const inputClass =
    'w-full px-3 py-2 text-[13.5px] text-[#111315] bg-[#FFFFFF] border border-[#D4D6D0] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 rounded-md outline-none';
  const labelClass = 'block text-[12px] font-medium text-[#525866] mb-1';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit resume and bio-data profile"
      className="no-print fixed inset-0 z-50 flex justify-end bg-[#111315]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] h-full bg-[#FFFFFF] border-l border-[#E2E3DF] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E3DF] flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-[19px] font-semibold text-[#111315]">
              Edit Profile &amp; Bio-Data
            </h2>
            <p className="text-[12.5px] text-[#666E7A]">
              Changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#111315] hover:bg-[#F1F2EE] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="px-6 py-3 border-b border-[#E2E3DF] bg-[#F8F8F6] flex items-center gap-1 overflow-x-auto">
          {(
            [
              ['identity', 'Overview'],
              ['biodata', 'Bio-Data'],
              ['education', 'Education'],
              ['backup', 'Backup'],
            ] as [EditorTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 text-[12.5px] font-medium rounded-[4px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                  : 'text-[#525866] hover:text-[#111315]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {tab === 'identity' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Display Name</label>
                  <input
                    className={inputClass}
                    value={draft.name}
                    onChange={(e) => {
                      updateField('name', e.target.value);
                      updateBioField('fullName', e.target.value);
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    className={inputClass}
                    value={draft.location}
                    onChange={(e) => updateField('location', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Professional Headline</label>
                <input
                  className={inputClass}
                  value={draft.headline}
                  onChange={(e) => updateField('headline', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Hero Tagline</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={draft.tagline}
                  onChange={(e) => updateField('tagline', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Career Summary (Resume)</label>
                <textarea
                  rows={4}
                  className={inputClass}
                  value={draft.summary}
                  onChange={(e) => updateField('summary', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    className={inputClass}
                    value={draft.email}
                    onChange={(e) => updateField('email', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Phone</label>
                  <input
                    className={inputClass}
                    value={draft.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>GitHub</label>
                  <input
                    className={inputClass}
                    value={draft.github}
                    onChange={(e) => updateField('github', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>LinkedIn</label>
                  <input
                    className={inputClass}
                    value={draft.linkedin}
                    onChange={(e) => updateField('linkedin', e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {tab === 'biodata' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Register / Roll Number</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.registerNumber}
                    onChange={(e) => updateBioField('registerNumber', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Date of Birth</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.dateOfBirth}
                    onChange={(e) => updateBioField('dateOfBirth', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Gender</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.gender}
                    onChange={(e) => updateBioField('gender', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Nationality</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.nationality}
                    onChange={(e) => updateBioField('nationality', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Blood Group</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.bloodGroup}
                    onChange={(e) => updateBioField('bloodGroup', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Marital Status</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.maritalStatus}
                    onChange={(e) => updateBioField('maritalStatus', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Father&apos;s Name</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.fatherName}
                    onChange={(e) => updateBioField('fatherName', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Father&apos;s Occupation</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.fatherOccupation}
                    onChange={(e) => updateBioField('fatherOccupation', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Mother&apos;s Name</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.motherName}
                    onChange={(e) => updateBioField('motherName', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Mother&apos;s Occupation</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.motherOccupation}
                    onChange={(e) => updateBioField('motherOccupation', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Permanent Address</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={draft.bioData.permanentAddress}
                  onChange={(e) => updateBioField('permanentAddress', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Declaration Place</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.declarationPlace}
                    onChange={(e) => updateBioField('declarationPlace', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Declaration Date</label>
                  <input
                    className={inputClass}
                    value={draft.bioData.declarationDate}
                    onChange={(e) => updateBioField('declarationDate', e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {tab === 'education' && (
            <div className="space-y-6">
              {draft.education.map((edu, idx) => (
                <div
                  key={edu.id}
                  className="pb-5 border-b border-[#E2E3DF] space-y-3"
                >
                  <p className="text-[12px] font-semibold text-[#525866]">
                    Entry 0{idx + 1}
                  </p>
                  <input
                    className={inputClass}
                    value={edu.degree}
                    placeholder="Degree"
                    onChange={(e) => {
                      const next = [...draft.education];
                      next[idx] = { ...edu, degree: e.target.value };
                      updateField('education', next);
                    }}
                  />
                  <input
                    className={inputClass}
                    value={edu.institution}
                    placeholder="Institution"
                    onChange={(e) => {
                      const next = [...draft.education];
                      next[idx] = { ...edu, institution: e.target.value };
                      updateField('education', next);
                    }}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      className={inputClass}
                      value={edu.year}
                      placeholder="Year"
                      onChange={(e) => {
                        const next = [...draft.education];
                        next[idx] = { ...edu, year: e.target.value };
                        updateField('education', next);
                      }}
                    />
                    <input
                      className={inputClass}
                      value={edu.score}
                      placeholder="CGPA / %"
                      onChange={(e) => {
                        const next = [...draft.education];
                        next[idx] = { ...edu, score: e.target.value };
                        updateField('education', next);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'backup' && (
            <div className="space-y-5">
              <p className="text-[14px] leading-[1.6] text-[#4B525C]">
                Export your edited resume and bio-data as a portable JSON file, import an existing backup, or reset back to the default sample record.
              </p>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={onExportJson}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-[#111315] bg-[#FFFFFF] border border-[#D4D6D0] hover:border-[#111315] rounded-md transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download JSON Backup</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-[#111315] bg-[#FFFFFF] border border-[#D4D6D0] hover:border-[#111315] rounded-md transition-colors cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Import JSON Backup</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                {importError && (
                  <p className="text-[12.5px] text-[#B91C1C]">{importError}</p>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    onClose();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-[#B91C1C] bg-[#FFFFFF] border border-[#FECACA] hover:bg-[#FEF2F2] rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset to Default Sample Data</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E2E3DF] bg-[#F8F8F6] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-[13.5px] font-medium text-[#4B525C] hover:text-[#111315] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 text-[13.5px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
