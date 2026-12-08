'use client';

import { useParams } from 'next/navigation';
import FormVaga from '@/components/formVaga/formVaga';

export default function EditarVagaPage() {
    const params = useParams<{ id: string }>();
    const vagaId = Number(params.id);

    return <FormVaga vagaId={Number.isInteger(vagaId) && vagaId > 0 ? vagaId : null} />;
}
