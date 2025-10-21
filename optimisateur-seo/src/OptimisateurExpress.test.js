import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('OptimisateurExpress', () => {
  test('should analyze text and generate optimized result', () => {
    render(<App />);

    const originalTextInput = screen.getByPlaceholderText(/Ligne 1: Titre du produit/i);
    const keywordInput = screen.getByPlaceholderText(/Ex: Chaussures running, Ordinateur portable.../i);

    const title = 'Super Chaussures de Course';
    const description = 'Ces chaussures sont parfaites pour la course. Avec ces chaussures, votre course sera plus agréable.';
    const keyword = 'course';

    fireEvent.change(originalTextInput, { target: { value: `${title}\n${description}` } });
    fireEvent.change(keywordInput, { target: { value: keyword } });

    // Verify analysis
    expect(screen.getByText(/Titre: 26 caractères/i)).toBeInTheDocument();
    expect(screen.getByText(/Description: 15 mots/i)).toBeInTheDocument();
    expect(screen.getByText(/Fréquence description: 2x/i)).toBeInTheDocument();
    expect(screen.getByText(/Dans le titre/i)).toBeInTheDocument();

    // Verify optimized result
    expect(screen.getByText(/Course - Super Chaussures de Course/i)).toBeInTheDocument();

    expect(screen.getByText(/• Ces chaussures sont parfaites pour la course/i)).toBeInTheDocument();
    expect(screen.getByText(/• Votre course sera plus agréable/i)).toBeInTheDocument();

    expect(screen.getByText(/Cette solution offre ces chaussures sont parfaites pour la course\. avec ces chaussures, votre course sera plus agréable\./i)).toBeInTheDocument();
  });

  test('should update summary paragraph based on selected tone', () => {
    render(<App />);

    const originalTextInput = screen.getByPlaceholderText(/Ligne 1: Titre du produit/i);
    const keywordInput = screen.getByPlaceholderText(/Ex: Chaussures running, Ordinateur portable.../i);
    const toneSelect = screen.getByLabelText(/Tonalité Souhaitée/i);

    const title = 'Super Chaussures de Course';
    const description = 'Ces chaussures sont parfaites pour la course. Avec ces chaussures, votre course sera plus agréable.';
    const keyword = 'course';

    fireEvent.change(originalTextInput, { target: { value: `${title}\n${description}` } });
    fireEvent.change(keywordInput, { target: { value: keyword } });

    // Change tone to "Décontracté"
    fireEvent.change(toneSelect, { target: { value: 'Décontracté' } });

    // Verify updated summary paragraph
    expect(screen.getByText(/Découvrez un produit qui ces chaussures sont parfaites pour la course\. avec ces chaussures, votre course sera plus agréable\./i)).toBeInTheDocument();
  });
});
