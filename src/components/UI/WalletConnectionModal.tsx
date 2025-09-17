import React from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon, WalletIcon } from '@heroicons/react/24/outline';

interface WalletConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (walletType: string) => void;
}

const walletOptions = [
  {
    name: 'Phantom',
    icon: 'https://phantom.app/img/phantom-icon.svg',
    description: 'Most popular Solana wallet',
    type: 'phantom'
  },
  {
    name: 'Solflare',
    icon: 'https://solflare.com/assets/icon/solflare-icon.svg',
    description: 'Multi-chain wallet for Solana',
    type: 'solflare'
  },
  {
    name: 'Backpack',
    icon: 'https://backpack.app/icon.svg',
    description: 'The crypto super app',
    type: 'backpack'
  },
  {
    name: 'Coinbase Wallet',
    icon: 'https://wallet.coinbase.com/assets/images/favicon.ico',
    description: 'Self-custody wallet',
    type: 'coinbase'
  }
];

export default function WalletConnectionModal({
  isOpen,
  onClose,
  onConnect
}: WalletConnectionModalProps) {
  return (
    <Transition appear show={isOpen} as={React.Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={React.Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-75" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={React.Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <WalletIcon className="h-6 w-6 text-blue-600" />
                    <Dialog.Title as="h3" className="text-lg font-medium text-gray-900">
                      Connect Your Wallet
                    </Dialog.Title>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                <p className="text-gray-600 text-sm mb-6">
                  Choose your preferred wallet to connect to Soundao and start trading music tokens.
                </p>

                <div className="space-y-3">
                  {walletOptions.map((wallet) => (
                    <button
                      key={wallet.type}
                      onClick={() => onConnect(wallet.type)}
                      className="w-full flex items-center space-x-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group border border-gray-200"
                    >
                      <img
                        src={wallet.icon}
                        alt={wallet.name}
                        className="w-10 h-10 rounded-lg"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzM3NDE1MSIvPgo8cGF0aCBkPSJNMjAgMTBhMTAgMTAgMCAxIDAgMCAyMCAxMCAxMCAwIDAgMCAwLTIweiIgZmlsbD0iIzliYTViZiIvPgo8L3N2Zz4K';
                        }}
                      />
                      <div className="flex-1 text-left">
                        <h4 className="text-gray-900 font-medium group-hover:text-blue-600 transition-colors">
                          {wallet.name}
                        </h4>
                        <p className="text-gray-600 text-sm">{wallet.description}</p>
                      </div>
                      <div className="text-gray-600 group-hover:text-gray-900 transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium text-gray-900">New to crypto wallets?</span>{' '}
                    Wallets are used to send, receive, store, and display digital assets. 
                    They also provide a secure way to sign in without creating accounts.
                  </p>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}