'use client';

import { toast } from 'sonner';
import type { Result } from '../actions';
import type { FieldGroup } from '../schema';
import type { Values } from '../validate';
import { FieldGroups } from './Fields';
import { SaveBar } from './SaveBar';
import { useSave } from './useSave';

interface SettingsFormProps {
  groups: FieldGroup[];
  values: Values;
  action: (form: FormData) => Promise<Result>;
}

const noUpload = () => undefined;

/** Formulaire d'une page de textes, sans photo. */
export const SettingsForm = ({ groups, values, action }: SettingsFormProps) => {
  const { errors, saving, onSubmit } = useSave(action, () => toast.success('C’est enregistré. Le site est à jour.'));
  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroups groups={groups} values={values} errors={errors} onBusy={noUpload} />
      <SaveBar saving={saving} uploading={false} />
    </form>
  );
};
