import React from 'react';
import './AboutPage.css';

import backgroundVideo from '../assets/background.mp4';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-hidden page-container">
      <video
        autoPlay
        loop
        muted
        className="absolute z-0 w-full h-full object-cover opacity-20"
        src={backgroundVideo}
      />

      <div className="relative z-10">
        <div className="py-24 px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 text-white">
            About AES Suite
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Your comprehensive platform for understanding and implementing Advanced Encryption Standard (AES)
            cryptography with professional-grade security features.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 pb-16">
          <div className="py-12 border-b border-gray-700">
            <div className="flex items-center mb-8">
              <h2 className="text-3xl font-bold text-white">What is AES?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <p className="text-gray-400 leading-relaxed mb-6">
                  The Advanced Encryption Standard (AES) is a symmetric block cipher established by the U.S. National
                  Institute of Standards and Technology (NIST) in 2001. It has become the de facto standard for
                  encrypting electronic data worldwide.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  AES operates on fixed block sizes of 128 bits and supports key lengths of 128, 192, and 256 bits.
                  The algorithm transforms plaintext into ciphertext through a series of well-defined steps involving
                  substitution, permutation, and mixing operations.
                </p>
              </div>
              <div className="space-y-6">
                <div className="card-item bg-gray-800 rounded-lg p-5 border border-gray-700">
                  <h4 className="text-white font-semibold mb-2">Block Size</h4>
                  <p className="text-gray-400">128 bits (16 bytes)</p>
                </div>
                <div className="card-item bg-gray-800 rounded-lg p-5 border border-gray-700">
                  <h4 className="text-white font-semibold mb-2">Key Lengths</h4>
                  <p className="text-gray-400">128, 192, or 256 bits</p>
                </div>
                <div className="card-item bg-gray-800 rounded-lg p-5 border border-gray-700">
                  <h4 className="text-white font-semibold mb-2">Rounds</h4>
                  <p className="text-gray-400">10, 12, or 14 (based on key size)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="py-12 border-b border-gray-700">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card-item bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4">Military-Grade Security</h3>
                <p className="text-gray-400">
                  AES-256 is approved for protecting classified information up to the SECRET level by the NSA.
                </p>
              </div>
              <div className="card-item bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4">High Performance</h3>
                <p className="text-gray-400">
                  Optimized for both hardware and software implementations with excellent speed and efficiency.
                </p>
              </div>
              <div className="card-item bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4">Global Standard</h3>
                <p className="text-gray-400">
                  Adopted worldwide by governments, financial institutions, and security-conscious organizations.
                </p>
              </div>
            </div>
          </div>

          <div className="py-12 border-b border-gray-700">
            <div className="flex items-center mb-8">
              <h2 className="text-3xl font-bold text-white">How AES Works</h2>
            </div>
            <div className="space-y-6">
              <div className="pl-6 border-l-4 border-cyan-400">
                <h4 className="text-xl font-semibold text-white mb-2">1. Key Expansion</h4>
                <p className="text-gray-400">
                  The original key is expanded into multiple round keys using a key schedule algorithm.
                </p>
              </div>
              <div className="pl-6 border-l-4 border-cyan-400">
                <h4 className="text-xl font-semibold text-white mb-2">2. Initial Round</h4>
                <p className="text-gray-400">
                  The plaintext block is XORed with the first round key (AddRoundKey operation).
                </p>
              </div>
              <div className="pl-6 border-l-4 border-cyan-400">
                <h4 className="text-xl font-semibold text-white mb-2">3. Main Rounds</h4>
                <p className="text-gray-400">
                  Each round consists of SubBytes, ShiftRows, MixColumns, and AddRoundKey operations.
                </p>
              </div>
              <div className="pl-6 border-l-4 border-cyan-400">
                <h4 className="text-xl font-semibold text-white mb-2">4. Final Round</h4>
                <p className="text-gray-400">
                  The last round omits the MixColumns step, producing the final ciphertext.
                </p>
              </div>
            </div>
          </div>

          <div className="py-12 border-b border-gray-700">
            <h2 className="text-3xl font-bold text-white mb-8">AES Modes of Operation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                  <h4 className="text-white font-semibold text-lg mb-3">CBC (Cipher Block Chaining)</h4>
                  <p className="text-gray-400 text-sm">
                    Each block is XORed with the previous ciphertext block before encryption. Requires an IV.
                  </p>
                </div>
                <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                  <h4 className="text-white font-semibold text-lg mb-3">GCM (Galois/Counter Mode)</h4>
                  <p className="text-gray-400 text-sm">
                    Provides both confidentiality and authenticity. Widely used in modern applications.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                  <h4 className="text-white font-semibold text-lg mb-3">ECB (Electronic Codebook)</h4>
                  <p className="text-gray-400 text-sm">
                    Simplest mode but not recommended for most applications due to pattern leakage.
                  </p>
                </div>
                <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                  <h4 className="text-white font-semibold text-lg mb-3">CTR (Counter Mode)</h4>
                  <p className="text-gray-400 text-sm">
                    Turns block cipher into stream cipher. Allows parallel processing and random access.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="py-12">
            <div className="flex items-center mb-8">
              <h2 className="text-3xl font-bold text-white">Real-World Applications</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h4 className="text-white font-semibold mb-3">Financial Services</h4>
                <p className="text-gray-400 text-sm">
                  Protecting credit card transactions, online banking, and financial data transmission.
                </p>
              </div>
              <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h4 className="text-white font-semibold mb-3">Healthcare</h4>
                <p className="text-gray-400 text-sm">
                  Securing patient records, medical devices, and HIPAA-compliant communications.
                </p>
              </div>
              <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h4 className="text-white font-semibold mb-3">Government</h4>
                <p className="text-gray-400 text-sm">
                  Protecting classified information, secure communications, and national security data.
                </p>
              </div>
              <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h4 className="text-white font-semibold mb-3">Cloud Storage</h4>
                <p className="text-gray-400 text-sm">
                  Encrypting data at rest and in transit for major cloud service providers.
                </p>
              </div>
              <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h4 className="text-white font-semibold mb-3">VPN Services</h4>
                <p className="text-gray-400 text-sm">
                  Securing internet traffic and providing privacy for remote connections.
                </p>
              </div>
              <div className="card-item bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h4 className="text-white font-semibold mb-3">Mobile Apps</h4>
                <p className="text-gray-400 text-sm">
                  Protecting user data, messages, and sensitive information in mobile applications.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 py-12 text-center text-gray-500">
          <p className="mb-2">Created for Network Security Assignment</p>
          <p className="text-sm">Learn more about cryptography and data protection with AES Suite</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

