import React, { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import ReCAPTCHA from "react-google-recaptcha";
import { AlertCircle } from "lucide-react";

export default function HumanCheck({ onVerify }) {
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (token) => {
    if (token) {
      setVerified(true);
      setError(false);
      onVerify(true);
    } else {
      setVerified(false);
      onVerify(false);
    }
  };

  return (
    <div className="mt-4 space-y-1">
      <ReCAPTCHA
        sitekey="6LcPR_IrAAAAADdC0D-XtvidOcscd9dAYjo2gvb4"
        onChange={handleChange}
        theme="light"
      />
      {error && (
        <p className="flex items-center gap-1 text-red-600 text-xs mt-1">
          <AlertCircle className="w-3 h-3" /> Please verify you are human
        </p>
      )}
    </div>
  );
}
