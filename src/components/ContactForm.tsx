import { useEffect, useState } from 'react'
import { Contact } from '../store/contactsSlice'
import {
  Card,
  Form,
  ButtonPrimary,
  ButtonSecondary
} from '../styles/GlobalStyles'

interface Props {
  contacts: Contact[]
  onSave: (contact: Contact) => void
  contactEditing: Contact | null
  onCancelEdit: () => void
}

const formatPhone = (v: string) =>
  v
    .replace(/\D/g, '')
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d)(\d{4})$/, '$1-$2')

export function ContactForm({
  contacts,
  onSave,
  contactEditing,
  onCancelEdit
}: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [useEmail, setUseEmail] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (contactEditing) {
      setName(contactEditing.name)
      setPhone(contactEditing.phone)
      setEmail(contactEditing.email ?? '')
      setUseEmail(!!contactEditing.email)
    }
  }, [contactEditing])

  const validate = () => {
    if (!name.trim()) return 'Nome obrigatório'
    if (name.length > 25) return 'Máx. 25 caracteres'

    const phoneDigits = phone.replace(/\D/g, '')
    if (phoneDigits.length < 10) return 'Telefone inválido'

    const phoneExists = contacts.some(
      (c) => c.phone === phone && c.id !== contactEditing?.id
    )
    if (phoneExists) return 'Telefone já cadastrado'

    if (useEmail && email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) return 'Email inválido'
    }

    return ''
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const err = validate()
    if (err) {
      setError(err)
      return
    }

    onSave({
      id: contactEditing?.id ?? Date.now(),
      name,
      phone,
      email: useEmail ? email : ''
    })

    setName('')
    setPhone('')
    setEmail('')
    setUseEmail(false)
    setError('')
  }

  return (
    <Card>
      <Form onSubmit={handleSubmit}>
        <h3>{contactEditing ? 'Editar contato' : 'Novo contato'}</h3>

        {error && <small style={{ color: '#dc2626' }}>{error}</small>}

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={25}
          placeholder="Nome"
        />

        <input
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
          placeholder="Telefone"
          maxLength={15}
        />

        <label>
          <input
            type="checkbox"
            checked={useEmail}
            onChange={() => setUseEmail(!useEmail)}
          />{' '}
          Informar email
        </label>

        {useEmail && (
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
        )}

        <ButtonPrimary type="submit">
          {contactEditing ? 'Salvar' : 'Adicionar'}
        </ButtonPrimary>

        {contactEditing && (
          <ButtonSecondary type="button" onClick={onCancelEdit}>
            Cancelar
          </ButtonSecondary>
        )}
      </Form>
    </Card>
  )
}
