import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

interface EMICalculatorProps {
  initialPrice?: number; // In Lakhs
  onGetOffersClick?: () => void;
}

export const EMICalculator: React.FC<EMICalculatorProps> = ({ initialPrice = 15, onGetOffersClick }) => {
  // Input states (stored in Lakhs or raw numbers)
  const [vehiclePrice, setVehiclePrice] = useState(initialPrice); // in Lakhs
  const [downPayment, setDownPayment] = useState(3); // in Lakhs (default 20%)
  const [interestRate, setInterestRate] = useState(8.5); // annual %
  const [tenureYears, setTenureYears] = useState(5); // years

  // Ensure downpayment is not greater than vehicle price
  const activeDownPayment = Math.min(downPayment, vehiclePrice - 0.5);
  const principalAmount = (vehiclePrice - activeDownPayment) * 100000; // in Rupees

  // Monthly Interest Rate
  const r = interestRate / 12 / 100;
  // Total Months
  const n = tenureYears * 12;

  // EMI calculation
  let emi = 0;
  if (principalAmount > 0) {
    if (r === 0) {
      emi = principalAmount / n;
    } else {
      emi = principalAmount * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    }
  }

  const monthlyEMI = Math.round(emi);
  const totalAmountPayable = monthlyEMI * n;
  const totalInterest = Math.max(0, totalAmountPayable - principalAmount);
  
  // Convert back to Lakhs for display
  const principalLakh = (principalAmount / 100000).toFixed(2);
  const interestLakh = (totalInterest / 100000).toFixed(2);
  const totalPayableLakh = (totalAmountPayable / 100000).toFixed(2);

  // Donut chart calculations
  const totalSum = principalAmount + totalInterest;
  const principalPercentage = totalSum > 0 ? (principalAmount / totalSum) * 100 : 100;
  const interestPercentage = 100 - principalPercentage;

  // SVG parameters
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (interestPercentage / 100) * circumference;

  return (
    <div className="bg-white border border-brand-border rounded-3xl shadow-premium p-6 md:p-8 select-none">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-brand-red/10 p-2.5 rounded-xl text-brand-red">
          <Calculator size={22} />
        </div>
        <div>
          <h3 className="font-extrabold text-lg text-brand-dark tracking-tight">
            Interactive EMI Calculator
          </h3>
          <p className="text-xs text-brand-muted">
            Configure your auto loan structure and calculate monthly installments
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Left Side: Input Sliders */}
        <div className="space-y-5">
          {/* Vehicle Price */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-brand-dark uppercase tracking-wider">Vehicle Price</span>
              <span className="text-brand-red text-sm">₹{vehiclePrice.toFixed(2)} Lakh</span>
            </div>
            <input
              type="range"
              min={3}
              max={100}
              step={0.5}
              value={vehiclePrice}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                setVehiclePrice(val);
                // Keep down payment proportional or constrained
                if (downPayment > val) {
                  setDownPayment(Math.round(val * 0.2 * 100) / 100);
                }
              }}
              className="w-full h-1.5 bg-brand-light rounded-lg appearance-none cursor-pointer accent-brand-red"
            />
            <div className="flex justify-between text-[10px] text-brand-muted font-bold mt-1">
              <span>₹3 Lakh</span>
              <span>₹1 Crore</span>
            </div>
          </div>

          {/* Down Payment */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-brand-dark uppercase tracking-wider">Down Payment</span>
              <span className="text-brand-red text-sm">₹{activeDownPayment.toFixed(2)} Lakh</span>
            </div>
            <input
              type="range"
              min={0}
              max={vehiclePrice - 0.5}
              step={0.1}
              value={activeDownPayment}
              onChange={(e) => setDownPayment(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-brand-light rounded-lg appearance-none cursor-pointer accent-brand-red"
            />
            <div className="flex justify-between text-[10px] text-brand-muted font-bold mt-1">
              <span>₹0</span>
              <span>₹{(vehiclePrice - 0.5).toFixed(2)} Lakh</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-brand-dark uppercase tracking-wider">Interest Rate (p.a.)</span>
              <span className="text-brand-red text-sm">{interestRate.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={18}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-brand-light rounded-lg appearance-none cursor-pointer accent-brand-red"
            />
            <div className="flex justify-between text-[10px] text-brand-muted font-bold mt-1">
              <span>5%</span>
              <span>18%</span>
            </div>
          </div>

          {/* Loan Tenure */}
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-brand-dark uppercase tracking-wider">Loan Tenure</span>
              <span className="text-brand-red text-sm">{tenureYears} Years ({n} months)</span>
            </div>
            <input
              type="range"
              min={1}
              max={7}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(parseInt(e.target.value))}
              className="w-full h-1.5 bg-brand-light rounded-lg appearance-none cursor-pointer accent-brand-red"
            />
            <div className="flex justify-between text-[10px] text-brand-muted font-bold mt-1">
              <span>1 Year</span>
              <span>7 Years</span>
            </div>
          </div>
        </div>

        {/* Right Side: Visual Output and Donut Chart */}
        <div className="bg-brand-light rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 justify-between border border-brand-border">
          
          {/* Summary Breakdown */}
          <div className="space-y-4 text-left flex-1">
            <div>
              <span className="text-[10px] text-brand-muted font-bold uppercase tracking-wider block mb-0.5">
                Monthly Loan EMI
              </span>
              <span className="text-2xl font-extrabold text-brand-dark">
                ₹{monthlyEMI.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-semibold border-b border-brand-border pb-1.5">
                <span className="text-brand-muted flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-brand-red inline-block"></span>
                  Principal Amount
                </span>
                <span className="text-brand-dark font-extrabold">₹{principalLakh} Lakh</span>
              </div>

              <div className="flex justify-between font-semibold border-b border-brand-border pb-1.5">
                <span className="text-brand-muted flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-brand-dark inline-block"></span>
                  Total Interest
                </span>
                <span className="text-brand-dark font-extrabold">₹{interestLakh} Lakh</span>
              </div>

              <div className="flex justify-between font-bold pt-1.5">
                <span className="text-brand-dark">Total Payable Amount</span>
                <span className="text-brand-red">₹{totalPayableLakh} Lakh</span>
              </div>
            </div>

            <button
              onClick={onGetOffersClick}
              className="w-full mt-4 bg-brand-red hover:bg-brand-red-hover text-white text-center py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Get Best Loan Offers
            </button>
          </div>

          {/* SVG Donut Chart */}
          <div className="relative flex-shrink-0 flex items-center justify-center">
            <svg width="140" height="140" viewBox="0 0 120 120" className="transform -rotate-90">
              {/* Background circle (Principal) */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke="#e31837" // Brand Red
                strokeWidth="10"
              />
              {/* Foreground circle (Interest) */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke="#111111" // Dark
                strokeWidth="10.2"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[10px] text-brand-muted font-bold uppercase tracking-wider leading-none">Interest</span>
              <span className="text-base font-extrabold text-brand-dark mt-0.5">{interestPercentage.toFixed(0)}%</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
