'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { usuarioService } from '@/service/usuarioService'
import { useRouter } from 'next/navigation'
import { etapaEntrevista } from '@/service/entrevistaService'


export function useEntrevista() {
    const[nome, setNome] = useState<string>()
    const[nomeEntrevistador, setNomeEntrevistador] = useState<string>()
    const[nomeCandidato, setnomeCandidato] = useState<string>()
    const[nomeVaga, setNomeVaga] = useState<string>()
    const[etapaEntrevista, setEtapaEntrevista] = useState<etapaEntrevista>()
    const[data, setData] = useState<Date>()
    

    const router = useRouter()

    const buscarEntrevistaPorId = async(e: React.FormEvent,entrevistaId:number) => {

        
    }

}