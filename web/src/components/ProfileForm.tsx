"use client";

import { PERSONAS } from "@/data/personas";
import { useStore } from "@/lib/store";
import { LEVELS, type Degree, type Level, type Permit, type PersonaId } from "@/lib/types";

interface ChoiceProps<T extends string> {
  legend: string;
  name: string;
  value: T;
  options: [T, string][];
  onChange: (value: T) => void;
  /** Sentences go in a list; short answers go side by side. */
  list?: boolean;
}

function Choice<T extends string>({ legend, name, value, options, onChange, list }: ChoiceProps<T>) {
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

/** Any change updates the result at once: there is nothing to submit. */
export function ProfileForm() {
  const { t, world, persona, setProfile, setPersona } = useStore();
  const p = world.profile;
  const levels = LEVELS.map((l): [Level, string] => [l, l === "none" ? t("level.none") : l]);
  return (
    <>
      <fieldset className="people">
        <legend className="label">{t("profile.person")}</legend>
        <div>
          {(Object.keys(PERSONAS) as PersonaId[]).map((id) => (
            <label key={id}>
              <input type="radio" name="persona" checked={persona === id} onChange={() => setPersona(id)} />
              <span className={`avatar ${id}`} aria-hidden="true">
                {PERSONAS[id].first[0]}
              </span>
              <b>{PERSONAS[id].name}</b> {t(`profile.person.${id}`)}
            </label>
          ))}
        </div>
      </fieldset>
      <Choice<Level>
        legend={t("profile.german")}
        name="german"
        value={p.german}
        options={levels}
        onChange={(german) => setProfile({ german })}
      />
      <Choice<Level>
        legend={t("profile.english")}
        name="english"
        value={p.english}
        options={levels}
        onChange={(english) => setProfile({ english })}
      />
      <Choice<Degree>
        legend={t("profile.degree")}
        name="degree"
        value={p.degree}
        onChange={(degree) => setProfile({ degree })}
        options={[
          ["yes", t("degree.yes")],
          ["no", t("degree.no")],
          ["progress", t("degree.progressOption")],
        ]}
      />
      <Choice<Permit>
        list
        legend={t("profile.permit")}
        name="permit"
        value={p.permit}
        onChange={(permit) => setProfile({ permit })}
        options={[
          ["free", t("permit.free")],
          ["limited", t("permit.limitedOption")],
          ["none", t("permit.none")],
        ]}
      />
      <p className="small" style={{ marginTop: 12 }}>
        {t("profile.hint")}
      </p>
    </>
  );
}
