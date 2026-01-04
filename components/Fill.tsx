import React from "react";

export function Fill({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-yellow-200/80 px-1.5 py-0.5 rounded-md border border-yellow-300">
      {children}
    </span>
  );
}

export function CheckField({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-2 bg-yellow-200/70 border border-yellow-300 rounded-lg px-2 py-1.5">
      <input
        type="checkbox"
        className="mt-1 h-4 w-4"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="text-sm">{label}</span>
    </label>
  );
}
