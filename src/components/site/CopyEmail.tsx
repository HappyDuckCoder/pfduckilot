"use client";

import { useState } from "react";

const CopyEmail = ({ email }: { email: string }) => {
  const [label, setLabel] = useState("Copy email");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Select the address above");
    }
    setTimeout(() => setLabel("Copy email"), 2000);
  };

  return (
    <button type="button" className="btn main" onClick={copy}>
      <span aria-live="polite">{label}</span>
    </button>
  );
};

export default CopyEmail;
