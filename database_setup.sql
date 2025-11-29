DROP DATABASE IF EXISTS alumni_registration;

CREATE DATABASE alumni_registration;

USE alumni_registration;

CREATE TABLE alumni (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    contact_no VARCHAR(10) NOT NULL,
    address VARCHAR(500) NOT NULL,
    joining_year INT NOT NULL,
    passing_year INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE alumni_education (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    alumni_id BIGINT NOT NULL,
    degree VARCHAR(100) NOT NULL,
    passing_year INT NOT NULL,
    joining_year INT NOT NULL,
    college_name VARCHAR(200) NOT NULL,
    address VARCHAR(500) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_education_alumni FOREIGN KEY (alumni_id) 
        REFERENCES alumni(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
    CONSTRAINT chk_education_years CHECK (passing_year >= joining_year)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE alumni_organization (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    alumni_id BIGINT NOT NULL,
    organization_name VARCHAR(200) NOT NULL,
    position VARCHAR(100) NOT NULL,
    joining_date VARCHAR(50),
    leaving_date VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_organization_alumni FOREIGN KEY (alumni_id) 
        REFERENCES alumni(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE organisations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    address VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_alumni_email ON alumni(email);
CREATE INDEX idx_alumni_name ON alumni(first_name, last_name);
CREATE INDEX idx_alumni_passing_year ON alumni(passing_year);
CREATE INDEX idx_alumni_search ON alumni(first_name, last_name, passing_year);
CREATE INDEX idx_education_alumni_id ON alumni_education(alumni_id);
CREATE INDEX idx_organization_alumni_id ON alumni_organization(alumni_id);
CREATE INDEX idx_organisation_name ON organisations(name);

INSERT INTO alumni (first_name, last_name, email, password, contact_no, address, joining_year, passing_year) VALUES
('John', 'Doe', 'john.doe@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye1ICFR92tWHL5l3p1LCQ5.2fpILZbGmy', '9876543210', '123 Main Street, Bangalore, Karnataka', 2016, 2020),
('Jane', 'Smith', 'jane.smith@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye1ICFR92tWHL5l3p1LCQ5.2fpILZbGmy', '9876543211', '456 Park Avenue, Mumbai, Maharashtra', 2015, 2019),
('Raj', 'Kumar', 'raj.kumar@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye1ICFR92tWHL5l3p1LCQ5.2fpILZbGmy', '9876543212', '789 Hill Road, Pune, Maharashtra', 2017, 2021),
('Priya', 'Sharma', 'priya.sharma@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye1ICFR92tWHL5l3p1LCQ5.2fpILZbGmy', '9876543213', '321 Lake View, Hyderabad, Telangana', 2016, 2020),
('Amit', 'Patel', 'amit.patel@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye1ICFR92tWHL5l3p1LCQ5.2fpILZbGmy', '9876543214', '654 Beach Road, Chennai, Tamil Nadu', 2018, 2022);

INSERT INTO alumni_education (alumni_id, degree, passing_year, joining_year, college_name, address) VALUES
(1, 'B.Tech Computer Science', 2020, 2016, 'IIIT Bangalore', 'Electronic City, Bangalore, Karnataka'),
(1, 'M.Tech Data Science', 2022, 2020, 'IIT Bombay', 'Powai, Mumbai, Maharashtra'),
(2, 'B.Tech Electronics', 2019, 2015, 'IIIT Bangalore', 'Electronic City, Bangalore, Karnataka'),
(3, 'B.Tech Information Technology', 2021, 2017, 'IIIT Bangalore', 'Electronic City, Bangalore, Karnataka'),
(3, 'MBA', 2023, 2021, 'IIM Ahmedabad', 'Vastrapur, Ahmedabad, Gujarat'),
(4, 'B.Tech Computer Science', 2020, 2016, 'IIIT Delhi', 'Okhla, New Delhi'),
(5, 'B.Tech Mechanical Engineering', 2022, 2018, 'IIIT Bangalore', 'Electronic City, Bangalore, Karnataka');

INSERT INTO alumni_organization (alumni_id, organization_name, position, joining_date, leaving_date) VALUES
(1, 'Google India', 'Software Engineer', '2020-07-01', '2022-12-31'),
(1, 'Microsoft', 'Senior Software Engineer', '2023-01-15', NULL),
(2, 'Infosys', 'Systems Engineer', '2019-08-01', '2021-06-30'),
(2, 'Amazon', 'Software Development Engineer', '2021-07-15', NULL),
(3, 'TCS', 'Developer', '2021-09-01', '2023-03-31'),
(3, 'Flipkart', 'Product Manager', '2023-08-01', NULL),
(4, 'Wipro', 'Software Engineer', '2020-07-01', '2022-10-15'),
(4, 'Adobe', 'Senior Software Engineer', '2022-11-01', NULL),
(5, 'Larsen & Toubro', 'Mechanical Engineer', '2022-08-01', NULL);

INSERT INTO organisations (name, address) VALUES
('Google India', 'Bangalore, Karnataka'),
('Microsoft', 'Hyderabad, Telangana'),
('Infosys', 'Bangalore, Karnataka'),
('Amazon', 'Bangalore, Karnataka'),
('TCS', 'Mumbai, Maharashtra'),
('Flipkart', 'Bangalore, Karnataka'),
('Wipro', 'Bangalore, Karnataka'),
('Adobe', 'Noida, Uttar Pradesh'),
('Larsen & Toubro', 'Mumbai, Maharashtra'),
('Cognizant', 'Chennai, Tamil Nadu'),
('HCL Technologies', 'Noida, Uttar Pradesh'),
('Tech Mahindra', 'Pune, Maharashtra');

SELECT COUNT(*) as 'Total Alumni' FROM alumni;
SELECT COUNT(*) as 'Total Education Records' FROM alumni_education;
SELECT COUNT(*) as 'Total Work Experiences' FROM alumni_organization;
SELECT COUNT(*) as 'Total Organizations' FROM organisations;

SELECT 
    a.id,
    a.first_name,
    a.last_name,
    a.email,
    a.passing_year,
    COUNT(DISTINCT ae.id) as education_count,
    COUNT(DISTINCT ao.id) as work_experience_count
FROM alumni a
LEFT JOIN alumni_education ae ON a.id = ae.alumni_id
LEFT JOIN alumni_organization ao ON a.id = ao.alumni_id
GROUP BY a.id;

SELECT * FROM alumni 
WHERE first_name = 'John' 
AND last_name = 'Doe' 
AND passing_year = 2020;
