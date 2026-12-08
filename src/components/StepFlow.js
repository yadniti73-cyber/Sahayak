import { Fragment } from "react";

// Numbered step cards joined by dashed connectors (desktop) or stacked (mobile).
// steps: [{ Icon, title, text, label?, iconBg? }]
export function StepFlow({ steps }) {
  return (
    <ol className="grid list-none gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-0">
      {steps.map(({ Icon, title, text, label }, i) => (
        <Fragment key={title}>
          <li className="gs-step lg:flex-1">
            <span className="gs-step__num" aria-hidden="true">{i + 1}</span>
            <div className="flex items-center gap-3">
              <span className="gs-step__icon">
                <Icon size={22} aria-hidden="true" />
              </span>
              {label ? <span className="text-[15px] font-medium text-slate-600">{label}</span> : null}
            </div>
            <h3 className="mt-5 text-[1.45rem] font-bold leading-tight text-[#0b1736]">{title}</h3>
            <p className="mt-2 text-[15px] leading-6 text-slate-700">{text}</p>
          </li>
          {i < steps.length - 1 ? (
            <li className="gs-connector" aria-hidden="true">
              <span>{i + 2}</span>
            </li>
          ) : null}
        </Fragment>
      ))}
    </ol>
  );
}
