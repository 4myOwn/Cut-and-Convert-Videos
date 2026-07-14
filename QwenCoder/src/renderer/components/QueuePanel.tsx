import React from 'react';
import { FiTrash2, FiCheck, FiX, FiLoader } from 'react-icons/fi';
import { useVideoStore } from '../store/videoStore';

export const QueuePanel: React.FC = () => {
  const { queue, removeFromQueue, isEncoding, currentEncodingJob } = useVideoStore();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <div className="w-4 h-4 rounded-full bg-gray-500" />;
      case 'encoding':
        return <FiLoader className="animate-spin text-accent-500" size={16} />;
      case 'completed':
        return <FiCheck className="text-green-500" size={16} />;
      case 'failed':
        return <FiX className="text-red-500" size={16} />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Aguardando';
      case 'encoding':
        return 'Codificando...';
      case 'completed':
        return 'Concluído';
      case 'failed':
        return 'Falhou';
      default:
        return status;
    }
  };

  if (queue.length === 0) {
    return (
      <div className="hidden lg:flex w-80 bg-dark-800 border-l border-dark-700 flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-dark-700 flex items-center justify-center mb-4">
          <FiLoader size={32} className="text-gray-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-400 mb-2">
          Fila Vazia
        </h3>
        <p className="text-sm text-gray-500">
          Adicione vídeos à fila de codificação<br/>
          usando Ctrl+Q
        </p>
      </div>
    );
  }

  return (
    <div className="w-80 bg-dark-800 border-l border-dark-700 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-dark-700">
        <h2 className="text-lg font-semibold text-white">
          Fila ({queue.length})
        </h2>
        {isEncoding && (
          <span className="text-xs text-accent-500 flex items-center gap-1">
            <FiLoader className="animate-spin" size={12} />
            Processando...
          </span>
        )}
      </div>

      {/* Queue items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {queue.map((job) => (
          <div
            key={job.id}
            className={`queue-item bg-dark-700 rounded-lg p-4 border ${
              job.id === currentEncodingJob
                ? 'border-accent-500'
                : 'border-dark-600'
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {job.clip.name}
                </p>
                <p className="text-xs text-gray-500">
                  {job.codec.toUpperCase()} • CRF {job.crf}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {getStatusIcon(job.status)}
                {job.status !== 'encoding' && job.status !== 'completed' && (
                  <button
                    onClick={() => removeFromQueue(job.id)}
                    className="text-gray-500 hover:text-red-400 transition-colors"
                    title="Remover da fila"
                  >
                    <FiTrash2 size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Progress bar */}
            {job.status === 'encoding' && (
              <div className="mt-2">
                <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent-500 transition-all duration-300"
                    style={{ width: `${job.progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {job.progress.toFixed(1)}%
                </p>
              </div>
            )}

            {/* Status label */}
            <div className="mt-2">
              <span
                className={`text-xs px-2 py-1 rounded ${
                  job.status === 'pending'
                    ? 'bg-gray-600 text-gray-200'
                    : job.status === 'encoding'
                    ? 'bg-accent-500/20 text-accent-400'
                    : job.status === 'completed'
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-red-500/20 text-red-400'
                }`}
              >
                {getStatusLabel(job.status)}
              </span>
            </div>

            {/* Error message */}
            {job.error && (
              <p className="mt-2 text-xs text-red-400">{job.error}</p>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-dark-700">
        <button
          id="start-encode-btn"
          disabled={isEncoding || queue.every(j => j.status === 'completed')}
          className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isEncoding ? 'Codificando...' : 'Iniciar Codificação em Lote'}
        </button>
      </div>
    </div>
  );
};
