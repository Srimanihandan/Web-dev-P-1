import React, { useState, useEffect } from 'react';
import { CreditCard, Smartphone, Building, ShieldCheck, X } from 'lucide-react';

interface RazorpayModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  description: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  onSuccess: (paymentId: string) => void;
}

export const RazorpayModal: React.FC<RazorpayModalProps> = ({
  isOpen,
  onClose,
  amount,
  description,
  customerName,
  customerEmail,
  customerPhone,
  onSuccess
}) => {
  const [step, setStep] = useState<'methods' | 'processing' | 'success'>('methods');
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!isOpen) {
      setStep('methods');
      setSelectedMethod('');
      setCountdown(3);
    }
  }, [isOpen]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 'processing') {
      timer = setTimeout(() => {
        setStep('success');
      }, 2000);
    } else if (step === 'success') {
      timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            const mockPaymentId = 'pay_' + Math.random().toString(36).substr(2, 14);
            onSuccess(mockPaymentId);
            onClose();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
        clearInterval(timer);
      }
    };
  }, [step, onSuccess, onClose]);

  if (!isOpen) return null;

  const handlePay = (method: string) => {
    setSelectedMethod(method);
    setStep('processing');
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-md rounded-lg shadow-2xl overflow-hidden animate-scale-in">
        
        {/* Header */}
        <div className="bg-[#0f1b29] text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-[#2d4a6e] p-2 rounded">
              <svg className="w-6 h-6 text-blue-400 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-sm">FarmFresh Dairy</h3>
              <p className="text-xs text-slate-400 truncate max-w-[250px]">{description}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">AMOUNT</p>
            <p className="text-lg font-extrabold text-blue-400">₹{amount.toFixed(2)}</p>
          </div>
        </div>

        {step === 'methods' && (
          <div>
            {/* Customer Info Strip */}
            <div className="bg-slate-50 px-4 py-2 border-b text-xs text-slate-600 flex justify-between">
              <span className="truncate max-w-[150px] font-medium">{customerName}</span>
              <span>{customerPhone || customerEmail}</span>
            </div>

            {/* Methods Selection */}
            <div className="p-4">
              <h4 className="text-xs font-bold text-slate-400 mb-3 tracking-wider">PAYMENT METHODS</h4>
              
              <div className="space-y-2">
                <button 
                  onClick={() => handlePay('UPI')}
                  className="w-full border hover:border-blue-500 hover:bg-blue-50/30 p-4 rounded-lg flex items-center justify-between transition group text-left"
                >
                  <div className="flex items-center space-x-4">
                    <Smartphone className="h-6 w-6 text-slate-500 group-hover:text-blue-500" />
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">UPI (GPay, PhonePe, Paytm)</p>
                      <p className="text-xs text-slate-400">Pay instantly using any UPI app</p>
                    </div>
                  </div>
                  <div className="text-xs bg-slate-100 text-slate-500 font-bold px-2 py-1 rounded">POPULAR</div>
                </button>

                <button 
                  onClick={() => handlePay('Card')}
                  className="w-full border hover:border-blue-500 hover:bg-blue-50/30 p-4 rounded-lg flex items-center space-x-4 transition group text-left"
                >
                  <CreditCard className="h-6 w-6 text-slate-500 group-hover:text-blue-500" />
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">Card (Visa, Mastercard, RuPay)</p>
                    <p className="text-xs text-slate-400">Credit or Debit card</p>
                  </div>
                </button>

                <button 
                  onClick={() => handlePay('Netbanking')}
                  className="w-full border hover:border-blue-500 hover:bg-blue-50/30 p-4 rounded-lg flex items-center space-x-4 transition group text-left"
                >
                  <Building className="h-6 w-6 text-slate-500 group-hover:text-blue-500" />
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">Netbanking</p>
                    <p className="text-xs text-slate-400">All major Indian banks available</p>
                  </div>
                </button>
              </div>

              {/* Security Badge */}
              <div className="mt-8 flex items-center justify-center space-x-2 text-xs text-slate-400 border-t pt-4">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Secured by Razorpay. Trusted by 5M+ businesses.</span>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              className="w-full bg-slate-100 text-slate-600 p-3 text-center text-sm font-semibold hover:bg-slate-200 border-t transition flex items-center justify-center space-x-1"
            >
              <X className="h-4 w-4" /> <span>Cancel Payment</span>
            </button>
          </div>
        )}

        {step === 'processing' && (
          <div className="p-10 flex flex-col items-center justify-center text-center">
            <div className="animate-spin rounded-full h-14 w-14 border-4 border-slate-200 border-t-blue-600 mb-6"></div>
            <h4 className="font-bold text-slate-800 text-lg mb-2">Processing Payment</h4>
            <p className="text-sm text-slate-500 max-w-xs">
              Communicating securely with your bank. Please do not refresh this page or click the back button.
            </p>
            <div className="mt-12 flex items-center space-x-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-slate-400" />
              <span>PCI-DSS Compliant 256-bit Encryption</span>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="p-10 flex flex-col items-center justify-center text-center">
            <div className="bg-emerald-100 p-4 rounded-full text-emerald-600 mb-6 animate-bounce">
              <svg className="w-12 h-12 stroke-current" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="font-bold text-slate-800 text-xl mb-1">Payment Successful!</h4>
            <p className="text-sm text-emerald-600 font-medium mb-6">Transaction ID: pay_{Math.random().toString(36).substr(2, 9)}</p>
            
            <div className="bg-slate-50 p-4 rounded-md border text-left w-full mb-6 text-sm text-slate-600">
              <div className="flex justify-between mb-1">
                <span>Method:</span>
                <span className="font-bold text-slate-700">{selectedMethod}</span>
              </div>
              <div className="flex justify-between">
                <span>Paid Amount:</span>
                <span className="font-bold text-slate-700">₹{amount.toFixed(2)}</span>
              </div>
            </div>

            <p className="text-xs text-slate-400">
              Redirecting you back to FarmFresh Dairy in <span className="font-bold text-slate-600">{countdown}s</span>...
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
