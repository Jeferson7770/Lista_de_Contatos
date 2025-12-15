import styled, { createGlobalStyle } from 'styled-components'
import variaveis from './variaveis'

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: 'Inter', system-ui, sans-serif;
    background: linear-gradient(180deg, #f8fafc, #eef2ff);
    color:  ${variaveis.text};
  }

  button {
    font-family: inherit;
    cursor: pointer;
  }
`

export const Container = styled.div`
  max-width: 820px;
  margin: 0 auto;
  padding: 20px 16px;
`

export const Card = styled.div`
  background: ${variaveis.branco};
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;

  input {
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid #e5e7eb;
    font-size: 14px;

    &:focus {
      outline: none;
      border-color: #6366f1;
      box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
    }
  }
`

export const ButtonPrimary = styled.button`
  background: linear-gradient(135deg, ${variaveis.verde1}, ${variaveis.verde2});
  color: ${variaveis.branco};
  border: none;
  padding: 10px;
  border-radius: 10px;
`

export const ButtonSecondary = styled.button`
  background: ${variaveis.amarelo};
  border: none;
  padding: 8px;
  border-radius: 10px;
`

export const ButtonDanger = styled.button`
  background: ${variaveis.vermelho};
  color: ${variaveis.branco};
  border: none;
  padding: 8px;
  border-radius: 10px;
`

export const SearchWrapper = styled.div`
  display: flex;
  gap: 8px;
  margin: 16px 0;
`

export const SearchToggleButton = styled.button`
  background: ${variaveis.azul};
  color: ${variaveis.branco};
  border: none;
  padding: 8px 12px;
  border-radius: 10px;
`

export const SearchInput = styled.input<{ $visible: boolean }>`
  width: 100%;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;

  @media (max-width: 640px) {
    display: ${({ $visible }) => ($visible ? 'block' : 'none')};
  }
`

export const ContactList = styled.ul`
  list-style: none;
  padding: 0;
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px;
`

export const ContactItem = styled.li`
  background: ${variaveis.branco};
  padding: 14px;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.03);
  }

  strong {
    display: block;
    margin-bottom: 4px;
  }

  div {
    display: flex;
    gap: 6px;
    margin-top: 8px;
  }
`
