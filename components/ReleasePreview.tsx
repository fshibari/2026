"use client";

import { useMemo, useState } from "react";
import SignatureModal from "@/components/SignatureModal";
import PhotoCapture from "@/components/PhotoCapture";
import { CheckField, Fill } from "@/components/Fill";

export default function ReleasePreview() {
  const [sigOpen, setSigOpen] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);

  // Example checkbox states (extend as needed)
  const [noNudity, setNoNudity] = useState(false);
  const [partialTop, setPartialTop] = useState(false);
  const [partialBottom, setPartialBottom] = useState(false);
  const [fullNudity, setFullNudity] = useState(false);

  const header = useMemo(() => "Preview", []);

  return (
    <div className="h-full flex flex-col">
      <header className="px-4 py-3 border-b border-neutral-200 bg-white">
        <div className="font-semibold">{header}</div>
        <div className="text-xs text-neutral-500">
          Right pane: formatted English release with highlighted fields + photo + signature
        </div>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-4">
          {/* Actions */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSigOpen(true)}
              className="rounded-xl bg-neutral-900 text-white px-4 py-2 text-sm hover:bg-neutral-800"
            >
              Open Signature
            </button>
            <div className="text-xs text-neutral-500">
              Placeholders and checkboxes are highlighted in yellow.
            </div>
          </div>

          {/* Photo + Signature blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PhotoCapture
              onCapture={(dataUrl) => {
                setPhoto(dataUrl);
              }}
            />

            <div className="rounded-2xl border border-neutral-200 bg-white p-4">
              <div className="font-semibold">Signature preview</div>
              <div className="text-xs text-neutral-500 mb-3">
                Stored locally in your browser state for now.
              </div>
              {signature ? (
                <img
                  src={signature}
                  alt="Signature"
                  className="w-full rounded-xl border border-neutral-200 bg-white"
                />
              ) : (
                <div className="rounded-xl border border-dashed border-neutral-300 p-6 text-sm text-neutral-500">
                  No signature yet. Click “Open Signature”.
                </div>
              )}
            </div>
          </div>

          {photo && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-4">
              <div className="font-semibold">Captured photo</div>
              <div className="text-xs text-neutral-500 mb-3">Example: selfie/proof photo.</div>
              <img
                src={photo}
                alt="Captured"
                className="w-full rounded-xl border border-neutral-200"
              />
            </div>
          )}

          {/* Document */}
          <article className="rounded-2xl border border-neutral-200 bg-white p-5 md:p-6">
            <div className="prose max-w-none prose-neutral">
              <h1>UNIVERSAL RELEASE (Shibari + Photo/Video)</h1>

              <p>
                <Fill>[RELEASE_ID]</Fill> &nbsp; <Fill>[CURRENT_DATE]</Fill>
              </p>

              <h2>Purpose of this Release</h2>
              <p>
                This Release confirms the Model’s voluntary participation in a Shibari session and/or the creation
                of photo and video materials, defines the conditions of the session, storage and usage of materials,
                establishes boundaries and expectations of the Parties, and allocates responsibilities. This Release
                regulates creative collaboration and does not create an employment relationship. It is intended to
                protect the lawful rights and interests of both Parties and supports compliance with applicable laws
                of the European Union and Romania, including GDPR. The Release is drafted, agreed, and signed prior
                to the session, confirming the Model’s informed and voluntary consent.
              </p>

              <p>
                Session location (agreed by Parties): <Fill>[SESSION_LOCATION]</Fill>
                <br />
                Session date (agreed by Parties): <Fill>[SESSION_DATE]</Fill>
                <br />
                Session time (agreed by Parties): <Fill>[SESSION_TIME]</Fill>
              </p>

              <h2>Parties</h2>
              <h3>Party A: Shibari Master and Photo/Video Operator (one person)</h3>
              <ul>
                <li>Full name: <Fill>[A_FULL_NAME]</Fill></li>
                <li>Stage name: <Fill>[A_ALIAS]</Fill></li>
                <li>Date of birth: <Fill>[A_DOB]</Fill></li>
                <li>Phone: <Fill>[A_PHONE]</Fill></li>
                <li>Email: <Fill>[A_EMAIL]</Fill></li>
                <li>Social links: <Fill>[A_SOCIAL]</Fill></li>
                <li>Address: <Fill>[A_ADDRESS]</Fill></li>
                <li>Citizenship: <Fill>[A_CITIZENSHIP]</Fill></li>
                <li>Passport/ID number: <Fill>[A_DOC_NUMBER]</Fill></li>
              </ul>

              <h3>Party B: Model</h3>
              <ul>
                <li>Full name: <Fill>[B_FULL_NAME]</Fill></li>
                <li>Stage name: <Fill>[B_ALIAS]</Fill></li>
                <li>Date of birth: <Fill>[B_DOB]</Fill></li>
                <li>Phone: <Fill>[B_PHONE]</Fill></li>
                <li>Email: <Fill>[B_EMAIL]</Fill></li>
                <li>Social links: <Fill>[B_SOCIAL]</Fill></li>
                <li>Address: <Fill>[B_ADDRESS]</Fill></li>
                <li>Citizenship: <Fill>[B_CITIZENSHIP]</Fill></li>
                <li>Passport/ID number: <Fill>[B_DOC_NUMBER]</Fill></li>
              </ul>

              <p>
                The Parties confirm they are at least 18 years old and have full legal capacity. Copies (photos) of
                identity documents are attached to this Release to confirm age and identity.
              </p>

              <h2>Copies of the Release</h2>
              <ol>
                <li>
                  <strong>Private copy</strong> — contains full personal data and is used only for dispute resolution,
                  lawful requests by public authorities, or may be provided to official platforms that require it to
                  confirm legality and monetize content. Disclosure in any other cases is prohibited.
                </li>
                <li>
                  <strong>Public copy</strong> — used for publication/display as proof of mutual consent and may be
                  provided to third parties.
                </li>
              </ol>

              <p>
                Each Party stores both versions and is responsible for protecting personal data in their private copy.
                If a data leak occurs due to one Party’s fault, that Party bears responsibility. The private copy may be
                stored indefinitely for confirming collaboration, resolving disputes, and protecting legal rights.
              </p>

              <h2>Part I. Shibari Consent & Safety (Process)</h2>
              <h3>Voluntariness and Safety</h3>
              <ul>
                <li>Participation is voluntary.</li>
                <li>
                  The Model may stop the process at any time using a safe word / gesture:
                  <br />
                  Safe word: <Fill>[SAFE_WORD]</Fill>
                  <br />
                  Gesture: <Fill>[SAFE_GESTURE]</Fill>
                </li>
                <li>The Master must use safe techniques and continuously monitor the Model’s condition.</li>
                <li>The Model discloses physical/medical limitations.</li>
                <li>The Master provides appropriate aftercare.</li>
              </ul>

              <h3>Expectations & Boundaries (completed by the Model)</h3>

              <h4>1) Level of nudity</h4>
              <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-2">
                <CheckField label="No nudity" checked={noNudity} onChange={setNoNudity} />
                <CheckField
                  label="Nudity in dynamic poses (during movement/position changes)"
                  checked={false}
                  onChange={() => {}}
                />
                <CheckField label="Partial (upper body)" checked={partialTop} onChange={setPartialTop} />
                <CheckField label="Partial (lower body)" checked={partialBottom} onChange={setPartialBottom} />
                <CheckField label="Full nudity" checked={fullNudity} onChange={setFullNudity} />
              </div>

              <p>Comment: <Fill>[NUDITY_COMMENT]</Fill></p>

              <h2>Part VI. Confirmation & Signatures</h2>
              <p>
                Party A signature: <Fill>[A_SIGNATURE]</Fill>
                <br />
                Party B signature: <Fill>[B_SIGNATURE]</Fill>
              </p>

              <p>Document generated at: <Fill>[DOC_DATE_TIME]</Fill></p>

              <hr />

              <p className="text-xs text-neutral-500">
                Note: This is a template preview for formatting and UX (fields, photo, signature). For production use,
                you should have a qualified lawyer review the final text for your exact workflow and jurisdiction.
              </p>
            </div>
          </article>
        </div>
      </div>

      <SignatureModal
        open={sigOpen}
        onClose={() => setSigOpen(false)}
        onSave={(dataUrl) => setSignature(dataUrl)}
      />
    </div>
  );
}
