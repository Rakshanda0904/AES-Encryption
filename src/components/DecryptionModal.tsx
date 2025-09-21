import React from 'react';
import { X, Copy, ArrowLeft, Trash2 } from 'lucide-react';

interface DecryptionResult {
  plaintext: string;
  key: string;
  iv: string;
  mode: string;
  keySize: number;
}

interface Props {
  result: DecryptionResult;
  onClose: () => void;
  onClearInputs: () => void;
}

const DecryptionModal: React.FC<Props> = ({ result, onClose, onClearInputs }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      // Could add a toast notification here
    });
  };

  const handleClearInputs = () => {
    onClearInputs();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="glass-modal rounded-2xl p-8 w-full max-w-2xl relative scale-in">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Decrypted
            </div>
            <h2 className="text-2xl font-bold text-white">Decryption Successful</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Mode</label>
            <div className="bg-slate-800/50 rounded-xl p-3 text-white">
              {result.mode} (AES-{result.keySize})
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Key</label>
            <div className="bg-slate-800/50 rounded-xl p-3 text-white">
              {'•'.repeat(18)}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">IV</label>
            <div className="bg-slate-800/50 rounded-xl p-3 text-white">
              {result.iv}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Recovered Plaintext</label>
            <div className="bg-slate-800/50 rounded-xl p-4 text-white min-h-[80px] break-words">
              {result.plaintext}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-2">Notes</h3>
          <p className="text-gray-400 text-sm">
            The ciphertext was successfully decrypted using the provided parameters. Verify the plaintext before storing or transmitting.
          </p>
        </div>

        <div className="flex justify-between">
          <div className="flex space-x-3">
            <button
              onClick={() => copyToClipboard(result.plaintext)}
              className="flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full glow-cyan transition-all duration-300 hover:scale-105 ripple"
            >
              <Copy className="w-5 h-5 mr-2" />
              Copy Plaintext
            </button>
            
            <button
              onClick={onClose}
              className="flex items-center px-6 py-3 bg-gray-700 text-white font-semibold rounded-full transition-all duration-300 hover:bg-gray-600"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Tool
            </button>
          </div>

          <button
            onClick={handleClearInputs}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 ripple"
          >
            <Trash2 className="w-5 h-5 mr-2" />
            Clear Inputs
          </button>
        </div>
      </div>
    </div>
  );
};

export default DecryptionModal;