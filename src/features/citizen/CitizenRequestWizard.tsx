import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  ArrowLeft, 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle,
  FileSpreadsheet,
  Layers,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CitizenRequestWizard: React.FC = () => {
  const [searchParams] = useSearchParams();
  const defaultUlpin = searchParams.get('ulpin') || '';
  const { currentUser, parcels, createCitizenRequest } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedUlpin, setSelectedUlpin] = useState(defaultUlpin || parcels[0]?.ulpin || '');
  const [issueType, setIssueType] = useState<'boundary' | 'area' | 'owner_name' | 'land_use' | 'other'>('boundary');
  const [description, setDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string }[]>([
    { name: 'Registry_Sale_Deed_Copy.pdf', size: '2.4 MB' },
  ]);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const selectedParcel = parcels.find(p => p.ulpin === selectedUlpin) || parcels[0];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFiles(prev => [
        ...prev,
        {
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        },
      ]);
    }
  };

  const handleSubmit = () => {
    const id = createCitizenRequest({
      parcelUlpin: selectedUlpin,
      citizenId: currentUser.id,
      citizenName: currentUser.fullName,
      citizenPhone: currentUser.phone,
      issue: issueType,
      description: description || `Discrepancy reported for ${issueType} on parcel ${selectedUlpin}.`,
      attachments: uploadedFiles,
      status: 'submitted',
    });

    setSubmittedId(id);
    setStep(3);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // Confetti fallback
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <button
          onClick={() => (step > 1 && !submittedId ? setStep((step - 1) as any) : navigate('/app'))}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-text"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{submittedId ? 'Return to Home' : 'Back'}</span>
        </button>

        <span className="text-xs text-text-muted font-medium">
          {submittedId ? 'Submission Complete' : `Step ${step} of 3`}
        </span>
      </div>

      {/* Stepper Header */}
      {!submittedId && (
        <div className="grid grid-cols-3 gap-2">
          {[
            { num: 1, title: 'Issue Category' },
            { num: 2, title: 'Evidence & Details' },
            { num: 3, title: 'Review & Submit' },
          ].map(s => (
            <div
              key={s.num}
              className={`p-3 rounded-[var(--radius-sm)] border text-xs transition-colors ${
                step === s.num
                  ? 'bg-accent-soft text-accent border-accent font-semibold'
                  : step > s.num
                  ? 'bg-surface-2 text-ok border-border font-medium'
                  : 'bg-surface text-text-muted border-border'
              }`}
            >
              <span className="block font-mono text-[10px]">0{s.num}.</span>
              <span>{s.title}</span>
            </div>
          ))}
        </div>
      )}

      {/* Step 1: Choose Issue Type & Parcel */}
      {step === 1 && (
        <Card className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-text">Select Land Parcel & Discrepancy Type</h2>
            <p className="text-xs text-text-muted mt-1">
              Choose the parcel and primary discrepancy you would like the revenue officer to review.
            </p>
          </div>

          {/* Parcel Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-text block">Select Target Parcel</label>
            <select
              value={selectedUlpin}
              onChange={e => setSelectedUlpin(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-2.5 text-xs font-mono text-text focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {parcels.map(p => (
                <option key={p.ulpin} value={p.ulpin}>
                  {p.ulpin} — Survey {p.surveyNo} ({p.village}, {p.recordedAreaHa} ha)
                </option>
              ))}
            </select>
          </div>

          {/* Issue Categories Grid */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-text block">Discrepancy Category</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'boundary',
                  title: 'Boundary Mismatch',
                  desc: 'Physical ground bund differs from drone/cadastral line',
                },
                {
                  id: 'area',
                  title: 'Area Calculation Error',
                  desc: 'Measured hectare differs from registered deed/RoR',
                },
                {
                  id: 'owner_name',
                  title: 'Owner Name / Share Rectification',
                  desc: 'Typo or missing co-owner in land title register',
                },
                {
                  id: 'land_use',
                  title: 'Land Use Classification',
                  desc: 'Incorrect tag (e.g. Agricultural vs Residential)',
                },
                {
                  id: 'other',
                  title: 'Other Grievance',
                  desc: 'Unregistered easement, canal drainage, or road encroachment',
                },
              ].map(cat => (
                <div
                  key={cat.id}
                  onClick={() => setIssueType(cat.id as any)}
                  className={`p-3.5 rounded-[var(--radius-sm)] border cursor-pointer transition-all ${
                    issueType === cat.id
                      ? 'bg-accent-soft/50 border-accent text-text'
                      : 'bg-surface-2 border-border text-text hover:border-accent/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-text">{cat.title}</span>
                    <input
                      type="radio"
                      name="issueType"
                      checked={issueType === cat.id}
                      onChange={() => {}}
                      className="accent-accent"
                    />
                  </div>
                  <p className="text-[11px] text-text-muted mt-1">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
            <Button variant="primary" onClick={() => setStep(2)}>
              Continue to Details
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2: Describe and Upload Proof */}
      {step === 2 && (
        <Card className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-text">Describe Grievance & Upload Supporting Proof</h2>
            <p className="text-xs text-text-muted mt-1">
              Provide specific reference numbers, ground facts, and attach documents (Sale Deed, Revenue RoR, or Site Photos).
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-text block">Detailed Description of Discrepancy</label>
            <textarea
              rows={4}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="E.g., The boundary on the eastern side has shifted inward by ~2 meters due to a newly built village drainage channel not reflected in the 2018 cadastral map..."
              className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-3 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Upload Drop Zone */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-text block">
              Upload Proof Documents (PDF, JPG, PNG - Max 10 MB each)
            </label>
            <label className="border-2 border-dashed border-border hover:border-accent/60 bg-surface-2 rounded-[var(--radius)] p-6 flex flex-col items-center justify-center cursor-pointer transition-colors text-center">
              <UploadCloud className="w-8 h-8 text-accent mb-2" />
              <span className="text-xs font-medium text-text">Click or drag files to upload proof</span>
              <span className="text-[11px] text-text-muted mt-0.5">Sale deeds, Khata extracts, survey receipts</span>
              <input type="file" multiple className="hidden" onChange={handleFileUpload} />
            </label>

            {/* Attached Files List */}
            <div className="space-y-2 pt-2">
              {uploadedFiles.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2.5 rounded-[var(--radius-sm)] bg-surface border border-border text-xs"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-accent shrink-0" />
                    <span className="font-medium text-text">{f.name}</span>
                    <span className="text-[10px] text-text-muted font-mono">({f.size})</span>
                  </div>
                  <button
                    onClick={() => setUploadedFiles(prev => prev.filter((_, idx) => idx !== i))}
                    className="text-danger hover:underline text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
              Review & Submit Request
            </Button>
          </div>
        </Card>
      )}

      {/* Step 3: Success Confirmation with Live Tracking */}
      {step === 3 && submittedId && (
        <Card className="space-y-6 text-center py-8">
          <div className="w-14 h-14 rounded-full bg-ok-soft border border-ok/30 text-ok flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-xl font-bold text-text">Correction Request Submitted Successfully!</h2>
            <p className="text-xs text-text-muted">
              Your grievance has been logged in the state revenue verification portal.
            </p>
          </div>

          <div className="max-w-md mx-auto p-4 rounded-[var(--radius)] bg-surface-2 border border-border text-left space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-muted">Request Tracking ID</span>
              <span className="font-mono font-bold text-accent">{submittedId}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-muted">Target Parcel ULPIN</span>
              <span className="font-mono font-medium text-text">{selectedUlpin}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-muted">Category</span>
              <span className="font-semibold text-text capitalize">{issueType.replace('_', ' ')}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-muted">Expected Resolution</span>
              <span className="font-medium text-ok">7-10 Working Days</span>
            </div>
          </div>

          {/* Tracking Pipeline Visual */}
          <div className="max-w-md mx-auto pt-2">
            <span className="text-xs font-semibold text-text block mb-3 text-left">
              Verification Workflow
            </span>
            <div className="grid grid-cols-4 gap-1 text-[10px] text-center font-medium">
              <div className="p-2 bg-accent-soft text-accent rounded-[var(--radius-sm)] border border-accent/30 font-semibold">
                1. Submitted
              </div>
              <div className="p-2 bg-surface-2 text-text-muted rounded-[var(--radius-sm)] border border-border">
                2. Officer Review
              </div>
              <div className="p-2 bg-surface-2 text-text-muted rounded-[var(--radius-sm)] border border-border">
                3. Field DGPS
              </div>
              <div className="p-2 bg-surface-2 text-text-muted rounded-[var(--radius-sm)] border border-border">
                4. Resolved
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-4">
            <Button variant="secondary" onClick={() => navigate('/app/requests')}>
              View My Requests
            </Button>
            <Button variant="primary" onClick={() => navigate('/app')}>
              Back to Citizen Home
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
