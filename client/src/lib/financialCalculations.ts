/**
 * Financial Calculation Engine
 * Core algorithms for financial projection and analysis
 * Design: Cinematic Financial Theater - precision meets drama
 */

export interface ProjectParameters {
  // Basic Info
  projectName: string;
  startYear: number;
  projectDuration: number;
  
  // Investment
  totalInvestment: number;
  equityRatio: number;
  fixedAssets: number;
  depreciationYears: number;
  
  // Financing
  loanInterestRate: number;
  loanTerm: number;
  
  // Revenue (annual array)
  annualRevenue: number[];
  badDebtRate: number;
  
  // Costs
  personnelCostPerYear: number;
  operatingCostPerYear: number;
  potentialExpenses: number;
  
  // Tax
  vatRate: number;
  incomeTaxRate: number;
  urbanConstructionTaxRate: number;
  deductibleInputVAT: number;
  
  // Breach
  breachEnabled: boolean;
  breachMonth: number;
  terminationFeeRate: number;
}

export interface AnnualFinancials {
  year: number;
  
  // Revenue
  revenueWithVAT: number;
  revenueWithoutVAT: number;
  salesVAT: number;
  deductibleVATBalance: number;
  deductedVATThisYear: number;
  actualVATPaid: number;
  urbanConstructionTax: number;
  
  // Financing
  financingBalance: number;
  principalAndInterest: number;
  principal: number;
  interest: number;
  
  // Costs
  personnelCost: number;
  operatingCost: number;
  depreciation: number;
  potentialExpense: number;
  
  // Profit
  profitBeforeTax: number;
  incomeTax: number;
  netProfit: number;
  
  // Cash Flow
  cashFlow: number;
  monthlyCashFlow: number;
  
  // Metrics
  roe: number;
  cashFlowToEquityRatio: number;
}

export interface BreachAnalysis {
  terminationFee: number;
  facilityCostCompensation: number;
  accumulatedCashFlow: number;
  loanBalance: number;
  netResult: number;
  netResultVsInvestment: number;
}

export interface FinancialResults {
  annualData: AnnualFinancials[];
  
  // Summary Metrics
  averageROE: number;
  averageCashFlowRatio: number;
  irr: number;
  npv: number;
  paybackPeriod: number;
  
  // Breach Analysis
  breachAnalysis?: BreachAnalysis;
}

/**
 * Calculate equal installment payment (PMT function)
 */
function calculatePMT(rate: number, nper: number, pv: number): number {
  if (rate === 0) return -pv / nper;
  return -(pv * rate * Math.pow(1 + rate, nper)) / (Math.pow(1 + rate, nper) - 1);
}

/**
 * Calculate IRR using Newton-Raphson method
 */
function calculateIRR(cashFlows: number[], guess: number = 0.1): number {
  const maxIterations = 100;
  const tolerance = 0.0001;
  
  let rate = guess;
  
  for (let i = 0; i < maxIterations; i++) {
    let npv = 0;
    let dnpv = 0;
    
    for (let t = 0; t < cashFlows.length; t++) {
      npv += cashFlows[t] / Math.pow(1 + rate, t);
      dnpv -= (t * cashFlows[t]) / Math.pow(1 + rate, t + 1);
    }
    
    const newRate = rate - npv / dnpv;
    
    if (Math.abs(newRate - rate) < tolerance) {
      return newRate;
    }
    
    rate = newRate;
  }
  
  return rate;
}

/**
 * Calculate NPV
 */
function calculateNPV(cashFlows: number[], discountRate: number): number {
  return cashFlows.reduce((sum, cf, t) => {
    return sum + cf / Math.pow(1 + discountRate, t);
  }, 0);
}

/**
 * Calculate payback period
 */
function calculatePaybackPeriod(cashFlows: number[]): number {
  let cumulative = 0;
  
  for (let i = 0; i < cashFlows.length; i++) {
    cumulative += cashFlows[i];
    if (cumulative >= 0) {
      // Linear interpolation for fractional year
      if (i === 0) return 0;
      const previousCumulative = cumulative - cashFlows[i];
      return i - 1 + Math.abs(previousCumulative) / cashFlows[i];
    }
  }
  
  return cashFlows.length; // Never pays back
}

/**
 * Main calculation function
 */
export function calculateFinancialProjection(params: ProjectParameters): FinancialResults {
  const equity = params.totalInvestment * params.equityRatio;
  const loanAmount = params.totalInvestment * (1 - params.equityRatio);
  const annualDepreciation = params.fixedAssets / params.depreciationYears;
  
  const annualData: AnnualFinancials[] = [];
  const cashFlows: number[] = [-equity]; // Initial investment
  
  let deductibleVATBalance = params.deductibleInputVAT;
  
  for (let i = 0; i < params.projectDuration; i++) {
    const year = params.startYear + i;
    const yearIndex = i;
    
    // Revenue
    const revenueWithVAT = params.annualRevenue[i] * (1 - params.badDebtRate);
    const revenueWithoutVAT = revenueWithVAT / (1 + params.vatRate);
    const salesVAT = revenueWithVAT - revenueWithoutVAT;
    
    // VAT Deduction
    const deductedVATThisYear = Math.min(deductibleVATBalance, salesVAT);
    deductibleVATBalance -= deductedVATThisYear;
    const actualVATPaid = Math.max(0, salesVAT - deductedVATThisYear);
    const urbanConstructionTax = actualVATPaid * params.urbanConstructionTaxRate;
    
    // Financing
    const previousBalance = yearIndex === 0 ? loanAmount : annualData[yearIndex - 1].financingBalance;
    const pmt = yearIndex < params.loanTerm ? calculatePMT(params.loanInterestRate, params.loanTerm, loanAmount) : 0;
    const interest = previousBalance * params.loanInterestRate;
    const principal = yearIndex < params.loanTerm ? pmt - interest : 0;
    const financingBalance = Math.max(0, previousBalance - principal);
    
    // Costs
    const personnelCost = params.personnelCostPerYear;
    const operatingCost = params.operatingCostPerYear;
    const depreciation = yearIndex < params.depreciationYears ? annualDepreciation : 0;
    const potentialExpense = params.potentialExpenses;
    
    // Profit
    const profitBeforeTax = revenueWithoutVAT - urbanConstructionTax - interest - personnelCost - operatingCost - depreciation - potentialExpense;
    const incomeTax = Math.max(0, profitBeforeTax * params.incomeTaxRate);
    const netProfit = profitBeforeTax - incomeTax;
    
    // Cash Flow
    const cashFlow = revenueWithVAT - actualVATPaid - urbanConstructionTax - pmt - personnelCost - operatingCost - potentialExpense - incomeTax;
    const monthlyCashFlow = cashFlow / 12;
    
    cashFlows.push(cashFlow);
    
    // Metrics
    const roe = netProfit / equity;
    const cashFlowToEquityRatio = cashFlow / equity;
    
    annualData.push({
      year,
      revenueWithVAT,
      revenueWithoutVAT,
      salesVAT,
      deductibleVATBalance,
      deductedVATThisYear,
      actualVATPaid,
      urbanConstructionTax,
      financingBalance,
      principalAndInterest: pmt,
      principal,
      interest,
      personnelCost,
      operatingCost,
      depreciation,
      potentialExpense,
      profitBeforeTax,
      incomeTax,
      netProfit,
      cashFlow,
      monthlyCashFlow,
      roe,
      cashFlowToEquityRatio,
    });
  }
  
  // Calculate summary metrics
  const averageROE = annualData.reduce((sum, d) => sum + d.roe, 0) / annualData.length;
  const averageCashFlowRatio = annualData.reduce((sum, d) => sum + d.cashFlowToEquityRatio, 0) / annualData.length;
  const irr = calculateIRR(cashFlows);
  const npv = calculateNPV(cashFlows, params.loanInterestRate);
  const paybackPeriod = calculatePaybackPeriod(cashFlows);
  
  // Breach Analysis
  let breachAnalysis: BreachAnalysis | undefined;
  
  if (params.breachEnabled && params.breachMonth > 0) {
    const breachYearIndex = Math.floor(params.breachMonth / 12);
    const completedMonths = params.breachMonth;
    const totalMonths = params.projectDuration * 12;
    
    // Calculate remaining revenue for termination fee
    let remainingRevenue = 0;
    for (let i = breachYearIndex; i < params.projectDuration; i++) {
      const monthsInYear = i === breachYearIndex ? 12 - (completedMonths % 12) : 12;
      remainingRevenue += (params.annualRevenue[i] / 12) * monthsInYear;
    }
    
    const terminationFee = remainingRevenue * params.terminationFeeRate;
    const facilityCostCompensation = params.fixedAssets * (1 - completedMonths / totalMonths);
    
    // Accumulated cash flow up to breach
    const accumulatedCashFlow = annualData
      .slice(0, breachYearIndex + 1)
      .reduce((sum, d, idx) => {
        if (idx < breachYearIndex) return sum + d.cashFlow;
        // Partial year
        const monthsInBreachYear = completedMonths % 12;
        return sum + (d.monthlyCashFlow * monthsInBreachYear);
      }, 0);
    
    const loanBalance = breachYearIndex < annualData.length ? annualData[breachYearIndex].financingBalance : 0;
    
    const netResult = terminationFee + facilityCostCompensation + accumulatedCashFlow - loanBalance - equity;
    const netResultVsInvestment = terminationFee + facilityCostCompensation + accumulatedCashFlow - params.totalInvestment;
    
    breachAnalysis = {
      terminationFee,
      facilityCostCompensation,
      accumulatedCashFlow,
      loanBalance,
      netResult,
      netResultVsInvestment,
    };
  }
  
  return {
    annualData,
    averageROE,
    averageCashFlowRatio,
    irr,
    npv,
    paybackPeriod,
    breachAnalysis,
  };
}

/**
 * Get default parameters based on the original Excel model
 */
export function getDefaultParameters(): ProjectParameters {
  return {
    projectName: "Smart Lighting Project",
    startYear: 2024,
    projectDuration: 6,
    totalInvestment: 1900,
    equityRatio: 0.4,
    fixedAssets: 1095.6,
    depreciationYears: 6,
    loanInterestRate: 0.04,
    loanTerm: 4,
    annualRevenue: [877, 618.68, 618.68, 618.68, 618.68, 443.8],
    badDebtRate: 0,
    personnelCostPerYear: 0,
    operatingCostPerYear: 0,
    potentialExpenses: 50,
    vatRate: 0.06,
    incomeTaxRate: 0.25,
    urbanConstructionTaxRate: 0.12,
    deductibleInputVAT: 126.042477876106,
    breachEnabled: true,
    breachMonth: 48,
    terminationFeeRate: 0.3,
  };
}
