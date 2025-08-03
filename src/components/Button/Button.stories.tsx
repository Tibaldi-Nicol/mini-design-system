// Importa i tipi necessari da Storybook per tipizzare le storie
// Meta: serve a definire i metadati della storia (titolo, componente, ecc.)
// StoryObj: serve a tipizzare le singole storie
import type { Meta, StoryObj } from '@storybook/react-vite';

// Importa il componente Button che vogliamo mostrare in Storybook
import { Button } from './Button';

// Definisce i metadati della storia:
// - title: dove apparirà il componente nella sidebar di Storybook
// - component: il componente React da documentare
// - tags: opzioni aggiuntive (es: autodocs per la documentazione automatica)
const meta: Meta<typeof Button> = {
  title: 'Components/Button', // Titolo della sezione in Storybook
  component: Button, // Componente da mostrare
  tags: ['autodocs'], // Abilita la documentazione automatica
};

// Esporta i metadati come default, così Storybook sa a quale componente si riferisce
export default meta;

// Definisce il tipo Story per tipizzare le storie del Button
type Story = StoryObj<typeof Button>;

// Storia per la variante "primary" del Button
// args: sono le proprietà che verranno passate al componente Button in questa storia
export const Primary: Story = {
  args: {
    label: 'Click Me', // Testo del bottone
    variant: 'primary', // Variante primaria
  },
};

// Storia per la variante "secondary" del Button
// args: sono le proprietà che verranno passate al componente Button in questa storia
export const Secondary: Story = {
  args: {
    label: 'Cancel', // Testo del bottone
    variant: 'secondary', // Variante secondaria
  },
};
