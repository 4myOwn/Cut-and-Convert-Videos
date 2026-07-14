import React, { useState } from 'react';
import { FiSettings, FiAlertTriangle } from 'react-icons/fi';
import { useVideoStore } from '../store/videoStore';

export const ExportPanel: React.FC = () => {
  const { selectedCodec, crfValue, setSelectedCodec, setCRFValue } = useVideoStore();
  const [showInfo, setShowInfo] = useState(true);

  const getQualityLabel = (crf: number): string => {
    if (crf < 20) return 'Qualidade Máxima (Arquivo Grande)';
    if (crf < 30) return 'Alta Qualidade';
    if (crf < 40) return 'Qualidade Balanceada (Recomendado)';
    if (crf < 50) return 'Boa Compressão';
    return 'Compressão Máxima (Qualidade Reduzida)';
  };

  const getEstimatedSize = (crf: number): string => {
    // Very rough estimation for display purposes
    const baseSize = 10; // MB (placeholder)
    const multiplier = Math.pow(2, (63 - crf) / 10);
    return `${(baseSize * multiplier).toFixed(1)} MB (estimado)`;
  };

  return (
    <div className="w-80 bg-dark-800 border-l border-dark-700 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 px-6 py-4 border-b border-dark-700">
        <FiSettings size={20} className="text-gray-400" />
        <h2 className="text-lg font-semibold text-white">Exportação</h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Codec Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Codec de Vídeo
          </label>
          <select
            value={selectedCodec}
            onChange={(e) => setSelectedCodec(e.target.value as 'vp8' | 'vp9')}
            className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-accent-500"
          >
            <option value="vp8">WebM (VP8)</option>
            <option value="vp9">WebM (VP9) - Recomendado</option>
          </select>
          <p className="mt-2 text-xs text-gray-500">
            VP9 oferece melhor compressão e qualidade que VP8
          </p>
        </div>

        {/* Quality/CRF Control */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Qualidade Constante (CRF)
          </label>
          <div className="relative">
            <input
              type="range"
              min="0"
              max="63"
              value={crfValue}
              onChange={(e) => setCRFValue(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="absolute -top-8 right-0 bg-dark-600 px-2 py-1 rounded text-xs font-mono">
              {crfValue}
            </div>
          </div>
          
          <div className="mt-3 space-y-2">
            <p className="text-sm text-gray-400">{getQualityLabel(crfValue)}</p>
            <p className="text-xs text-gray-500">{getEstimatedSize(crfValue)}</p>
          </div>

          {/* Info/warning box */}
          {showInfo && (
            <div className="mt-4 bg-dark-700/50 border border-dark-600 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <FiAlertTriangle 
                  size={16} 
                  className="text-yellow-500 mt-0.5 flex-shrink-0" 
                />
                <div className="text-xs text-gray-400">
                  <p className="font-medium text-gray-300 mb-1">
                    Dica de Qualidade
                  </p>
                  <p>
                    Valores menores = maior qualidade e arquivo maior<br/>
                    Valores maiores = maior compressão e arquivo menor
                  </p>
                  <p className="mt-2 text-accent-500">
                    Recomendado para WebM: 30 a 40
                  </p>
                </div>
                <button
                  onClick={() => setShowInfo(false)}
                  className="text-gray-500 hover:text-gray-300 ml-auto"
                >
                  ×
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Format info */}
        <div className="bg-dark-700/30 rounded-lg p-4">
          <h3 className="text-sm font-medium text-gray-300 mb-2">
            Formato WebM
          </h3>
          <ul className="text-xs text-gray-500 space-y-1">
            <li>• Codec aberto e livre de royalties</li>
            <li>• Ideal para web e streaming</li>
            <li>• Suporte nativo em navegadores modernos</li>
            <li>• Excelente relação qualidade/tamanho</li>
          </ul>
        </div>
      </div>

      {/* Footer with shortcuts hint */}
      <div className="px-6 py-4 border-t border-dark-700 text-xs text-gray-500">
        <p>Ctrl+Q: Adicionar à fila</p>
        <p>Ctrl+E: Iniciar codificação</p>
      </div>
    </div>
  );
};
