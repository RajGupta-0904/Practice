import { type ReactNode } from "react";

type AuthInputProps = {
  type: "text" | "email" | "password";
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  rightSlot?: ReactNode;
};

export default function AuthInput({
  type,
  placeholder,
  value,
  onChange,
  rightSlot,
}: AuthInputProps) {
  return (
    <div style={{ position: "relative" }}>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          border: "1px solid rgba(255,255,255,0.18)",
          background: "rgba(255,255,255,0.06)",
          color: "#fff",
          borderRadius: 12,
          padding: "12px 14px",
          outline: "none",
        }}
      />
      {rightSlot && (
        <div style={{ position: "absolute", right: 10, top: 10, zIndex: 2 }}>{rightSlot}</div>
      )}
    </div>
  );
}

