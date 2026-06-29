CREATE TABLE BankAccount (
    BankName VARCHAR(100) NOT NULL,
    IBAN VARCHAR(34) PRIMARY KEY NOT NULL
);

CREATE TABLE Employee (
    EmployeeID VARCHAR(20) PRIMARY KEY,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    FamilyStatus VARCHAR(20) NOT NULL,
    Department VARCHAR(50) NOT NULL,
    EmployeeType VARCHAR(20) NOT NULL,
    Category VARCHAR(50) NOT NULL,
    IBAN VARCHAR(34) NOT NULL,
    Address VARCHAR(200) NOT NULL,
    Telephone VARCHAR(20) NOT NULL,
    FOREIGN KEY (IBAN) REFERENCES BankAccount(IBAN),

    CONSTRAINT chk_family_status CHECK (FamilyStatus IN ('Single', 'Married')),
    CONSTRAINT chk_employee_type CHECK (EmployeeType IN ('Permanent', 'Contractor')),
    CONSTRAINT chk_category CHECK (Category IN ('Administrative', 'Academic'))
);

CREATE TABLE Child (
    CID VARCHAR(20) PRIMARY KEY,
    EmployeeID VARCHAR(20) NOT NULL,
    BirthDate DATE NOT NULL,
    FOREIGN KEY (EmployeeID) REFERENCES Employee(EmployeeID)
);

CREATE TABLE Permanent (
    EmployeeID VARCHAR(20) PRIMARY KEY,
    HireDate DATE NOT NULL,
    FOREIGN KEY (EmployeeID) REFERENCES Employee(EmployeeID),

    CONSTRAINT chk_hire_date_first_of_month CHECK (DAY(HireDate) = 1)
);

CREATE TABLE Contractor (
    EmployeeID VARCHAR(20) PRIMARY KEY,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    Salary DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (EmployeeID) REFERENCES Employee(EmployeeID),

    CONSTRAINT chk_start_date_first_of_month CHECK (DAY(StartDate) = 1),
    CONSTRAINT chk_end_after_start CHECK (EndDate > StartDate),
    CONSTRAINT chk_salary_positive CHECK (Salary > 0)
);

CREATE TABLE Payments (
    PaymentID VARCHAR(20) PRIMARY KEY,
    EmployeeID VARCHAR(20) NOT NULL,
    Amount DECIMAL(10, 2) NOT NULL,
    CurrentBaseSalary DECIMAL(10, 2) NOT NULL,
    Date DATE NOT NULL,
    FOREIGN KEY (EmployeeID) REFERENCES Employee(EmployeeID),

    CONSTRAINT chk_amount_positive CHECK (Amount > 0),
    CONSTRAINT chk_base_salary_positive CHECK (CurrentBaseSalary > 0)
);

CREATE TABLE SalaryConfiguration (
    EffectiveDate DATE NOT NULL,
    Category VARCHAR(50) NOT NULL,
    Salary DECIMAL(10, 2) NOT NULL,
    Type VARCHAR(20) NOT NULL,
    ResearchAllowance DECIMAL(10, 2),
    LibraryAllowance DECIMAL(10, 2),
    PRIMARY KEY (EffectiveDate, Category, Type),

    CONSTRAINT chk_config_category CHECK (Category IN ('Administrative', 'Academic')),
    CONSTRAINT chk_config_type CHECK (Type IN ('Permanent', 'Contractor')),
    CONSTRAINT chk_config_salary_positive CHECK (Salary > 0),
    CONSTRAINT chk_family_allowance_not_negative CHECK (FamilyAllowance >= 0),
    CONSTRAINT chk_research_allowance_not_negative CHECK (ResearchAllowance IS NULL OR ResearchAllowance >= 0),
    CONSTRAINT chk_library_allowance_not_negative CHECK (LibraryAllowance IS NULL OR LibraryAllowance >= 0)
);

CREATE TABLE PayrollHistory (
    PHID VARCHAR(20) PRIMARY KEY,
    FamilyAllowances DECIMAL(10, 2) NOT NULL,
    PermanentAdminPayments DECIMAL(10, 2) NOT NULL,
    ContractorAdminPayments DECIMAL(10, 2) NOT NULL,
    PermanentTeacherPayments DECIMAL(10, 2) NOT NULL,
    ContractorTeacherPayments DECIMAL(10, 2) NOT NULL,
    ResearchAllowances DECIMAL(10, 2) NOT NULL,
    LibraryAllowances DECIMAL(10, 2) NOT NULL,
    Date DATE NOT NULL
);

-- employee cannot be in both Permanent and Contractor tables
DELIMITER //

CREATE TRIGGER trg_permanent_exclusivity
BEFORE INSERT ON Permanent
FOR EACH ROW
BEGIN
    IF EXISTS (SELECT 1 FROM Contractor WHERE EmployeeID = NEW.EmployeeID) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'employee already exists as Contractor';
    END IF;
END//

CREATE TRIGGER trg_contractor_exclusivity
BEFORE INSERT ON Contractor
FOR EACH ROW
BEGIN
    IF EXISTS (SELECT 1 FROM Permanent WHERE EmployeeID = NEW.EmployeeID) THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'employee already exists as Permanent';
    END IF;
END//

DELIMITER ;
