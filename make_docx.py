from docx import Document
from docx.shared import Pt
import re

doc = Document()

# Main Title
doc.add_heading('Hospital Records Management System - Application Overview', 0)

content = """
Introduction
The Hospital Records Management System is a desktop client-server application designed to digitize and manage the operational and medical records of a hospital. It provides a generalized system to track patients, admissions, billing, medical diagnostics, hospital inventory (beds/rooms), and newborn records. 

Technical Stack
- Language: Visual Basic .NET (VB.NET)
- Framework: .NET Framework 4.7.2 (Windows Forms)
- Database: MySQL Server (Accessed via MySql.Data Connector 6.4.4)
- Reporting Engine: SAP Crystal Reports 13 for generating dynamic hospital reports and hospital bills.

System Architecture
This is a standard multi-module WinForms application connecting directly to a remote or local MySQL server.
- The entry point revolves around the main dashboard (Form1.vb), which acts as an MDI (Multiple Document Interface) or main hub for launching other modules.
- The UI contains modules segregated structurally by their usage (e.g., Doctors, Billing, Patients, Diagnosis, ER).
- Database procedures and basic CRUD helper methods are located in connection/crud.vb and connection/functions.vb. Connection bindings string definitions are handled in connection.vb.

Core Modules & Features
Here are the primary flows handling hospital records:

1. User Role Management & Access Control
   The application controls features based on the logged-in user's role. Available roles include:
   - Administrator: Full privileges (Manage Users, Physicians, Reports, Billing, Diagnosis, Room Configuration).
   - ER (Emergency Room): Privileges to admit and discharge emergency patients.
   - Station 1 & Station 2: Assigned to nursing stations to manage admitted patients, discharge functions, and station-specific notes.

2. Patient & Admission Management
   - Stores granular demographic data, employment, insurance information (PhilHealth), and admission status for patients.
   - Assigns admitted patients to defined Rooms and Beds.

3. Room and Bed Allocation
   - Monitors room capacity across wards, isolation, private suites, and specific units (like OB-ward or Pedia-ward).
   - Tracks the individual availability status of up to hundreds of hospital beds.

4. Medical Records & Interventions
   Tracks daily medical and health statistics during the patient's stay, including:
   - Blood Pressure (BP), Pulse Rate, and Respiratory Rate logs.
   - Intravenous Fluid (IVF) tracking.
   - Nursing Notes and Observations.
   - Lab procedures, daily medications, and PRN (Pro re nata) medications.

5. Physician Database
   - Maintains a roster of physicians, distinguishing their medical specializations (e.g., General Practitioner, Surgeon, OB-GYNE, Pediatrician).

6. Newborn Delivery Summary
   - For OB-GYNE and Nursery stations, modules are provided to specifically capture newborn birth circumstances, times, and father/guardian relations.

7. Billing and Discharge
   - Computes lengths of stay correlated with assigned bed and room rates.
   - Cumulatively tracks Operational/Delivery Room components, lab tests, medications, ECGs, Oxygen supply, Nebulization fees, IV insertion, professional fee, etc.
   - Generates discharge summaries reporting final diagnoses, dispositions, results (e.g., Improved), and medical checklist completion.

Database Schema Highlights
The hospitaldb MySQL database relies on over 15 tables to organize these records:
- tblpatient: Central hub for patient demographics.
- tbladmitting: Mapping of a hospital stay CASENUM to ROOMID and BEDID.
- tblbiling: Comprehensive financial ledger tied per admission.
- tbldischargesummary: Patient outcome, physician data, ICD codes.
- Medical tracking tables: tblbprecord, tblivfrecord, tblmedication, tbllaboratory.
- Capacity tracking: tblroom, tblbed (status dynamically flipped based on admissions/discharges).

Deployment & Setup Notes
- The application relies on HospitalRecords.exe linking with the local .dll binaries for MySql.Data and CrystalDecisions engines.
- Connection settings (Server URL, User, Pass) are inherently managed inside connection.vb and mapped to a MySQL root user by default.
"""

doc.add_paragraph('Introduction', style='Heading 1')
doc.add_paragraph('The Hospital Records Management System is a desktop client-server application designed to digitize and manage the operational and medical records of a hospital. It provides a generalized system to track patients, admissions, billing, medical diagnostics, hospital inventory (beds/rooms), and newborn records.')

doc.add_paragraph('Technical Stack', style='Heading 1')
doc.add_paragraph('- Language: Visual Basic .NET (VB.NET)\n- Framework: .NET Framework 4.7.2 (Windows Forms)\n- Database: MySQL Server (Accessed via MySql.Data Connector 6.4.4)\n- Reporting Engine: SAP Crystal Reports 13 for generating dynamic hospital reports and hospital bills.', style='List Bullet')

doc.add_paragraph('System Architecture', style='Heading 1')
doc.add_paragraph('This is a standard multi-module WinForms application connecting directly to a remote or local MySQL server.')
doc.add_paragraph('The entry point revolves around the main dashboard (Form1.vb), which acts as an MDI (Multiple Document Interface) or main hub for launching other modules.', style='List Bullet')
doc.add_paragraph('The UI contains modules segregated structurally by their usage (e.g., Doctors, Billing, Patients, Diagnosis, ER).', style='List Bullet')
doc.add_paragraph('Database procedures and basic CRUD helper methods are located in connection/crud.vb and connection/functions.vb. Connection bindings string definitions are handled in connection.vb.', style='List Bullet')

doc.add_paragraph('Core Modules & Features', style='Heading 1')
doc.add_paragraph('Here are the primary flows handling hospital records:')

doc.add_paragraph('1. User Role Management & Access Control', style='Heading 2')
doc.add_paragraph('The application controls features based on the logged-in user\'s role. Available roles include:')
doc.add_paragraph('Administrator: Full privileges (Manage Users, Physicians, Reports, Billing, Diagnosis, Room Configuration).', style='List Bullet 2')
doc.add_paragraph('ER (Emergency Room): Privileges to admit and discharge emergency patients.', style='List Bullet 2')
doc.add_paragraph('Station 1 & Station 2: Assigned to nursing stations to manage admitted patients, discharge functions, and station-specific notes.', style='List Bullet 2')

doc.add_paragraph('2. Patient & Admission Management', style='Heading 2')
doc.add_paragraph('Stores granular demographic data, employment, insurance information (PhilHealth), and admission status for patients.', style='List Bullet 2')
doc.add_paragraph('Assigns admitted patients to defined Rooms and Beds.', style='List Bullet 2')

doc.add_paragraph('3. Room and Bed Allocation', style='Heading 2')
doc.add_paragraph('Monitors room capacity across wards, isolation, private suites, and specific units (like OB-ward or Pedia-ward).', style='List Bullet 2')
doc.add_paragraph('Tracks the individual availability status of up to hundreds of hospital beds.', style='List Bullet 2')

doc.add_paragraph('4. Medical Records & Interventions', style='Heading 2')
doc.add_paragraph('Tracks daily medical and health statistics during the patient\'s stay, including:')
doc.add_paragraph('Blood Pressure (BP), Pulse Rate, and Respiratory Rate logs.', style='List Bullet 3')
doc.add_paragraph('Intravenous Fluid (IVF) tracking.', style='List Bullet 3')
doc.add_paragraph('Nursing Notes and Observations.', style='List Bullet 3')
doc.add_paragraph('Lab procedures, daily medications, and PRN (Pro re nata) medications.', style='List Bullet 3')

doc.add_paragraph('5. Physician Database', style='Heading 2')
doc.add_paragraph('Maintains a roster of physicians, distinguishing their medical specializations (e.g., General Practitioner, Surgeon, OB-GYNE, Pediatrician).', style='List Bullet 2')

doc.add_paragraph('6. Newborn Delivery Summary', style='Heading 2')
doc.add_paragraph('For OB-GYNE and Nursery stations, modules are provided to specifically capture newborn birth circumstances, times, and father/guardian relations.', style='List Bullet 2')

doc.add_paragraph('7. Billing and Discharge', style='Heading 2')
doc.add_paragraph('Computes lengths of stay correlated with assigned bed and room rates.', style='List Bullet 2')
doc.add_paragraph('Cumulatively tracks Operational/Delivery Room components, lab tests, medications, ECGs, Oxygen supply, Nebulization fees, IV insertion, professional fee, etc.', style='List Bullet 2')
doc.add_paragraph('Generates discharge summaries reporting final diagnoses, dispositions, results (e.g., Improved), and medical checklist completion.', style='List Bullet 2')

doc.add_paragraph('Database Schema Highlights', style='Heading 1')
doc.add_paragraph('The hospitaldb MySQL database relies on over 15 tables to organize these records:')
doc.add_paragraph('tblpatient: Central hub for patient demographics.', style='List Bullet')
doc.add_paragraph('tbladmitting: Mapping of a hospital stay CASENUM to ROOMID and BEDID.', style='List Bullet')
doc.add_paragraph('tblbiling: Comprehensive financial ledger tied per admission.', style='List Bullet')
doc.add_paragraph('tbldischargesummary: Patient outcome, physician data, ICD codes.', style='List Bullet')
doc.add_paragraph('Medical tracking tables: tblbprecord, tblivfrecord, tblmedication, tbllaboratory.', style='List Bullet')
doc.add_paragraph('Capacity tracking: tblroom, tblbed (status dynamically flipped based on admissions/discharges).', style='List Bullet')

doc.add_paragraph('Deployment & Setup Notes', style='Heading 1')
doc.add_paragraph('The application relies on HospitalRecords.exe linking with the local .dll binaries for MySql.Data and CrystalDecisions engines.', style='List Bullet')
doc.add_paragraph('Connection settings (Server URL, User, Pass) are inherently managed inside connection.vb and mapped to a MySQL root user by default.', style='List Bullet')

doc.save(r'C:\Users\admin\.gemini\antigravity\brain\b7ffacab-5317-4d1e-8722-e3b0db2662c2\Hospital_Records_Overview.docx')
doc.save(r'd:\hospitalrecords\Hospital_Records_Overview.docx')
