'use client';

import PerfilRh from '../perfilRH/perfilrh';
import PerfilRhTeste from '../perfilRH/perfilRHTESTE';
import './header.module.css';
import Link from "next/link";
import { ArrowRight, CircleX, Logs, Undo2 } from "lucide-react";
import "./header.css";

import { useState } from 'react';
 

export default function Header() {
    return (
        <header className='headerContainer'>
            <div className='rowHeader'>
                <Link href="/homeFuncionario">
                    <img className='Logo w-20' src="/imgs/logo.svg" alt="Logo NextHire" onClick={() => window.location.href = '/homeFuncionario'} />
                </Link>
                <nav className='nav'>
                    <Link href="/homeFuncionario">Dashboard</Link> 
                    <Link href="/vagas">Vagas</Link>
                    <Link href="/processo-seletivo">Processos Seletivos</Link>
                    <Link href="/entrevista">Entrevistas</Link>
                </nav>
                <PerfilRhTeste  />
            </div>
        </header>
    );
}
