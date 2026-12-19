import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function MedicalDisclaimerBanner({ compact = false, text }) {
  return (
    <div
      className="disclaimer-banner"
      role="note"
      aria-label="Medical disclaimer"
      style={compact ? { padding: '10px 14px', fontSize: '0.78rem' } : undefined}
    >
      <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
      <div>
        <strong>Medical Disclaimer:</strong>{' '}
        {text ||
          'Information provided by HEALTHIO is strictly for general health education and awareness. It does not constitute a medical diagnosis, prescription, or treatment plan. Always consult a qualified physician or licensed pharmacist before making medication or healthcare decisions.'}
      </div>
    </div>
  );
}
