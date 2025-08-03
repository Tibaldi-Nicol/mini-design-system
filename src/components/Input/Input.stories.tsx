
// Importa i tipi necessari da Storybook e il componente Input
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Input } from './Input';

// Metadati per Storybook
const meta: Meta<typeof Input> = {
  title: 'Components/Input', // Titolo della sezione in Storybook
  component: Input, // Componente da mostrare
  tags: ['autodocs'], // Abilita la documentazione automatica
};

export default meta;
type Story = StoryObj<typeof Input>;

// Storia base dell'input, con stato locale per vedere il valore che cambia
export const Basic: Story = {
  render: (args) => {
    // Stato locale per il valore dell'input
    const [value, setValue] = useState('');
    return (
      <Input
        {...args}
        value={value}
        onChange={e => setValue(e.target.value)}
      />
    );
  },
  args: {
    placeholder: 'Scrivi qui...', // Testo di esempio
  },
};
