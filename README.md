# Financial Projection System

An interactive financial projection and analysis system with real-time parameter adjustment, multi-dimensional visualization, and breach scenario modeling.

## Features

### 🎯 Core Capabilities

- **Real-time Financial Calculations**: Instant recalculation of all metrics when parameters change
- **Interactive Parameter Adjustment**: Sliders and inputs for easy configuration
- **Multi-dimensional Analysis**: 6 comprehensive analysis tabs
- **Breach Scenario Modeling**: Simulate contract termination at any point
- **Sensitivity Analysis**: Understand parameter impacts on key metrics
- **Professional Reports**: Export data in JSON and CSV formats

### 📊 Analysis Tabs

1. **Parameters**: Configure all project parameters
   - Investment structure (equity ratio, total investment)
   - Revenue projections by year
   - Cost and expense settings
   - Tax configuration
   - Breach scenario parameters

2. **Dashboard**: Key metrics and trends at a glance
   - Average ROE, IRR, NPV, Payback Period
   - Cash flow and profit trends
   - Loan balance tracking
   - ROE trend with average benchmark

3. **Analysis**: Detailed financial breakdowns
   - Revenue and tax structure
   - Cost breakdown (pie chart)
   - Complete annual financial table

4. **Breach**: Contract termination analysis
   - Dynamic breach timing adjustment
   - Termination fee calculation
   - Facility cost compensation
   - Net profit/loss under breach scenarios

5. **Sensitivity**: Parameter impact analysis
   - Interest rate sensitivity
   - Revenue sensitivity
   - Equity ratio sensitivity
   - Insights and recommendations

6. **Reports**: Financial statements and export
   - Income statement
   - Cash flow statement
   - Key financial ratios
   - Export to JSON/CSV

### 💡 Key Financial Metrics

- **ROE (Return on Equity)**: Net profit / Equity investment
- **IRR (Internal Rate of Return)**: Project-level return rate
- **NPV (Net Present Value)**: Present value of future cash flows
- **Payback Period**: Time to recover initial investment
- **Cash Flow Ratio**: Annual cash flow / Equity investment

### 🎨 Design Philosophy

**Cinematic Financial Theater**: A dramatic, high-end design approach featuring:
- Deep charcoal background with golden highlights
- Layered depth with strong shadows
- Spotlight effects on interactive elements
- Playfair Display (serif) for headers + Inter (sans-serif) for body text
- Film grain texture overlay for sophistication

## Technology Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: TailwindCSS 4 + shadcn/ui
- **Charts**: Recharts
- **State Management**: React Hooks
- **Storage**: LocalStorage for data persistence

## Financial Calculation Engine

### Core Algorithms

- **Equal Installment Payment (PMT)**: Standard loan amortization
- **IRR Calculation**: Newton-Raphson iterative method
- **NPV Calculation**: Discounted cash flow analysis
- **Payback Period**: Linear interpolation for fractional years
- **VAT Deduction**: Multi-year input tax credit tracking
- **Breach Analysis**: Proportional compensation calculation

### Tax Compliance

- VAT (6%) with input tax deduction
- Urban Construction & Education Surcharge (12% of VAT)
- Corporate Income Tax (25%)
- Deductible input VAT tracking across years

## Usage

### Development

```bash
pnpm install
pnpm dev
```

### Production

```bash
pnpm build
pnpm start
```

### Default Parameters

The system comes pre-loaded with a smart lighting project example:
- Total Investment: 1900万元
- Equity Ratio: 40%
- Loan Interest Rate: 4%
- Project Duration: 6 years
- Annual Revenue: [877, 618.68, 618.68, 618.68, 618.68, 443.8] 万元

### Data Persistence

All parameters are automatically saved to browser LocalStorage and restored on page reload.

## Improvements Over Traditional Excel Models

1. **Real-time Updates**: No manual recalculation needed
2. **Interactive Visualization**: Charts update instantly with parameter changes
3. **Sensitivity Analysis**: Automated multi-parameter analysis
4. **Breach Scenario Modeling**: Dynamic timeline-based breach analysis
5. **Professional UI**: Modern, intuitive interface vs. spreadsheet complexity
6. **Data Export**: Easy export to multiple formats
7. **Accessibility**: Works on any device with a browser

## Future Enhancements

- [ ] Monthly cash flow breakdown
- [ ] Working capital requirements
- [ ] Multiple loan support
- [ ] Tax incentive policies
- [ ] Scenario comparison (save multiple cases)
- [ ] PDF report generation
- [ ] Cloud storage and sharing
- [ ] Multi-currency support

## License

MIT

## Credits

Developed with a focus on financial precision and user experience.
Design inspired by cinematic UI principles for a premium, professional feel.
