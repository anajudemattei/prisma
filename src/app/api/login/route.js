import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(request) {
    try {
        const {nome, senha} = await request.json();

        const usuario = await prisma.usuario.findUnique({
            where: { nome: nome }
        })
        if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
            return NextResponse.json({ erro: "Nome ou senha incorretos" })
        }
        return NextResponse.json({ 
            sucesso: true,
            usuario: { id: usuario.id, nome: usuario.nome
        } })
}catch (error) {
    console.log('Erro no login:', error);
        return NextResponse.json({erro: "erro no servidor"})
        }
}