interface Props<T extends string> {
  legend: string;
  name: string;
  value: T;
  options: [T, string][];
  onChange: (value: T) => void;
  /** Sentences go in a list; short answers go side by side. */
  list?: boolean;
}

export function Choice<T extends string>({ legend, name, value, options, onChange, list }: Props<T>) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <div className={list ? "opt" : "seg"}>
        {options.map(([option, label]) => (
          <label key={option}>
            <input type="radio" name={name} checked={value === option} onChange={() => onChange(option)} />
            {list && <span className="dot" />}
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
