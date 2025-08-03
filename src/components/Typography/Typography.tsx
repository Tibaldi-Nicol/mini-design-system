// Componente per la gestione dei font e della tipografia
import React from 'react';
import styles from './Typography.module.css';

// Props per il componente Typography
export interface TypographyProps {
  // Testo da visualizzare
  children: React.ReactNode;
  // Variante di testo (es: titolo, paragrafo)
  variant?: 'title' | 'subtitle' | 'body';
}

// Componente Typography per gestire i diversi stili di testo
export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body', // Default: testo normale
}) => {
  // Applica la classe CSS in base alla variante
  return <span className={styles[variant]}>{children}</span>;
};
