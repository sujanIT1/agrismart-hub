import { useState } from "react";
import { cropOptions, seasonOptions, cropDatabase } from "../data/cropData";
import "./CropSuggestions.css";

export default function CropSuggestions() {
  const [selectedCrop, setSelectedCrop]     = useState("");
  const [selectedSeason, setSelectedSeason] = useState("");
  const [result, setResult]                 = useState(null);
  const [warning, setWarning]               = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setWarning("");

    if (!selectedCrop || !selectedSeason) {
      setWarning("Please select both a crop and a season before submitting.");
      return;
    }

    const data = cropDatabase[selectedCrop];
    const seasonMatch = data.bestSeasons.includes(selectedSeason);

    setResult({ ...data, selectedSeason, seasonMatch });

    // smooth scroll to results
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleReset = () => {
    setSelectedCrop("");
    setSelectedSeason("");
    setResult(null);
    setWarning("");
  };

  return (
    <div className="crops-page">
      {/* Header */}
      <div className="crops-header">
        <div className="container">
          <h1 className="section-title">🌱 Crop Suggestions</h1>
          <p className="section-subtitle">
            Select your crop and growing season to receive fertilizer recommendations and expert planting advice.
          </p>
        </div>
      </div>

      <div className="container crops-body">
        {/* Form Card */}
        <div className="form-card">
          <h2 className="form-title">Tell us about your crop</h2>
          <form onSubmit={handleSubmit} className="crop-form">
            <div className="form-row">
              {/* Crop Select */}
              <div className="form-group">
                <label htmlFor="crop">Select Crop</label>
                <div className="select-wrapper">
                  <select
                    id="crop"
                    value={selectedCrop}
                    onChange={(e) => setSelectedCrop(e.target.value)}
                  >
                    <option value="">— Choose a crop —</option>
                    {cropOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Season Select */}
              <div className="form-group">
                <label htmlFor="season">Select Season</label>
                <div className="select-wrapper">
                  <select
                    id="season"
                    value={selectedSeason}
                    onChange={(e) => setSelectedSeason(e.target.value)}
                  >
                    <option value="">— Choose a season —</option>
                    {seasonOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {warning && <p className="form-warning">⚠️ {warning}</p>}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                🔍 Get Recommendations
              </button>
              {result && (
                <button type="button" className="btn btn-outline" onClick={handleReset}>
                  ✕ Clear
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Results */}
        {result && (
          <div id="results" className="results-section">

            {/* Season warning */}
            {!result.seasonMatch && (
              <div className="season-warning">
                <span>⚠️</span>
                <div>
                  <strong>Season mismatch</strong>
                  <p>
                    {result.name} grows best in{" "}
                    <strong>{result.bestSeasons.join(" or ")}</strong>. You selected{" "}
                    <strong>{result.selectedSeason}</strong>. Yields may be lower.
                  </p>
                </div>
              </div>
            )}

            {result.seasonMatch && (
              <div className="season-ok">
                ✅ Great choice! {result.name} thrives in the {result.selectedSeason} season.
              </div>
            )}

            {/* Crop Overview */}
            <div className="result-overview">
              <h2 className="result-crop-name">
                {result.emoji} {result.name}
              </h2>
              <div className="overview-pills">
                <span className="pill pill-soil">🪱 {result.soilType}</span>
                <span className="pill pill-water">💧 {result.waterNeeds}</span>
                <span className="pill pill-time">⏱ {result.growthDuration}</span>
              </div>
            </div>

            <div className="results-grid">
              {/* Fertilizers */}
              <div className="result-card">
                <h3 className="result-card-title">🧪 Recommended Fertilizers</h3>
                <div className="fertilizer-list">
                  {result.fertilizers.map((f, i) => (
                    <div className="fertilizer-item" key={i}>
                      <div className="fert-header">
                        <span className="fert-name">{f.name}</span>
                        <span className="fert-amount">{f.amount}</span>
                      </div>
                      <p className="fert-timing">🕐 <em>{f.timing}</em></p>
                      <p className="fert-tip">💡 {f.tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Planting Advice */}
              <div className="result-card">
                <h3 className="result-card-title">📋 Planting Advice</h3>
                <ul className="advice-list">
                  {result.advice.map((tip, i) => (
                    <li key={i} className="advice-item">
                      <span className="advice-num">{i + 1}</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!result && (
          <div className="empty-state">
            <span className="empty-emoji">🌿</span>
            <p>Your recommendations will appear here after you submit the form above.</p>
          </div>
        )}
      </div>
    </div>
  );
}
