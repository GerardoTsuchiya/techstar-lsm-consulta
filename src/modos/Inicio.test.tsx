import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Inicio } from './Inicio';

describe('Pantalla de inicio', () => {
  it('ofrece «Paciente por red» en desarrollo o dentro de la app de escritorio', () => {
    render(<Inicio mostrarPacienteRed />);
    expect(screen.getByText('Paciente por red')).toBeTruthy();
  });

  it('en la versión web publicada oculta «Paciente por red» y deja los modos de un solo navegador', () => {
    render(<Inicio mostrarPacienteRed={false} />);
    expect(screen.queryByText('Paciente por red')).toBeNull();
    expect(screen.getByText('Demostración en una pantalla')).toBeTruthy();
    expect(screen.getByText('Médico')).toBeTruthy();
    expect(screen.getByText('Paciente')).toBeTruthy();
  });
});
