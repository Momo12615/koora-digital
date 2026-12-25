'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import type { ContentType } from '@/data/types';
import { saveContent } from '../actions';
import type { FieldGroup } from '../schema';
import type { Values } from '../validate';
import { FieldGroups, Toggle } from './Fields';
import { SaveBar } from './SaveBar';
import { useSave } from './useSave';

interface ContentFormProps {
  type: ContentType;
  id: number | null;
  groups: FieldGroup[];
  values: Values;
  published: boolean;
}

export const ContentForm = ({ type, id, groups, values, published }: ContentFormProps) => {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const { errors, saving, onSubmit } = useSave(saveContent.bind(null, type, id), () => {
    toast.success('C’est enregistré. Le site est à jour.');
    router.push(`/admin/${type}`);
  });

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroups groups={groups} values={values} errors={errors} onBusy={setUploading} />
      <section className="rise shadow-sm bg-white rounded-xl p-5 sm:p-8 mb-6">
        <Toggle name="published" label="Visible sur le site" help="Désactivez pour préparer sans montrer aux visiteurs." defaultChecked={published} />
      </section>
      <SaveBar saving={saving} uploading={uploading} cancelTo={`/admin/${type}`} />
    </form>
  );
};
