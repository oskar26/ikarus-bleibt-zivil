"use client";

import { useActionState, useState } from "react";
import { signPetition, type SignState } from "@/app/actions";
import { CheckIcon, MailIcon } from "./ui";

const INITIAL: SignState = { status: "idle", at: 0 };

type Props = {
  slug: string;
  roles: string[];
  open: boolean;
  email: string;
};

/** Formular einer Petition. Funktioniert für jeden Eintrag aus `petitions` in content.ts. */
export function PetitionForm(props: Props) {
  // Neuer Schlüssel = frisches Formular, z. B. wenn mehrere an einem Handy unterschreiben
  const [round, setRound] = useState(0);

  if (!props.open) {
    return (
      <div>
        <p className="chip chip--dashed">Beendet</p>
        <p className="copy mt-4 text-[1.2rem]">
          Diese Petition nimmt keine Unterschriften mehr an. Danke an alle, die unterschrieben haben!
        </p>
      </div>
    );
  }

  return <Fields key={round} {...props} onAgain={() => setRound((value) => value + 1)} />;
}

function Fields({ slug, roles, email, onAgain }: Props & { onAgain: () => void }) {
  const [state, action, pending] = useActionState(signPetition, INITIAL);
  const errors = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="form-enter">
        <span className="success-badge" aria-hidden="true">
          <CheckIcon className="h-[0.62em] w-[0.62em]" />
        </span>
        <h3 className="display mt-5 text-[clamp(2.6rem,5vw,3.6rem)] text-brand">
          Danke<em className="text-brand-hot">!</em>
        </h3>
        <p className="copy mt-4 text-[1.2rem]">
          Deine Unterschrift zählt. Erzähl es weiter – jede Unterschrift macht den Antrag stärker.
        </p>
        <p className="copy mt-3 text-[1.05rem]">
          {state.values?.showPublic
            ? "Du stehst mit abgekürztem Name auf der öffentlichen Unterstützungsliste."
            : "Dein Name steht nicht öffentlich – er ist nur in der Unterschriftenliste für die Schulkonferenz."}
        </p>
        <button type="button" className="pill mt-6 text-[1.1rem]" onClick={onAgain}>
          Noch jemand unterschreibt
        </button>
      </div>
    );
  }

  return (
    <form action={action} className="form-enter" aria-busy={pending}>
      <div className="@container">
        <p className="label text-[0.92rem] text-brand">Eine Minute dauert’s</p>
        <h3 className="display mt-2 text-[min(10.6cqw,2.6rem)] text-brand">
          Jetzt <em className="text-brand-hot">unterschreiben</em>
        </h3>
      </div>

      <input type="hidden" name="slug" value={slug} />

      {/* Schlüssel: nach einer Server-Antwort die Felder mit den zuletzt eingegebenen Werten neu aufsetzen */}
      <div key={state.at} className="mt-6 space-y-5">
        <div>
          <label htmlFor={`${slug}-name`} className="field-label">
            Vor- und Nachname <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${slug}-name`}
            name="name"
            type="text"
            className="input"
            required
            minLength={3}
            maxLength={80}
            autoComplete="name"
            placeholder="Mara Schmidt"
            defaultValue={state.values?.name ?? ""}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={`${slug}-name-hint${errors.name ? ` ${slug}-name-error` : ""}`}
          />
          <p id={`${slug}-name-hint`} className="field-hint">
            Vor- und Nachname, wie in der Unterschriftenliste.
          </p>
          {errors.name && (
            <p id={`${slug}-name-error`} className="field-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${slug}-role`} className="field-label">
              Ich bin <span aria-hidden="true">*</span>
            </label>
            <select
              id={`${slug}-role`}
              name="role"
              className="input"
              required
              defaultValue={state.values?.role ?? ""}
              aria-invalid={errors.role ? true : undefined}
              aria-describedby={errors.role ? `${slug}-role-error` : undefined}
            >
              <option value="" disabled>
                Bitte wählen
              </option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            {errors.role && (
              <p id={`${slug}-role-error`} className="field-error" role="alert">
                {errors.role}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${slug}-grade`} className="field-label">
              Klasse / Stufe <span className="font-medium normal-case">(freiwillig)</span>
            </label>
            <input
              id={`${slug}-grade`}
              name="grade"
              type="text"
              className="input"
              maxLength={20}
              autoComplete="off"
              placeholder="z. B. EF"
              defaultValue={state.values?.grade ?? ""}
            />
          </div>
        </div>

        <fieldset className="options">
          <legend className="field-label">Öffentlich sichtbar</legend>

          <label className="check">
            <input type="checkbox" name="showPublic" defaultChecked={state.values?.showPublic ?? false} />
            <span className="copy text-[1.05rem]">
              <strong className="font-bold">Ich möchte auf der öffentlichen Unterstützungsliste stehen.</strong>{" "}
              Mein Name erscheint dort abgekürzt, zum Beispiel „Mara S.“ <em>(freiwillig)</em>
            </span>
          </label>
        </fieldset>

        <fieldset className="options">
          <legend className="field-label">
            Einwilligung <span aria-hidden="true">*</span>
          </legend>

          <label className="check">
            <input
              type="checkbox"
              name="consent"
              required
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? `${slug}-consent-error` : undefined}
            />
            <span className="copy text-[1.05rem]">
              Ich bin einverstanden, dass mein Name für diese Petition gespeichert und mit der Unterschriftenliste
              übergeben wird.
            </span>
          </label>
          {errors.consent && (
            <p id={`${slug}-consent-error`} className="field-error" role="alert">
              {errors.consent}
            </p>
          )}
        </fieldset>

        {/* Honeypot gegen Bots – für Menschen unsichtbar */}
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="form-alert">
          {state.message}
        </p>
      )}

      <button type="submit" className="pill mt-6 w-full text-[1.25rem] sm:text-[1.45rem]" disabled={pending}>
        {pending ? (
          <>
            <span className="spinner" aria-hidden="true" />
            <span>Wird gespeichert …</span>
          </>
        ) : (
          <>
            <CheckIcon className="h-[0.95em] w-[0.95em]" />
            <span>Unterschreiben</span>
          </>
        )}
      </button>

      <p className="copy mt-6 text-[0.95rem]">
        Wir speichern nur, was du hier einträgst – keine E-Mail-Adresse, kein Tracking. Löschen lassen kannst du deine
        Unterschrift jederzeit per Mail an{" "}
        <a href={`mailto:${email}`} className="nav-link font-bold inline-flex items-center gap-1">
          <MailIcon className="h-[0.95em] w-[0.95em]" />
          {email}
        </a>
        . Bist du unter 16? Dann sprich vorher kurz mit deinen Eltern.
      </p>
    </form>
  );
}
