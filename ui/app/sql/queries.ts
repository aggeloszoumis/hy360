export interface PredefinedQuery {
  label: string;
  query: string;
}

/** predefined sql queries for common reporting operations */
export const PREDEFINED_QUERIES: PredefinedQuery[] = [
  {
    label: "Payroll Status by Category",
    query: `select
    Category,
    EmployeeType,
    count(*) as EmployeeCount,
    sum(LibraryAllowance) as TotalLibraryAllowance,
    sum(ResearchAllowance) as TotalResearchAllowance,
    sum(Payroll) as TotalPayroll
from Payroll
group by Category, EmployeeType
order by Category, EmployeeType`,
  },
  {
    label: "Max Salary by Category",
    query: `select
    Category,
    max(Payroll) as MaxSalary
from Payroll
group by Category`,
  },
  {
    label: "Min Salary by Category",
    query: `select
    Category,
    min(Payroll) as MinSalary
from Payroll
group by Category`,
  },
  {
    label: "Avg Salary by Category",
    query: `select
    Category,
    round(avg(Payroll), 2) as AvgSalary
from Payroll
group by Category`,
  },
  {
    label: "Avg Salary Increase Over Time",
    query: `select
    year(Date) as Year,
    month(Date) as Month,
    round(avg(CurrentBaseSalary), 2) as AvgBaseSalary,
    round(avg(Amount), 2) as AvgTotalPaid
from Payments
group by year(Date), month(Date)
order by Year desc, Month desc`,
  },
  {
    label: "Avg Benefits Over Time",
    query: `select
    year(Date) as Year,
    month(Date) as Month,
    round(avg(Amount - CurrentBaseSalary), 2) as AvgBenefits
from Payments
group by year(Date), month(Date)
order by Year desc, Month desc`,
  },
  {
    label: "Employee Details + History",
    query: `-- replace 1 with the desired EmployeeID
select
    p.EmployeeID,
    p.FirstName,
    p.LastName,
    p.Category,
    p.EmployeeType,
    p.Department,
    p.FamilyStatus,
    p.ComputedBaseSalary,
    p.Payroll as CurrentPayroll,
    pay.Date as PaymentDate,
    pay.Amount as PaidAmount
 from Payroll as p
 left join Payments as pay on p.EmployeeID = pay.EmployeeID
where p.EmployeeID = 1
order by pay.Date desc`,
  },
  {
    label: "Total Payroll by Category",
    query: `select
    Category,
    count(*) as EmployeeCount,
    round(sum(Payroll), 2) as TotalPayroll
from Payroll
group by Category`,
  },
];
