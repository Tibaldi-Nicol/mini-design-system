// Importa la libreria React per poter usare JSX e i componenti
import React from 'react';

// Importa gli stili CSS come oggetto (CSS Modules)
// Questo permette di usare nomi di classi locali senza conflitti globali
import styles from './Button.module.css';

// Definisce le proprietà (props) che il componente Button può ricevere
export interface ButtonProps {
  // Testo che verrà visualizzato all'interno del bottone
  label: string;
  // Funzione opzionale che verrà eseguita quando l'utente clicca il bottone
  onClick?: () => void;
  // Variante opzionale per cambiare lo stile del bottone (primary o secondary)
  variant?: 'primary' | 'secondary';
}

// Definisce il componente Button come Functional Component di React
// Riceve le props definite sopra e restituisce un elemento JSX
export const Button: React.FC<ButtonProps> = ({
  label, // Testo da mostrare
  onClick, // Funzione da eseguire al click
  variant = 'primary', // Se non specificato, usa la variante 'primary'
}) => {
  // Ritorna il markup del bottone
  return (
    // Il tag <button> HTML
    // className: applica la classe CSS corrispondente alla variante scelta
    // onClick: collega la funzione di click se fornita
    <button className={styles[variant]} onClick={onClick}>
      {/* Mostra il testo passato tramite la prop label */}
      {label}
    </button>
  );
};
