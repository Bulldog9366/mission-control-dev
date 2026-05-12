"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

const missionTypes = [
  "Single Family",
  "Townhome",
  "ADU",
  "Subdivision",
  "Commercial",
  "Mixed Use",
  "Multi-Family",
];

const propertyTypes = [
  "Single Family",
  "Townhome",
  "Duplex",
  "ADU",
  "Vacant Land",
  "Commercial",
  "Mixed Use",
  "Multi-Family",
];

const phases = [
  "Acquisition",
  "Due Diligence",
  "Financing",
  "Permitting",
  "Construction",
  "Marketing",
  "Completed",
];

const statuses = ["GREEN", "YELLOW", "RED"];

export default function NewMissionPage() {
  const [assignedTo, setAssignedTo] = useState("");
  const [projectName, setProjectName] = useState("");
  const [missionType, setMissionType] = useState("Single Family");
  const [projectDescription, setProjectDescription] = useState("");

  const [targetCloseDate, setTargetCloseDate] = useState("");
  const [targetStartDate, setTargetStartDate] = useState("");
  const [targetCompletionDate, setTargetCompletionDate] = useState("");

  const [streetAddress, setStreetAddress] = useState("");
  const [parcelNumber, setParcelNumber] = useState("");
  const [city, setCity] = useState("");
  const [stateCode] = useState("WA");
  const [zipCode, setZipCode] = useState("");
  const [lotSize, setLotSize] = useState("");
  const [zoning, setZoning] = useState("");
  const [propertyType, setPropertyType] = useState("Single Family");

  const [projectedPurchase, setProjectedPurchase] = useState("");
  const [projectedConstruction, setProjectedConstruction] = useState("");
  const [projectedSale, setProjectedSale] = useState("");
  const [projectedProfit, setProjectedProfit] = useState("");

  const [projectStage, setProjectStage] = useState("Acquisition");
  const [status, setStatus] = useState("YELLOW");

  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function saveMission() {
    setSaving(true);
    setMessage("");

    const fullAddress = [streetAddress, city, stateCode, zipCode]
      .filter(Boolean)
      .join(", ");

    const noteBlock = [
      `Assigned To: ${assignedTo}`,
      `Mission Type: ${missionType}`,
      `Property Type: ${propertyType}`,
      `Street Address: ${streetAddress}`,
      `City: ${city}`,
      `State: ${stateCode}`,
      `Zip: ${zipCode}`,
      `Lot Size: ${lotSize}`,
      `Zoning: ${zoning}`,
      `Target Close Date: ${targetCloseDate}`,
      `Target Start Date: ${targetStartDate}`,
      `Target Completion Date: ${targetCompletionDate}`,
      "",
      "Project Description:",
      projectDescription,
      "",
      "Mission Notes:",
      notes,
    ].join("\n");

    const { error } = await supabase.from("development_projects").insert({
      project_name: projectName,
      property_address: fullAddress,
      parcel_number: parcelNumber,
      project_stage: projectStage,
      status,
      projected_purchase: projectedPurchase ? Number(projectedPurchase) : null,
      projected_construction: projectedConstruction
        ? Number(projectedConstruction)
        : null,
      projected_sale: projectedSale ? Number(projectedSale) : null,
      projected_profit: projectedProfit ? Number(projectedProfit) : null,
      notes: noteBlock,
    });

    if (error) {
      setMessage(`Save failed: ${error.message}`);
      setSaving(false);
      return;
    }

    setMessage("Mission saved successfully.");
    setSaving(false);
  }

  return (
    <main className="mc-page">
      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #f3eee7;
          font-family: Arial, Helvetica, sans-serif;
          color: #171717;
        }

        .mc-page {
          min-height: 100vh;
          background: #f3eee7;
          padding: 20px;
        }

        .mc-wrap {
          max-width: 1120px;
          margin: 0 auto;
        }

        .mc-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 16px;
        }

        .mc-header h1 {
          margin: 0;
          font-size: 34px;
          font-weight: 900;
          letter-spacing: -0.04em;
        }

        .mc-header p {
          margin: 6px 0 0;
          font-size: 13px;
          color: #5f554d;
        }

        .mc-back {
          text-decoration: none;
          background: #fff;
          color: #171717;
          border: 1px solid #d7c3ad;
          border-radius: 10px;
          padding: 10px 16px;
          font-size: 13px;
          font-weight: 800;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
        }

        .mc-layout {
          display: grid;
          grid-template-columns: 760px 1fr;
          gap: 16px;
          align-items: start;
        }

        .mc-left {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mc-card {
          background: #fffdf9;
          border: 1px solid #d9c5b0;
          border-radius: 18px;
          padding: 20px;
          box-shadow: 0 4px 14px rgba(62, 44, 31, 0.06);
        }

        .mc-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 16px;
        }

        .mc-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .mc-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 20px;
          border-radius: 999px;
          background: #a67645;
          color: #fff;
          font-size: 12px;
          font-weight: 900;
        }

        .mc-card h2 {
          margin: 0;
          font-size: 18px;
          font-weight: 900;
        }

        .mc-assigned {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 700;
          color: #4a4038;
          white-space: nowrap;
        }

        .mc-assigned input {
          width: 150px;
        }

        .mc-grid {
          display: grid;
          gap: 14px;
        }

        .two {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .three {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .span-2 {
          grid-column: span 2;
        }

        label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          color: #3f342c;
        }

        input,
        select,
        textarea {
          width: 100%;
          margin-top: 6px;
          border: 1px solid #d4bea7;
          background: #fffdf9;
          color: #171717;
          border-radius: 9px;
          font-size: 13px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        input,
        select {
          height: 36px;
          padding: 0 10px;
        }

        textarea {
          min-height: 82px;
          padding: 10px;
          resize: vertical;
        }

        input:focus,
        select:focus,
        textarea:focus {
          border-color: #9b6b3d;
          box-shadow: 0 0 0 3px rgba(155, 107, 61, 0.12);
        }

        input:disabled {
          background: #eee7df;
          color: #171717;
          font-weight: 800;
        }

        .money-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .money-input {
          position: relative;
        }

        .money-input span {
          position: absolute;
          left: 10px;
          top: 30px;
          font-size: 13px;
          font-weight: 900;
          color: #3f342c;
        }

        .money-input input {
          padding-left: 26px;
        }

        .mc-side {
          position: sticky;
          top: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .side-card {
          background: #fffdf9;
          border: 1px solid #d9c5b0;
          border-radius: 18px;
          padding: 16px;
          box-shadow: 0 4px 14px rgba(62, 44, 31, 0.06);
        }

        .side-kicker {
          font-size: 10px;
          font-weight: 900;
          color: #9b6b3d;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .side-card h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 900;
        }

        .pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          padding: 4px 10px;
          font-size: 10px;
          font-weight: 900;
          background: #f5d680;
          color: #5b3d12;
        }

        .side-row {
          margin-top: 12px;
          border: 1px solid #e0cdb8;
          background: #fbf7f1;
          border-radius: 12px;
          padding: 10px;
          font-size: 12px;
        }

        .side-row strong {
          display: block;
          margin-bottom: 3px;
          font-size: 11px;
          color: #5f554d;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .side-note {
          min-height: 150px;
          max-height: 220px;
          overflow: auto;
          border: 1px solid #e0cdb8;
          background: #fbf7f1;
          border-radius: 12px;
          padding: 10px;
          font-size: 12px;
          line-height: 1.45;
          color: #4a4038;
        }

        .attachment {
          margin-top: 12px;
          border: 1px dashed #d4bea7;
          background: #fbf7f1;
          border-radius: 12px;
          padding: 12px;
          font-size: 12px;
          color: #5f554d;
        }

        .mc-message {
          border: 1px solid #d7c3ad;
          background: white;
          border-radius: 12px;
          padding: 12px;
          font-size: 13px;
          font-weight: 800;
        }

        .mc-actions {
          display: flex;
          gap: 10px;
        }

        .save-btn,
        .cancel-btn {
          border-radius: 10px;
          padding: 11px 16px;
          font-size: 13px;
          font-weight: 900;
          cursor: pointer;
          text-decoration: none;
        }

        .save-btn {
          border: none;
          background: #9b6b3d;
          color: white;
        }

        .save-btn:hover {
          background: #81552d;
        }

        .save-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .cancel-btn {
          border: 1px solid #d7c3ad;
          background: white;
          color: #171717;
        }

        @media (max-width: 1050px) {
          .mc-layout {
            grid-template-columns: 1fr;
          }

          .mc-side {
            position: static;
          }
        }

        @media (max-width: 700px) {
          .mc-header {
            flex-direction: column;
          }

          .mc-card-top {
            flex-direction: column;
            align-items: flex-start;
          }

          .two,
          .three,
          .money-row {
            grid-template-columns: 1fr;
          }

          .span-2 {
            grid-column: span 1;
          }

          .mc-assigned {
            width: 100%;
          }

          .mc-assigned input {
            width: 100%;
          }
        }
      `}</style>

      <div className="mc-wrap">
        <header className="mc-header">
          <div>
            <h1>Mission Intake</h1>
            <p>Create a new real estate development mission.</p>
          </div>

          <Link href="/" className="mc-back">
            ← Back to Dashboard
          </Link>
        </header>

        <div className="mc-layout">
          <div className="mc-left">
            <section className="mc-card">
              <div className="mc-card-top">
                <div className="mc-title">
                  <span className="mc-number">1</span>
                  <h2>Mission Information</h2>
                </div>

                <label className="mc-assigned">
                  Assigned To
                  <input
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    placeholder="Staff name"
                  />
                </label>
              </div>

              <div className="mc-grid two">
                <label>
                  Mission Name
                  <input
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="Auburn Townhome Project"
                  />
                </label>

                <label>
                  Mission Type
                  <select
                    value={missionType}
                    onChange={(e) => setMissionType(e.target.value)}
                  >
                    {missionTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>

                <label className="span-2">
                  Project Description
                  <textarea
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Brief description of the development mission..."
                  />
                </label>
              </div>

              <div className="mc-grid three" style={{ marginTop: 14 }}>
                <label>
                  Target Close Date
                  <input
                    type="date"
                    value={targetCloseDate}
                    onChange={(e) => setTargetCloseDate(e.target.value)}
                  />
                </label>

                <label>
                  Target Start Date
                  <input
                    type="date"
                    value={targetStartDate}
                    onChange={(e) => setTargetStartDate(e.target.value)}
                  />
                </label>

                <label>
                  Target Completion Date
                  <input
                    type="date"
                    value={targetCompletionDate}
                    onChange={(e) => setTargetCompletionDate(e.target.value)}
                  />
                </label>
              </div>
            </section>

            <section className="mc-card">
              <div className="mc-card-title">
                <span className="mc-number">2</span>
                <h2>Property Details</h2>
              </div>

              <div className="mc-grid two">
                <label>
                  Street Address
                  <input
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="123 Main St"
                  />
                </label>

                <label>
                  Parcel Number / APN
                  <input
                    value={parcelNumber}
                    onChange={(e) => setParcelNumber(e.target.value)}
                    placeholder="012345-6789"
                  />
                </label>

                <label>
                  City
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Auburn"
                  />
                </label>

                <label>
                  State
                  <input value={stateCode} disabled />
                </label>

                <label>
                  Zip Code
                  <input
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="98002"
                  />
                </label>

                <label>
                  Property Type
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                  >
                    {propertyTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Lot Size
                  <input
                    value={lotSize}
                    onChange={(e) => setLotSize(e.target.value)}
                    placeholder="7,500 sq ft"
                  />
                </label>

                <label>
                  Zoning
                  <input
                    value={zoning}
                    onChange={(e) => setZoning(e.target.value)}
                    placeholder="RS-6"
                  />
                </label>
              </div>
            </section>

            <section className="mc-card">
              <div className="mc-card-title">
                <span className="mc-number">3</span>
                <h2>Financial Overview</h2>
              </div>

              <div className="money-row">
                <label className="money-input">
                  Purchase Price
                  <span>$</span>
                  <input
                    type="number"
                    value={projectedPurchase}
                    onChange={(e) => setProjectedPurchase(e.target.value)}
                    placeholder="0"
                  />
                </label>

                <label className="money-input">
                  Construction Cost
                  <span>$</span>
                  <input
                    type="number"
                    value={projectedConstruction}
                    onChange={(e) => setProjectedConstruction(e.target.value)}
                    placeholder="0"
                  />
                </label>

                <label className="money-input">
                  Estimated Sale Value
                  <span>$</span>
                  <input
                    type="number"
                    value={projectedSale}
                    onChange={(e) => setProjectedSale(e.target.value)}
                    placeholder="0"
                  />
                </label>

                <label className="money-input">
                  Projected Profit
                  <span>$</span>
                  <input
                    type="number"
                    value={projectedProfit}
                    onChange={(e) => setProjectedProfit(e.target.value)}
                    placeholder="0"
                  />
                </label>
              </div>
            </section>

            <section className="mc-card">
              <div className="mc-card-title">
                <span className="mc-number">4</span>
                <h2>Operational Status</h2>
              </div>

              <div className="mc-grid two">
                <label>
                  Current Phase
                  <select
                    value={projectStage}
                    onChange={(e) => setProjectStage(e.target.value)}
                  >
                    {phases.map((phase) => (
                      <option key={phase}>{phase}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Readiness Status
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    {statuses.map((statusOption) => (
                      <option key={statusOption}>{statusOption}</option>
                    ))}
                  </select>
                </label>
              </div>
            </section>
          </div>

          <aside className="mc-side">
            <section className="side-card">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <div className="side-kicker">Mission Update</div>
                  <h3>Mission Intake Started</h3>
                </div>
                <span className="pill">Draft</span>
              </div>

              <p style={{ fontSize: 12, color: "#5f554d", lineHeight: 1.45 }}>
                Start the development mission file. Due diligence, budgets,
                permitting, logs, and construction phases will attach to this
                mission later.
              </p>

              <div className="side-row">
                <strong>Current Phase</strong>
                {projectStage}
              </div>

              <div className="side-row">
                <strong>Readiness</strong>
                {status}
              </div>

              <div className="side-row">
                <strong>Address Preview</strong>
                {[streetAddress, city, stateCode, zipCode]
                  .filter(Boolean)
                  .join(", ") || "Not entered"}
              </div>
            </section>

            <section className="side-card">
              <div className="side-kicker">Mission Notes</div>
              <h3>Notes & Attachments</h3>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Key notes, risks, assumptions, strategy, zoning concerns, seller notes, etc."
                style={{ minHeight: 140 }}
              />

              <div className="attachment">
                Attachments will be added later.
              </div>
            </section>

            {message && <div className="mc-message">{message}</div>}

            <div className="mc-actions">
              <button
                onClick={saveMission}
                disabled={saving}
                className="save-btn"
              >
                {saving ? "Saving..." : "Save Mission"}
              </button>

              <Link href="/" className="cancel-btn">
                Cancel
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}