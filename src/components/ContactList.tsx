import { Contact } from '../store/contactsSlice'
import {
  ContactList as List,
  ContactItem,
  ButtonSecondary,
  ButtonDanger
} from '../styles/GlobalStyles'

interface Props {
  contacts: Contact[]
  onEdit: (c: Contact) => void
  onDelete: (id: number) => void
}

export function ContactList({ contacts, onEdit, onDelete }: Props) {
  return (
    <List>
      {contacts.map((c) => (
        <ContactItem key={c.id}>
          <strong>{c.name}</strong>
          <p>{c.phone}</p>
          {c.email && <p>{c.email}</p>}

          <div>
            <ButtonSecondary onClick={() => onEdit(c)}>Editar</ButtonSecondary>

            <ButtonDanger onClick={() => onDelete(c.id)}>Excluir</ButtonDanger>
          </div>
        </ContactItem>
      ))}
    </List>
  )
}
