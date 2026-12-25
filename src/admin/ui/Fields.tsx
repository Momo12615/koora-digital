'use client';

import { ICONS } from '@/data/icons';
import type { Field, FieldGroup } from '../schema';
import { TONES, type Errors, type Values } from '../validate';
import { describe, FieldShell } from './FieldShell';
import { ImageField } from './ImageField';
import { order } from './rise';

const INPUT_TYPES = { text: 'text', url: 'url', phone: 'tel', email: 'email', suggest: 'text', date: 'date', number: 'number' };

interface FieldInputProps {
  field: Field;
  value: Values[string] | undefined;
  error?: string;
  onBusy: (busy: boolean) => void;
}

export const Toggle = ({ name, label, help, defaultChecked }: { name: string; label: string; help?: string; defaultChecked: boolean }) => (
  <div data-field={name}>
    <label className="flex items-start gap-3 cursor-pointer">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative mt-0.5 h-7 w-12 shrink-0 rounded-full bg-gray transition-colors duration-200 peer-checked:bg-petrol peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-orange after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform after:duration-200"
      />
      <span>
        <span className="font-medium text-petrol">{label}</span>
        {help && <span className="block text-sm text-gray-dark mt-1">{help}</span>}
      </span>
    </label>
  </div>
);

const FieldInput = ({ field, value, error, onBusy }: FieldInputProps) => {
  const { name, kind, label, help, required, placeholder } = field;
  if (kind === 'toggle') return <Toggle name={name} label={label} help={help} defaultChecked={value === true} />;

  const text = Array.isArray(value) ? value.join('\n') : String(value ?? '');
  const shared = {
    id: name,
    name,
    placeholder,
    defaultValue: text,
    'aria-invalid': Boolean(error),
    'aria-describedby': describe(name, help, error),
  };
  const option = 'has-checked:border-petrol has-checked:bg-orange/15 has-focus-visible:outline-2 has-focus-visible:outline-orange border-2 border-gray-medium rounded-xl cursor-pointer text-sm text-petrol';

  return (
    <FieldShell {...{ name, label, help, error, required }} group={kind === 'icon' || kind === 'tone'}>
      {(kind === 'textarea' || kind === 'lines') && (
        <textarea {...shared} rows={kind === 'lines' ? Math.max(4, text.split('\n').length + 1) : 4} className="field resize-y field-sizing-content min-h-28" />
      )}
      {kind === 'choice' && (
        <select {...shared} className="field">
          <option value="">Choisir…</option>
          {field.options.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
      )}
      {(kind === 'text' || kind === 'url' || kind === 'phone' || kind === 'email' || kind === 'suggest' || kind === 'date' || kind === 'number') && (
        <input {...shared} type={INPUT_TYPES[kind]} list={kind === 'suggest' ? `${name}-choix` : undefined} min={kind === 'number' ? 1 : undefined} className="field" />
      )}
      {kind === 'suggest' && (
        <datalist id={`${name}-choix`}>{field.options.map((item) => <option key={item} value={item} />)}</datalist>
      )}
      {kind === 'image' && (
        <ImageField name={name} defaultValue={text} describedBy={describe(name, help, error)} onBusy={onBusy} />
      )}
      {kind === 'tone' && (
        <div className="flex flex-wrap gap-3">
          {TONES.map((tone) => (
            <label key={tone.value} className={`${option} flex items-center gap-2 p-2 pr-3`}>
              <input type="radio" name={name} value={tone.value} defaultChecked={(text || TONES[0].value) === tone.value} className="sr-only" />
              <span className={`w-8 h-8 rounded-sm ${tone.className}`} /> {tone.label}
            </label>
          ))}
        </div>
      )}
      {kind === 'icon' && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-2">
          {Object.entries(ICONS).map(([key, { label: iconLabel, icon: Icon }]) => (
            <label key={key} className={`${option} flex flex-col items-center gap-1 py-3 px-1 text-center`}>
              <input type="radio" name={name} value={key} defaultChecked={(text || 'Star') === key} className="sr-only" />
              <Icon size={24} aria-hidden="true" /> {iconLabel}
            </label>
          ))}
        </div>
      )}
    </FieldShell>
  );
};

/** Champs courts, rangés à deux par ligne quand ils n'ont pas de texte d'aide. */
const SHORT_KINDS = new Set<Field['kind']>(['text', 'choice', 'suggest', 'phone', 'email', 'url', 'date', 'number']);

interface FieldGroupsProps {
  groups: FieldGroup[];
  values: Values;
  errors: Errors;
  onBusy: (busy: boolean) => void;
}

export const FieldGroups = ({ groups, values, errors, onBusy }: FieldGroupsProps) => groups.map((group, index) => (
  <section key={group.title} style={order(index + 5)} className="rise shadow-sm bg-white rounded-xl p-5 sm:p-8 mb-6">
    <h2 className="text-xl text-petrol">{group.title}</h2>
    {group.help && <p className="mt-1 text-gray-dark">{group.help}</p>}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
      {group.fields.map((field) => (
        <div key={field.name} className={SHORT_KINDS.has(field.kind) && !field.help ? '' : 'sm:col-span-2'}>
          <FieldInput field={field} value={values[field.name]} error={errors[field.name]} onBusy={onBusy} />
        </div>
      ))}
    </div>
  </section>
));
