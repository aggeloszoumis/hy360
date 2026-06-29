## Pseudocode for procedures

### Hire Permanent Employee / Contractor
```c
proc hireEmployee(emp: Employee) {
    ID = generateUniqueEmployeeID();    
    if (emp.type === "Permanent") assert(isFirstOfMonth(emp.HireDate));
    if (emp.type === "Contractor") assert(isFirstOfMonth(emp.StartDate));
    
    bankAccounts.insert(emp.bankAccount, emp.IBAN);
    
    employees.insert(ID, emp);
    if (emp.type === "Permanent") {
        permanentEmployees.insert(ID, emp);
    } else if (emp.type === "Contractor") {
        contractors.insert(ID, emp);
    }
    
    children.insert(ID, emp.children);
}
```

### Update Employee Information
```c
proc updateEmployeeInfo(updatedEmployee: Employee) {
    if (updatedEmployee.type === "Permanent") {
        permanentEmployees.update(updatedEmployee.ID, updatedEmployee);
    } else if (updatedEmployee.type === "Contractor") {
        contractors.update(updatedEmployee.ID, updatedEmployee);
    }
    
    bankAccounts.update(updatedEmployee.bankAccount, updatedEmployee.IBAN);
    children.update(updatedEmployee.ID, updatedEmployee.children);
}
```

### Modify Base salaries and Bonuses, based on (Category, Type) combination (eg, Academic Contractor)
```c
proc modifySalariesAndBonuses(config: SalaryConfig) {
    existingData = salaryConfig.get(config.category, config.type);
    if (existingData) assert(checkForReductions(config, existingData));
    
    salaryConfig.delete(config.category, config.type);
    salaryConfig.insert(config);
}
```

### Terminate Employee / Contractor
```c
proc terminateEmployee(empID: String) {
    assert(isTodayLastDayOfMonth());
    emp = getEmployee(empID);
    assert(emp != null);

    children.delete(empID);
    payments.delete(empID);
    permanentEmployees.delete(empID);
    contractors.delete(empID);
    employees.delete(empID);
    if (!bankAccounts.isBeingUsed(emp.IBAN)) {
        bankAccounts.delete(emp.bankAccount);
    }
}
```

### Process Monthly Payments
```c
proc processMonthlyPayments() {
    employees = getAllEmployeesWithPayrollData();
    today = now();
    
    aggregates = {
        FamilyAllowances = 0;
        PermanentAdminPayments = 0;
        ContractorAdminPayments = 0;
        PermanentTeacherPayments = 0;
        ContractorTeacherPayments = 0;
        ResearchAllowances = 0;
        LibraryAllowances = 0;
    }
    
    for emp in employees {
        payments.insert(emp.ID, {
            Amount: emp.PayrollAmount,
            CurrentBaseSalary: emp.ComputedBaseSalary,
            Date: today
        });
        
        aggregates.FamilyAllowances += emp.FamilyBonusMultiplier * emp.ComputedBaseSalary;
        aggregates.ResearchAllowances += emp.ResearchAllowance;
        aggregates.LibraryAllowances += emp.LibraryAllowance;
        if (emp.type === "Permanent" && emp.category === "Admin") {
            aggregates.PermanentAdminPayments += emp.PayrollAmount;
        } else if (emp.type === "Contractor" && emp.category === "Admin") {
            aggregates.ContractorAdminPayments += emp.PayrollAmount;
        } else if (emp.type === "Permanent" && emp.category === "Teacher") {
            aggregates.PermanentTeacherPayments += emp.PayrollAmount;
        } else if (emp.type === "Contractor" && emp.category === "Teacher") {
            aggregates.ContractorTeacherPayments += emp.PayrollAmount;
        }
    }
    
    paymentHistory.insert(aggregates);
}
```

### Arbitrary SQL Query Execution
```c
proc executeSQLQuery(query: String) {
    result = database.executeQuery(query);
    return result;
}
```
