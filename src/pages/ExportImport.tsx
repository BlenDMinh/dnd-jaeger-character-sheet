import { useRef, useState } from "react";
import { type SheetState, type SaveData, toSaveData } from "../data/state";
import { CHARACTER } from "../data/character";

interface Props {
  state: SheetState;
  onImport: (data: SaveData) => void;
}

export default function ExportImport({ state, onImport }: Props) {
  const [importText, setImportText] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // ── Export ──────────────────────────────────────────────────
  function handleExport() {
    const json = JSON.stringify(toSaveData(state), null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${CHARACTER.name.toLowerCase()}-sheet.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ── Import from text ────────────────────────────────────────
  function handleLoad() {
    setError("");
    setSuccess("");
    try {
      const data = JSON.parse(importText) as SaveData;
      if (data.version !== 1) throw new Error("Unknown save version.");
      onImport(data);
      setSuccess("Character loaded successfully.");
      setImportText("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON.");
    }
  }

  // ── Import from file ────────────────────────────────────────
  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    setError("");
    setSuccess("");
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string) as SaveData;
        if (data.version !== 1) throw new Error("Unknown save version.");
        onImport(data);
        setSuccess(`Loaded from "${file.name}".`);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not read file.");
      }
      // reset so the same file can be re-imported
      if (fileRef.current) fileRef.current.value = "";
    };
    reader.readAsText(file);
  }

  const previewJson = JSON.stringify(toSaveData(state), null, 2);

  return (
    <div className="sheet ei-sheet">
      {/* ── Export ── */}
      <div className="ei-section section-card">
        <div className="ei-section-inner">
          <h2 className="ei-heading">Export</h2>
          <p className="ei-desc">
            Download a snapshot of all your current sheet data as a{" "}
            <code>.json</code> file.
          </p>
          <button className="ei-btn ei-btn-export" onClick={handleExport}>
            Download JSON
          </button>
          <pre className="ei-preview">{previewJson}</pre>
        </div>
        <div className="section-title">Export</div>
      </div>

      {/* ── Import ── */}
      <div className="ei-section section-card">
        <div className="ei-section-inner">
          <h2 className="ei-heading">Import</h2>

          <p className="ei-desc">
            Upload a <code>.json</code> file exported from this sheet:
          </p>
          <label className="ei-file-label">
            <input
              ref={fileRef}
              type="file"
              accept=".json,application/json"
              className="ei-file-input"
              onChange={handleFile}
            />
            Choose file…
          </label>

          <p className="ei-desc" style={{ marginTop: 20 }}>
            Or paste JSON directly:
          </p>
          <textarea
            className="ei-paste"
            value={importText}
            placeholder={'{\n  "version": 1,\n  …\n}'}
            onChange={(e) => {
              setImportText(e.target.value);
              setError("");
              setSuccess("");
            }}
            rows={10}
          />
          <button
            className="ei-btn ei-btn-import"
            onClick={handleLoad}
            disabled={!importText.trim()}
          >
            Load JSON
          </button>

          {error && <p className="ei-msg ei-msg-error">{error}</p>}
          {success && <p className="ei-msg ei-msg-ok">{success}</p>}
        </div>
        <div className="section-title">Import</div>
      </div>
    </div>
  );
}
