"use client";

type ResendPromptProps = {
  label: string;
  onResend?: () => void;
  secondsLeft?: number;
  sentMessage?: string;
  disabled?: boolean;
};

export function ResendPrompt({
  label,
  onResend,
  secondsLeft = 0,
  sentMessage,
  disabled,
}: ResendPromptProps) {
  const waiting = secondsLeft > 0;

  return (
    <div className="space-y-2">
      <p className="text-muted-foreground text-xs">
        Didn&apos;t get it?{" "}
        {waiting ? (
          <span>
            {label} in {secondsLeft}s
          </span>
        ) : (
          <button
            type="button"
            onClick={onResend}
            disabled={disabled}
            className="text-foreground font-semibold underline disabled:opacity-50"
          >
            {label}
          </button>
        )}
      </p>
      {sentMessage && (
        <p role="status" className="text-success text-xs">
          {sentMessage}
        </p>
      )}
    </div>
  );
}
