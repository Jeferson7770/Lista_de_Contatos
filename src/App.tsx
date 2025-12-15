import { useState } from 'react'
import { Contact } from './store/contactsSlice'
import { addContact, editContact, removeContact } from './store/contactsSlice'

import { useAppDispatch, useAppSelector } from './store/hooks'

import { ContactForm } from './components/ContactForm'
import { ContactList } from './components/ContactList'

import {
  GlobalStyle,
  Container,
  SearchWrapper,
  SearchInput,
  SearchToggleButton
} from './styles/GlobalStyles'

export default function App() {
  console.log('APP COM REDUX RENDERIZOU')

  const dispatch = useAppDispatch()
  const contacts = useAppSelector((state) => state.contacts)

  console.log('CONTACTS REDUX:', contacts)

  const [editing, setEditing] = useState<Contact | null>(null)
  const [search, setSearch] = useState('')
  const [showSearch, setShowSearch] = useState(false)

  const handleSave = (contact: Contact) => {
    if (editing) {
      dispatch(editContact(contact))
    } else {
      dispatch(addContact(contact))
    }
    setEditing(null)
  }

  const handleDelete = (id: number) => {
    dispatch(removeContact(id))
  }

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  )

  return (
    <>
      <GlobalStyle />
      <Container>
        <ContactForm
          contacts={contacts}
          onSave={handleSave}
          contactEditing={editing}
          onCancelEdit={() => setEditing(null)}
        />

        <SearchWrapper>
          <SearchToggleButton onClick={() => setShowSearch(!showSearch)}>
            🔍 Buscar
          </SearchToggleButton>

          <SearchInput
            $visible={showSearch}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar contato"
          />
        </SearchWrapper>

        <ContactList
          contacts={filtered}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      </Container>
    </>
  )
}
