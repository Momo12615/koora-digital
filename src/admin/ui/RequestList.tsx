import { ViewTransition } from 'react';
import Link from 'next/link';
import { Eye, FileText, Mail } from 'lucide-react';
import { deleteRequest } from '@/admin/actions';
import type { SiteRequest } from '@/server/admin';
import { DeleteButton } from './DeleteButton';
import { formatDate, KINDS, StatusBadge } from './requestLabels';
import { order } from './rise';

export const RequestList = ({ requests }: { requests: SiteRequest[] }) => (
  <ul className="space-y-3">
    {requests.map(({ id, kind, name, status, created_at, data }, index) => {
      const Icon = kind === 'devis' ? FileText : Mail;
      return (
        <ViewTransition key={id} default="none" update="item" enter="item-in" exit="item-out">
          <li style={order(index + 6)} className="rise flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-4 rounded-xl bg-white shadow-sm border-2 border-transparent transition-[border-color,box-shadow] duration-200 hover:border-orange hover:shadow-md">
            <Link href={`/admin/demandes/${id}`} className="group flex items-center gap-4 min-w-0 basis-64 grow">
              <span className="size-12 shrink-0 rounded-xl bg-orange/15 text-petrol flex items-center justify-center"><Icon size={24} /></span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-poppins font-semibold text-petrol group-hover:underline">{name}</span>
                  <StatusBadge status={status} />
                </span>
                <span className="block truncate">{data.Services ?? data.Sujet}</span>
                <span className="block text-sm text-gray-dark">{KINDS[kind]}, {formatDate(created_at)}</span>
              </span>
            </Link>
            <div className="flex flex-wrap items-center gap-x-1">
              <Link href={`/admin/demandes/${id}`} className="inline-flex items-center gap-2 min-h-11 px-3 rounded-xl text-sm font-medium text-petrol transition-colors duration-200 hover:bg-orange/15">
                <Eye size={20} /> Ouvrir<span className="sr-only"> la demande de {name}</span>
              </Link>
              <DeleteButton what={`la demande de ${name}`} action={deleteRequest.bind(null, id)} className="text-sm" />
            </div>
          </li>
        </ViewTransition>
      );
    })}
  </ul>
);
