
// Importa React per poter usare JSX e i componenti
import React from 'react';

// Importa gli stili CSS come oggetto (CSS Modules)
import styles from './Input.module.css';

// Definisce le proprietà (props) che il componente Input può ricevere
export interface InputProps {
  // Valore attuale dell'input
  value: string;
  // Funzione chiamata quando il valore cambia
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  // Placeholder opzionale (testo grigio di esempio)
  placeholder?: string;
}

// Componente Input come Functional Component di React
export const Input: React.FC<InputProps> = ({
  value, // Valore attuale
  onChange, // Funzione chiamata al cambiamento
  placeholder, // Testo di esempio
}) => {
  // Ritorna il markup dell'input
  return (
    // Il tag <input> HTML
    // className: applica la classe CSS base
    // value: valore controllato
    // onChange: gestore dell'evento di cambiamento
    // placeholder: testo di esempio
    <input
      className={styles.input}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type="text"
    />
  );
};
