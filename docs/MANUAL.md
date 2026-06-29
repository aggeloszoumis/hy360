# HY360 Payroll System - User Manual

A payroll management system for managing employees, salary configurations, and payment processing.

## Getting Started

On first launch, navigate to **Payroll** and click **Init Database** to create default salary configurations.

## Pages

### Employees

Manage employee records. Two panels display Academic and Administrative staff separately.

**Actions:**
- **Hire Employee** - Opens form to add a new employee. Select Permanent or Contractor type. Hire/Start date must be the 1st of the month and cannot be retroactive. Optionally add children for family allowance.
- **Fire Employee** - Lists all employees. Click trash icon to terminate. Only allowed on the last day of the month. Use pencil icon to edit an employee instead.

### Payroll

View payment history and configure salary scales.

**Actions:**
- **Init Database** - Seeds default salary configurations (only needed once, no effect if already initialized).
- **Pay Salaries** - Processes payroll for all employees, creating payment records and logging totals to history.
- **Edit Configuration** - Hover over a salary card and click the pencil icon. Salary and allowance decreases are not permitted.

### Raw SQL

Execute arbitrary SQL queries against the database. Includes predefined queries for common reports:
- Payroll status/totals by category
- Min/Max/Avg salaries
- Salary trends over time
- Employee payment history

Click a query button to load it, modify if needed, then click **Execute**.

## Key Constraints

- Hiring: Date must be 1st of the month, no retroactive hires
- Firing: Only on the last day of the month
- Salary config: Decreases not allowed (salary, research allowance, library allowance)
- Academic staff receive additional research and library allowances
