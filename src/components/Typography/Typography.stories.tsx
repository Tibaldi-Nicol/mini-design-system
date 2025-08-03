// Storie per il componente Typography in Storybook
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Typography } from './Typography';

const meta: Meta<typeof Typography> = {
  title: 'Components/Typography',
  component: Typography,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Typography>;

// Storia per il titolo
export const Title: Story = {
  args: {
    children: 'Questo è un Titolo',
    variant: 'title',
  },
};

// Storia per il sottotitolo
export const Subtitle: Story = {
  args: {
    children: 'Questo è un Sottotitolo',
    variant: 'subtitle',
  },
};

// Storia per il testo normale
export const Body: Story = {
  args: {
    children: 'Questo è un testo di esempio',
    variant: 'body',
  },
};
