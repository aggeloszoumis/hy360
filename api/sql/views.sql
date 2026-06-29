-- extracted from db as raw queries, parsed with AI

CREATE OR REPLACE VIEW EmployeeFull AS
SELECT
    emp.EmployeeID,
    emp.FirstName,
    emp.LastName,
    emp.FamilyStatus,
    emp.Department,
    emp.EmployeeType,
    emp.Category,
    emp.IBAN,
    emp.Address,
    emp.Telephone,
    perm.HireDate,
    cont.Salary,
    cont.EndDate,
    cont.StartDate
FROM Employee AS emp
LEFT JOIN Permanent AS perm
    ON emp.EmployeeType = 'Permanent' AND emp.EmployeeID = perm.EmployeeID
LEFT JOIN Contractor AS cont
    ON emp.EmployeeType = 'Contractor' AND emp.EmployeeID = cont.EmployeeID;


CREATE OR REPLACE VIEW FullEmployeeDataRaw AS
SELECT
    empf.EmployeeID,
    empf.FirstName,
    empf.LastName,
    empf.FamilyStatus,
    empf.Department,
    empf.EmployeeType,
    empf.Category,
    empf.IBAN,
    empf.Address,
    empf.Telephone,
    empf.HireDate,
    empf.Salary,
    empf.EndDate,
    empf.StartDate,
    IF(empf.EmployeeType = 'Contractor' AND empf.Category = 'Academic', sc.LibraryAllowance, 0) AS LibraryAllowance,
    IF(empf.EmployeeType = 'Permanent' AND empf.Category = 'Academic', sc.ResearchAllowance, 0) AS ResearchAllowance,
    IF(empf.EmployeeType = 'Contractor', sc.Salary, empf.Salary) AS ComputedBaseSalary,
    IF(empf.EmployeeType = 'Permanent', TO_DAYS(CURRENT_TIMESTAMP()) - TO_DAYS(empf.HireDate), 0) AS ComputedDaysServed,
    IF(empf.FamilyStatus = 'Married' AND empf.EmployeeType = 'Contractor', 1, 0) AS MarriedSalaryBonus,
    SUM(Child.EmployeeID) AS children
FROM EmployeeFull AS empf
LEFT JOIN SalaryConfiguration AS sc
    ON sc.Category = empf.Category AND sc.Type = empf.EmployeeType
LEFT JOIN Child AS Child
    ON Child.EmployeeID = empf.EmployeeID
    AND FLOOR((TO_DAYS(CURRENT_TIMESTAMP()) - TO_DAYS(Child.BirthDate)) / 365) < 18
GROUP BY Child.EmployeeID;


CREATE OR REPLACE VIEW Payroll AS
SELECT
    empp.EmployeeID,
    empp.FirstName,
    empp.LastName,
    empp.FamilyStatus,
    empp.Department,
    empp.EmployeeType,
    empp.Category,
    ba.BankName,
    ba.IBAN,
    empp.Address,
    empp.Telephone,
    empp.LibraryAllowance,
    empp.ResearchAllowance,
    IF(empp.EmployeeType = 'Contractor', 1 + 0.05 * (empp.children + empp.MarriedSalaryBonus), 0) AS FamilyBonusMultiplier,
    empp.ComputedBaseSalary * empp.SalaryCoefficient + empp.LibraryAllowance + empp.ResearchAllowance AS Payroll,
    empp.ComputedBaseSalary
FROM (
    SELECT
        FullEmployeeDataRaw.EmployeeID,
        FullEmployeeDataRaw.FirstName,
        FullEmployeeDataRaw.LastName,
        FullEmployeeDataRaw.FamilyStatus,
        FullEmployeeDataRaw.Department,
        FullEmployeeDataRaw.EmployeeType,
        FullEmployeeDataRaw.Category,
        FullEmployeeDataRaw.IBAN,
        FullEmployeeDataRaw.Address,
        FullEmployeeDataRaw.Telephone,
        FullEmployeeDataRaw.HireDate,
        FullEmployeeDataRaw.Salary,
        FullEmployeeDataRaw.EndDate,
        FullEmployeeDataRaw.StartDate,
        FullEmployeeDataRaw.LibraryAllowance,
        FullEmployeeDataRaw.ResearchAllowance,
        FullEmployeeDataRaw.ComputedBaseSalary,
        FullEmployeeDataRaw.ComputedDaysServed,
        FullEmployeeDataRaw.MarriedSalaryBonus,
        FullEmployeeDataRaw.children,
                                IF(
            FullEmployeeDataRaw.EmployeeType = 'Contractor',
            1 + 0.05 * (FullEmployeeDataRaw.children + FullEmployeeDataRaw.MarriedSalaryBonus),
            POW(1.15, FLOOR(FullEmployeeDataRaw.ComputedDaysServed / 365))
        ) AS SalaryCoefficient
    FROM FullEmployeeDataRaw
) AS empp
LEFT JOIN BankAccount AS ba ON ba.IBAN = empp.IBAN;
