import React, { useState, useMemo } from 'react';
import { Copy, Check, AlertCircle, TrendingUp, Zap } from 'lucide-react';

const OptimisateurExpress = () => {
  const [texteOriginal, setTexteOriginal] = useState('');
  const [motCle, setMotCle] = useState('');
  const [tonalite, setTonalite] = useState('Professionnel');
  const [limiteTitre, setLimiteTitre] = useState(60);
  const [limiteDescription, setLimiteDescription] = useState(100);
  const [copied, setCopied] = useState(false);

  // Analyse du texte
  const analyse = useMemo(() => {
    const lignes = texteOriginal.split('\n').filter(l => l.trim());
    const titre = lignes[0] || '';
    const description = lignes.slice(1).join(' ');

    const nbMotsTitre = titre.trim().split(/\s+/).filter(m => m).length;
    const nbCaracteresTitre = titre.length;
    const nbMotsDescription = description.trim().split(/\s+/).filter(m => m).length;

    const motCleNormalize = motCle.toLowerCase().trim();
    const motCleDansTitre = titre.toLowerCase().includes(motCleNormalize);

    // Compter la fréquence du mot-clé dans la description
    const descLower = description.toLowerCase();
    const regex = new RegExp(motCleNormalize.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const frequenceMotCle = (descLower.match(regex) || []).length;

    return {
      titre,
      description,
      nbMotsTitre,
      nbCaracteresTitre,
      nbMotsDescription,
      motCleDansTitre,
      frequenceMotCle
    };
  }, [texteOriginal, motCle]);

  // Génération du titre optimisé
  const titreOptimise = useMemo(() => {
    if (!motCle || !analyse.titre) return '';

    const motCleCapitalized = motCle.charAt(0).toUpperCase() + motCle.slice(1);
    let nouveauTitre = analyse.titre;

    // Si le mot-clé n'est pas au début, le mettre au début
    if (!analyse.titre.toLowerCase().startsWith(motCle.toLowerCase())) {
      nouveauTitre = `${motCleCapitalized} - ${analyse.titre}`;
    }

    // Tronquer si nécessaire
    if (nouveauTitre.length > limiteTitre) {
      nouveauTitre = nouveauTitre.substring(0, limiteTitre - 3) + '...';
    }

    return nouveauTitre;
  }, [motCle, analyse.titre, limiteTitre]);

  // Extraction des puces (caractéristiques)
  const puces = useMemo(() => {
    if (!analyse.description) return [];

    // Logique simple: chercher des phrases séparées par points ou virgules
    const phrases = analyse.description
      .split(/[.,;]/)
      .map(p => p.trim())
      .filter(p => p.length > 15 && p.length < 100)
      .slice(0, 5);

    // Transformer en avantages clients (formulation simple)
    return phrases.map(phrase => {
      // Ajouter un verbe d'action si la phrase n'en commence pas par un
      if (phrase.match(/^(le|la|les|un|une|des)/i)) {
        return `Profitez de ${phrase.toLowerCase()}`;
      }
      return phrase.charAt(0).toUpperCase() + phrase.slice(1);
    });
  }, [analyse.description]);

  // Génération du paragraphe résumé
  const paragrapheResume = useMemo(() => {
    if (!analyse.description) return '';

    const mots = analyse.description.trim().split(/\s+/).slice(0, 50);
    let resume = mots.join(' ');

    // Adapter le ton
    const prefixes = {
      'Professionnel': 'Cette solution offre',
      'Décontracté': 'Découvrez un produit qui',
      'Luxe': 'Succombez à l\'excellence avec',
      'Familial': 'Toute la famille appréciera',
      'Technique': 'Spécialement conçu pour'
    };

    if (resume.length > 10) {
      resume = `${prefixes[tonalite] || 'Découvrez'} ${resume.toLowerCase()}`;
      if (!resume.endsWith('.')) resume += '.';
    }

    return resume;
  }, [analyse.description, tonalite]);

  // Génération du format final
  const resultatFinal = useMemo(() => {
    if (!titreOptimise) return '';

    return `--- LIVRAISON OPTIMISATEUR EXPRESS ---

✅ TITRE OPTIMISÉ (Caractères: ${titreOptimise.length}/${limiteTitre})
${titreOptimise}

✅ DESCRIPTION OPTIMISÉE

${puces.map(p => `• ${p}`).join('\n')}

${paragrapheResume}

---`;
  }, [titreOptimise, limiteTitre, puces, paragrapheResume]);

  const handleCopy = () => {
    navigator.clipboard.writeText(resultatFinal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mb-2">
            <Zap className="w-12 h-12 text-orange-500 mb-2 sm:mb-0" />
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-800">Optimisateur Express</h1>
              <p className="text-gray-600 text-base lg:text-lg">Accélérez l'optimisation de vos fiches produits e-commerce</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Colonne de gauche - Formulaire */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <TrendingUp className="w-7 h-7 text-purple-600" />
              Données d'entrée
            </h2>

            {/* Champ 1 */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                1. Texte Original du Produit (Titre et Description)
              </label>
              <textarea
                className="w-full h-32 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                placeholder="Ligne 1: Titre du produit&#10;Lignes suivantes: Description complète..."
                value={texteOriginal}
                onChange={(e) => setTexteOriginal(e.target.value)}
              />
              <div className="mt-2 text-xs text-gray-500">
                Titre: {analyse.nbCaracteresTitre} caractères • Description: {analyse.nbMotsDescription} mots
              </div>
            </div>

            {/* Champ 2 */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                2. Mot-Clé Principal Cible
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                placeholder="Ex: Chaussures running, Ordinateur portable..."
                value={motCle}
                onChange={(e) => setMotCle(e.target.value)}
              />
              {motCle && (
                <div className="mt-2 flex items-center gap-4 text-sm">
                  <div className={`flex items-center gap-1 ${analyse.motCleDansTitre ? 'text-green-600' : 'text-red-600'}`}>
                    {analyse.motCleDansTitre ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                    <span>Dans le titre</span>
                  </div>
                  <div className="text-gray-600">
                    Fréquence description: {analyse.frequenceMotCle}x
                  </div>
                </div>
              )}
            </div>

            {/* Champ 3 */}
            <div className="mb-5">
              <label htmlFor="tonalite-select" className="block text-sm font-semibold text-gray-700 mb-2">
                3. Tonalité Souhaitée
              </label>
              <select
                id="tonalite-select"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                value={tonalite}
                onChange={(e) => setTonalite(e.target.value)}
              >
                <option>Professionnel</option>
                <option>Décontracté</option>
                <option>Luxe</option>
                <option>Familial</option>
                <option>Technique</option>
              </select>
            </div>

            {/* Champs 4 et 5 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  4. Limite Titre (car.)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                  value={limiteTitre}
                  onChange={(e) => setLimiteTitre(parseInt(e.target.value) || 60)}
                  min="30"
                  max="150"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  5. Limite Desc. (mots)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                  value={limiteDescription}
                  onChange={(e) => setLimiteDescription(parseInt(e.target.value) || 100)}
                  min="50"
                  max="300"
                />
              </div>
            </div>

            {/* Alertes */}
            {analyse.nbCaracteresTitre > limiteTitre && (
              <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm text-red-700">Le titre dépasse la limite de {limiteTitre} caractères</span>
              </div>
            )}
            {analyse.nbMotsDescription > limiteDescription && (
              <div className="mt-2 p-3 bg-yellow-100 border border-yellow-300 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <span className="text-sm text-yellow-700">La description dépasse la limite de {limiteDescription} mots</span>
              </div>
            )}
          </div>

          {/* Colonne de droite - Résultat */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <Check className="w-7 h-7 text-green-600" />
              Résultat Optimisé
            </h2>

            {resultatFinal ? (
              <>
                <div className="bg-gray-50 rounded-lg p-4 lg:p-6 mb-4 font-mono text-sm whitespace-pre-wrap border-2 border-gray-200 max-h-[28rem] overflow-y-auto">
                  {resultatFinal}
                </div>

                <button
                  onClick={handleCopy}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-5 lg:py-4 lg:px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 transition flex items-center justify-center gap-2 shadow-lg text-base lg:text-lg"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5" />
                      Copié !
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" />
                      Copier le Résultat
                    </>
                  )}
                </button>

                <div className="mt-4 p-3 lg:p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs lg:text-sm text-blue-800">
                    <strong>💡 Astuce:</strong> Copiez ce résultat et utilisez-le comme base pour votre copywriting créatif !
                  </p>
                </div>
              </>
            ) : (
              <div className="bg-gray-50 rounded-lg p-8 lg:p-12 text-center border-2 border-dashed border-gray-300 flex flex-col justify-center items-center h-full min-h-[20rem]">
                <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-base lg:text-lg">Remplissez les champs pour voir le résultat optimisé</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-white text-sm">
          <p>⚡ Optimisateur Express - Gagnez du temps sur vos optimisations e-commerce</p>
        </div>
      </div>
    </div>
  );
};

export default OptimisateurExpress;
