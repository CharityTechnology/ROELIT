import { Check } from "lucide-react";

const points = [
  "Verify drivers before their first trip",
  "Watch live trips and respond to SOS fast",
  "Approve payouts and settle commission",
];

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-card dark:bg-background min-h-screen lg:grid lg:h-screen lg:grid-cols-[1.37fr_1fr] lg:p-4">
      <aside className="relative hidden overflow-hidden rounded-3xl lg:block">
        <img
          src="/images/carphoto.jpg"
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <img
          src="/images/Roelit-app-icon.svg"
          alt="Roelit"
          className="absolute top-14 left-14 size-16"
        />
        <div className="absolute inset-x-14 bottom-14 text-white">
          <h2 className="max-w-[360px] text-[40px] leading-[48px] font-semibold tracking-tight">
            Manage all that concerns Roelit.
          </h2>
          <ul className="mt-6 space-y-3.5 text-[13px]">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-4">
                <span className="bg-success flex size-5 shrink-0 items-center justify-center rounded-full">
                  <Check className="size-3 text-white" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex items-start justify-center px-5 pt-12 pb-12 lg:items-center lg:p-10">
        <div className="w-full max-w-[400px] space-y-8">
          <div className="flex items-center gap-3 lg:hidden">
            <img src="/images/Roelit-app-icon.svg" alt="" className="size-7" />
            <span className="text-[13px] font-medium">Roelit Control Center</span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
