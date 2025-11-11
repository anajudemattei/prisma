'use client'

import React from 'react'
import axios from 'axios'
import { Form, Input, Button, message, Alert } from 'antd'
import { useRouter } from 'next/navigation'
import { useState } from 'react'


export default function page() {

  const router = useRouter();
  const [erro, setErro] = useState(null)
  const [carregando, setCarregando] = useState(false)

  const onFinish = async (valor) => {
    setCarregando(true)

    try {
      const {data} = await axios.post('/api/login', valor)
      sessionStorage.setItem('usuario', JSON.stringify(data.usuario))
      router.push('/home')
      setCarregando(false)
    } catch (error) {
      setErro('Erro ao conectar no servidor!')
    }
  }

  return (
    <div>
      <Alert
        message='Erro'
        type='error'
        description={erro}
        closable
        onClose={() => setErro(null)}
      />

      <Form name='login' onFinish={onFinish} loading={carregando}>
    <Form.Item
      label='login'
      name='login'
      rules={[{ required: true, message: 'Digite seu nome'}]}
    >
      <Input />
    </Form.Item>

    <Form.Item
      label='senha'
      name='senha'
      rules={[{ required: true, message: 'Digite sua senha'}]}
    >
      <Input.Password />
    </Form.Item>
    <Form.Item>
      <Button htmlType='submit' type='primary'>Entrar</Button>
    </Form.Item>
  </Form>
    </div>
  )
}
