import { format } from 'date-fns';
import { Entrevista } from '@/@types/Home';
import styles from './cardAgendaHome.module.css';

interface CardAgendaHomeProps {
    entrevista: Entrevista;
}

// A API devolve o horário "de relógio" com sufixo Z; sem o Z o JS interpreta como horário local.
function formatarHorario(data: string | null): string {
    if (!data) return '--:--';
    const horario = new Date(data.replace(/Z$/, ''));
    return Number.isNaN(horario.getTime()) ? '--:--' : format(horario, 'HH:mm');
}

function iniciais(nome: string): string {
    const partes = nome.trim().split(/\s+/).filter(Boolean);
    if (partes.length === 0) return '?';
    const primeira = partes[0][0];
    const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';
    return (primeira + ultima).toUpperCase();
}

export default function CardAgendaHome({ entrevista }: CardAgendaHomeProps) {
    if (!entrevista) return null;

    const candidatos = entrevista.listaCandidatos ?? [];
    const nomePrincipal = candidatos[0]?.nomeCandidato ?? 'Sem candidato';
    const outros = candidatos.length > 1 ? ` +${candidatos.length - 1}` : '';

    return (
        <main className={styles.mainCardAgendaHome}>
            <hr className={styles.linhaHorizontal} />
            <div className={styles.infosAgenda}>
                <div className={styles.userCircle}>
                    <p className='flex'>{iniciais(nomePrincipal)}</p>
                </div>
                <div className={styles.textoInfos}>
                    <p>{formatarHorario(entrevista.dataInicio)}</p>
                    <p>{nomePrincipal}{outros} | {entrevista.tituloEntrevista}</p>
                </div>
            </div>
        </main>
    );
}