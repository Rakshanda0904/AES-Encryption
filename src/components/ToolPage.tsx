import React, { useState } from 'react';
import { Lock, Unlock, Trash2, AlertCircle } from 'lucide-react';
import CryptoJS from 'crypto-js';
import EncryptionModal from './EncryptionModal';
import DecryptionModal from './DecryptionModal';

interface EncryptionResult {
  ciphertext: string;
  key: string;
  iv: string;
  mode: string;
  keySize: number;
}

interface DecryptionResult {
  plaintext: string;
  key: string;
  iv: string;
  mode: string;
  keySize: number;
}

const ToolPage: React.FC = () => {
  const [plaintextInput, setPlaintextInput] = useState('');
  const [ciphertextInput, setCiphertextInput] = useState('');
  const [keyInput, setKeyInput] = useState('');
  const [keySize, setKeySize] = useState<128 | 192 | 256>(256);
  const [output, setOutput] = useState('');
  const [showEncryptionModal, setShowEncryptionModal] = useState(false);
  const [showDecryptionModal, setShowDecryptionModal] = useState(false);
  const [encryptionResult, setEncryptionResult] = useState<EncryptionResult | null>(null);
  const [decryptionResult, setDecryptionResult] = useState<DecryptionResult | null>(null);
  const [error, setError] = useState('');

  const hasText = plaintextInput.trim() || ciphertextInput.trim() || keyInput.trim();

  const validateKey = (key: string, requiredSize: number): boolean => {
    const keyBytes = requiredSize / 8;
    return key.length >= keyBytes;
  };

  const generateKeyFromPassword = (password: string, keySize: number): CryptoJS.lib.WordArray => {
    const keyBytes = keySize / 8;
    return CryptoJS.PBKDF2(password, CryptoJS.enc.Utf8.parse('salt'), {
      keySize: keyBytes / 4,
      iterations: 1000
    });
  };

  const encrypt = () => {
    setError('');
    
    if (!plaintextInput.trim()) {
      setError('Please enter plaintext to encrypt');
      return;
    }
    
    if (!keyInput.trim()) {
      setError('Please enter an encryption key');
      return;
    }

    if (!validateKey(keyInput, keySize)) {
      setError(`Key must be at least ${keySize / 8} characters long for AES-${keySize}`);
      return;
    }

    try {
      const key = generateKeyFromPassword(keyInput, keySize);
      const iv = CryptoJS.lib.WordArray.random(128 / 8);
      
      const encrypted = CryptoJS.AES.encrypt(plaintextInput, key, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });

      const finalCiphertext = iv.toString(CryptoJS.enc.Hex) + ':' + encrypted.toString();

      setOutput(finalCiphertext);
      setEncryptionResult({
        ciphertext: finalCiphertext,
        key: keyInput,
        iv: iv.toString(CryptoJS.enc.Hex),
        mode: 'AES-CBC',
        keySize
      });
      setShowEncryptionModal(true);
    } catch (error) {
      setError('Encryption failed. Please check your inputs.');
    }
  };

  const decrypt = () => {
    setError('');
    
    if (!ciphertextInput.trim()) {
      setError('Please enter ciphertext to decrypt');
      return;
    }
    
    if (!keyInput.trim()) {
      setError('Please enter the decryption key');
      return;
    }

    if (!validateKey(keyInput, keySize)) {
      setError(`Key must be at least ${keySize / 8} characters long for AES-${keySize}`);
      return;
    }

    try {
      const key = generateKeyFromPassword(keyInput, keySize);

      const parts = ciphertextInput.split(':');
      if (parts.length !== 2) throw new Error('Invalid ciphertext format');

      const iv = CryptoJS.enc.Hex.parse(parts[0]);
      const ciphertext = parts[1];

      const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });

      const plaintext = decrypted.toString(CryptoJS.enc.Utf8);
      
      if (!plaintext) {
        throw new Error('Invalid ciphertext or key');
      }

      setOutput(plaintext);
      setDecryptionResult({
        plaintext,
        key: keyInput,
        iv: parts[0],
        mode: 'AES-CBC',
        keySize
      });
      setShowDecryptionModal(true);
    } catch (error) {
      setError('Decryption failed. Please verify your ciphertext and key are correct.');
    }
  };

  const clearAll = () => {
    setPlaintextInput('');
    setCiphertextInput('');
    setKeyInput('');
    setOutput('');
    setError('');
  };

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 fade-in">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Try AES Encryption & Decryption
          </h1>
        </div>

        <div className="glass-card rounded-3xl p-8 mb-8 fade-in">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center">
              <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
              <span className="text-red-400">{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label htmlFor="plaintext" className="block text-sm font-medium text-cyan-400 mb-2">
                Plaintext Input
              </label>
              <textarea
                id="plaintext"
                value={plaintextInput}
                onChange={(e) => setPlaintextInput(e.target.value)}
                className="w-full h-32 bg-slate-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 input-glow transition-all duration-200 resize-none"
                placeholder="Enter text to encrypt..."
              />
            </div>

            <div>
              <label htmlFor="ciphertext" className="block text-sm font-medium text-cyan-400 mb-2">
                Ciphertext Input
              </label>
              <textarea
                id="ciphertext"
                value={ciphertextInput}
                onChange={(e) => setCiphertextInput(e.target.value)}
                className="w-full h-32 bg-slate-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 input-glow transition-all duration-200 resize-none"
                placeholder="Enter ciphertext to decrypt..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label htmlFor="key" className="block text-sm font-medium text-cyan-400 mb-2">
                Key (min {keySize / 8} characters)
              </label>
              <input
                type="text"
                id="key"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                className="w-full bg-slate-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 input-glow transition-all duration-200"
                placeholder="Enter encryption key..."
              />
            </div>

            <div>
              <label htmlFor="keySize" className="block text-sm font-medium text-cyan-400 mb-2">
                Key Size (bits)
              </label>
              <select
                id="keySize"
                value={keySize}
                onChange={(e) => setKeySize(Number(e.target.value) as 128 | 192 | 256)}
                className="w-full bg-slate-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white input-glow transition-all duration-200"
              >
                <option value={128}>128 bits (AES-128)</option>
                <option value={192}>192 bits (AES-192)</option>
                <option value={256}>256 bits (AES-256)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button
              onClick={encrypt}
              className="flex items-center px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full glow-cyan transition-all duration-300 hover:scale-105 ripple"
            >
              <Lock className="w-5 h-5 mr-2" />
              Encrypt
            </button>
            <button
              onClick={decrypt}
              className="flex items-center px-8 py-3 bg-gradient-to-r from-cyan-400 to-teal-500 text-white font-semibold rounded-full glow-cyan transition-all duration-300 hover:scale-105 ripple"
            >
              <Unlock className="w-5 h-5 mr-2" />
              Decrypt
            </button>
            <button
              onClick={clearAll}
              disabled={!hasText}
              className={`flex items-center px-8 py-3 font-semibold rounded-full transition-all duration-300 ripple ${
                hasText
                  ? 'bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:scale-105 cursor-pointer'
                  : 'bg-gray-800 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Trash2 className="w-5 h-5 mr-2" />
              Clear
            </button>
          </div>

          <div>
            <label htmlFor="output" className="block text-sm font-medium text-cyan-400 mb-2">
              Output
            </label>
            <textarea
              id="output"
              value={output}
              readOnly
              className="w-full h-40 bg-slate-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 resize-none"
              placeholder="Output will appear here..."
            />
          </div>
        </div>

        <div className="text-center text-gray-400">
          <p>Created for Network Security Assignment</p>
        </div>

        {showEncryptionModal && encryptionResult && (
          <EncryptionModal
            result={encryptionResult}
            onClose={() => setShowEncryptionModal(false)}
          />
        )}

        {showDecryptionModal && decryptionResult && (
          <DecryptionModal
            result={decryptionResult}
            onClose={() => setShowDecryptionModal(false)}
            onClearInputs={clearAll}
          />
        )}
      </div>
    </div>
  );
};

export default ToolPage;
