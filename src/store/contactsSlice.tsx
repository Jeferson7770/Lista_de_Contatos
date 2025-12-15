import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Contact {
  id: number
  name: string
  email: string
  phone: string
}

// CONTATOS INICIAIS
const initialState: Contact[] = [
  {
    id: 1,
    name: 'Jeferson Moreira',
    phone: '(11) 95052-3010',
    email: 'jefersonmoreira770@gmail.com'
  },
  {
    id: 2,
    name: 'João Santos',
    phone: '(21) 91234-5678',
    email: 'joao@email.com'
  },
  {
    id: 3,
    name: 'Ana Pereira',
    phone: '(31) 99876-5432',
    email: 'ana@email.com'
  }
]

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      state.push(action.payload)
    },

    removeContact: (state, action: PayloadAction<number>) => {
      return state.filter((contact) => contact.id !== action.payload)
    },

    editContact: (state, action: PayloadAction<Contact>) => {
      const index = state.findIndex(
        (contact) => contact.id === action.payload.id
      )

      if (index !== -1) {
        state[index] = action.payload
      }
    }
  }
})

export const { addContact, removeContact, editContact } = contactsSlice.actions

export default contactsSlice.reducer
