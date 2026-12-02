
DROP TABLE IF EXISTS los_aquisition;
CREATE TABLE los_aquisition (
    id_aquisition CHARACTER VARYING(36) PRIMARY KEY,
    id_officer CHARACTER VARYING(36) DEFAULT NULL,
    family_name CHARACTER VARYING(150) DEFAULT NULL,
    giving_name CHARACTER VARYING(150) DEFAULT NULL,
    family_name_kh CHARACTER VARYING(150) DEFAULT NULL,
    giving_name_kh CHARACTER VARYING(150) DEFAULT NULL,
    gender CHARACTER VARYING(1) DEFAULT NULL,
    legal_doc_type CHARACTER VARYING(36) DEFAULT NULL,
    legal_doc_no CHARACTER VARYING(50) DEFAULT NULL,
    legal_issue_date DATE DEFAULT NULL,
    legal_expiry_date DATE DEFAULT NULL,
    address_current CHARACTER VARYING(8) DEFAULT NULL,
    address_current_other TEXT DEFAULT NULL,
    address_birth CHARACTER VARYING(8) DEFAULT NULL,
    address_birth_other TEXT DEFAULT NULL,
    occupation TEXT DEFAULT NULL,
    net_income NUMERIC(25, 2) DEFAULT NULL,
    income_currency CHARACTER VARYING(3) DEFAULT NULL,
    audit_log JSONB DEFAULT NULL
);

DROP TABLE IF EXISTS los_aquisition_requests;
CREATE TABLE los_aquisition_requests (
    id_aquisition_request CHARACTER VARYING(36) PRIMARY KEY,
    id_branch CHARACTER VARYING(36) DEFAULT NULL,
    id_officer CHARACTER VARYING(36) DEFAULT NULL,
    id_partner CHARACTER VARYING(36) DEFAULT NULL,
    id_product CHARACTER VARYING(36) DEFAULT NULL,
    id_collateral CHARACTER VARYING(36) DEFAULT NULL,
    id_settlement CHARACTER VARYING(36) DEFAULT NULL,
    id_arrangement CHARACTER VARYING(36) DEFAULT NULL,
    loan_tenor NUMERIC(25, 2) DEFAULT NULL,
    amount_request NUMERIC(25, 2) DEFAULT NULL,
    amount_approved NUMERIC(25, 2) DEFAULT NULL,
    status_request NUMERIC(25, 2) DEFAULT NULL,
    audit_log JSONB DEFAULT NULL
);

DROP TABLE IF EXISTS los_request_aquisitions;
CREATE TABLE los_request_aquisitions (
    id_aquisition_request CHARACTER VARYING(36) DEFAULT NULL,
    id_aquisition CHARACTER VARYING(36) DEFAULT NULL,
    PRIMARY KEY (id_aquisition_request, id_aquisition)
);

DROP TABLE IF EXISTS los_aquisition_collaterals;
CREATE TABLE los_aquisition_collaterals (
    id_collateral CHARACTER VARYING(36) DEFAULT NULL,
    id_aquisition CHARACTER VARYING(36) DEFAULT NULL,
    id_branch CHARACTER VARYING(36) DEFAULT NULL,
    collateral_type CHARACTER VARYING(36) DEFAULT NULL,
    collateral_no CHARACTER VARYING(100) DEFAULT NULL,
    collateral_issue_date DATE DEFAULT NULL,
    collateral_expiry_date DATE DEFAULT NULL,
    collateral_value NUMERIC(25, 2) DEFAULT NULL,
    collateral_currency CHARACTER VARYING(3) DEFAULT NULL,
    loan_to_value NUMERIC(25, 2) DEFAULT NULL,
    audit_log JSONB DEFAULT NULL,
    PRIMARY KEY (id_collateral, id_aquisition)
);

DROP TABLE IF EXISTS cbc_enquiry;
CREATE TABLE cbc_enquiry (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    id_aquisition_request CHARACTER VARYING(36) DEFAULT NULL,
    id_enquiry_type CHARACTER VARYING(36) DEFAULT NULL,
    id_enquiry_product CHARACTER VARYING(36) DEFAULT NULL,
    id_enquiry_no CHARACTER VARYING(36) DEFAULT NULL,
    id_enquiry_reference CHARACTER VARYING(36) DEFAULT NULL,
    id_enquiry_account_type CHARACTER VARYING(36) DEFAULT NULL,
    id_enquiry_amount NUMERIC(25, 2) DEFAULT NULL,
    id_enquiry_currency CHARACTER VARYING(3) DEFAULT NULL,
    id_enquiry_score CHARACTER VARYING(36) DEFAULT NULL,
    audit_log JSONB DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_enquiry_consumers;
CREATE TABLE cbc_enquiry_consumers (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    id_aquisition CHARACTER VARYING(36) DEFAULT NULL,
    consumer_id_application_type CHARACTER VARYING(36) DEFAULT NULL,
    consumer_id_type CHARACTER VARYING(36) DEFAULT NULL,
    consumer_id_no CHARACTER VARYING(50) DEFAULT NULL,
    consumer_id_expiry_date date DEFAULT NULL,
    consumer_gender CHARACTER VARYING(36) DEFAULT NULL,
    consumer_marital_status CHARACTER VARYING(36) DEFAULT NULL,
    consumer_nationality CHARACTER VARYING(3) DEFAULT NULL,
    consumer_birth_date date DEFAULT NULL,
    consumer_brith_country CHARACTER VARYING(3) DEFAULT NULL,
    consumer_brith_province CHARACTER VARYING(2) DEFAULT NULL,
    consumer_brith_district CHARACTER VARYING(4) DEFAULT NULL,
    consumer_brith_commune CHARACTER VARYING(6) DEFAULT NULL,
    consumer_family_name CHARACTER VARYING(150) DEFAULT NULL,
    consumer_giving_name CHARACTER VARYING(150) DEFAULT NULL,
    consumer_family_name_kh CHARACTER VARYING(150) DEFAULT NULL,
    consumer_giving_name_kh CHARACTER VARYING(150) DEFAULT NULL,
    consumer_gmail TEXT DEFAULT NULL,
    address_type CHARACTER VARYING(36) DEFAULT NULL,
    address_country CHARACTER VARYING(3) DEFAULT NULL,
    address_province CHARACTER VARYING(2) DEFAULT NULL,
    address_district CHARACTER VARYING(4) DEFAULT NULL,
    address_commune CHARACTER VARYING(6) DEFAULT NULL,
    address_village CHARACTER VARYING(8) DEFAULT NULL,
    address_street TEXT DEFAULT NULL,
    address_building TEXT DEFAULT NULL,
    address_others TEXT DEFAULT NULL,
    contact_type CHARACTER VARYING(36) DEFAULT NULL,
    contact_country CHARACTER VARYING(3) DEFAULT NULL,
    contact_phone CHARACTER VARYING(25) DEFAULT NULL,
    occupation_employment_type CHARACTER VARYING(36) DEFAULT NULL,
    occupation_self_employed CHARACTER VARYING(36) DEFAULT NULL,
    occupation_length_of_service INT DEFAULT NULL,
    occupation_employment TEXT DEFAULT NULL,
    occupation_total_monthly_income NUMERIC(25, 2) DEFAULT NULL,
    occupation_currency CHARACTER VARYING(3) DEFAULT NULL,
    occupation_employer_name TEXT DEFAULT NULL,
    occupation_employer_address_type CHARACTER VARYING(36) DEFAULT NULL,
    occupation_employer_country CHARACTER VARYING(3) DEFAULT NULL,
    occupation_employer_province CHARACTER VARYING(2) DEFAULT NULL,
    occupation_employer_district CHARACTER VARYING(4) DEFAULT NULL,
    occupation_employer_commune CHARACTER VARYING(6) DEFAULT NULL,
    occupation_employer_village CHARACTER VARYING(8) DEFAULT NULL,
    occupation_employer_street TEXT DEFAULT NULL,
    occupation_employer_building TEXT DEFAULT NULL,
    occupation_employer_others TEXT DEFAULT NULL,
    audit_log JSONB DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_consumers;
CREATE TABLE cbc_result_consumers (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    report_date CHARACTER VARYING(36) DEFAULT NULL,
    id_enquiry_type CHARACTER VARYING(36) DEFAULT NULL,
    enquiry_no CHARACTER VARYING(36) DEFAULT NULL,
    id_product_type CHARACTER VARYING(36) DEFAULT NULL,
    number_of_application CHARACTER VARYING(36) DEFAULT NULL,
    id_account_type CHARACTER VARYING(36) DEFAULT NULL,
    member_reference CHARACTER VARYING(36) DEFAULT NULL,
    enquiry_amount NUMERIC(25, 2) DEFAULT NULL,
    enquiry_currency CHARACTER VARYING(3) DEFAULT NULL,
    bad_rate CHARACTER VARYING(36) DEFAULT NULL,
    kscore TEXT DEFAULT NULL,
    risk_grade TEXT DEFAULT NULL,
    id_applciation_type CHARACTER VARYING(36) DEFAULT NULL,
    id_type_no_p TEXT DEFAULT NULL,
    id_expiry_date_p TEXT DEFAULT NULL,
    family_name_p TEXT DEFAULT NULL,
    giving_name_p TEXT DEFAULT NULL,
    unformatted_name_p TEXT DEFAULT NULL,
    family_name_kh_p TEXT DEFAULT NULL,
    giving_name_kh_p TEXT DEFAULT NULL,
    unformatted_name_kh_p TEXT DEFAULT NULL,
    date_of_birth_p TEXT DEFAULT NULL,
    place_of_birth_country_p TEXT DEFAULT NULL,
    place_of_birth_province_p TEXT DEFAULT NULL,
    place_of_birth_district_p TEXT DEFAULT NULL,
    place_of_birth_commune_p TEXT DEFAULT NULL,
    gender_p TEXT DEFAULT NULL,
    marital_status_p TEXT DEFAULT NULL,
    nationality_p TEXT DEFAULT NULL,
    id_type_no_a TEXT DEFAULT NULL,
    id_expiry_date_a TEXT DEFAULT NULL,
    family_name_a TEXT DEFAULT NULL,
    giving_name_a TEXT DEFAULT NULL,
    unformatted_name_a TEXT DEFAULT NULL,
    family_name_kh_a TEXT DEFAULT NULL,
    giving_name_kh_a TEXT DEFAULT NULL,
    unformatted_name_kh_a TEXT DEFAULT NULL,
    date_of_birth_a TEXT DEFAULT NULL,
    place_of_birth_country_a TEXT DEFAULT NULL,
    place_of_birth_province_a TEXT DEFAULT NULL,
    place_of_birth_district_a TEXT DEFAULT NULL,
    place_of_birth_commune_a TEXT DEFAULT NULL,
    gender_a TEXT DEFAULT NULL,
    marital_status_a TEXT DEFAULT NULL,
    nationality_a TEXT DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_reason_codes;
CREATE TABLE cbc_result_reason_codes (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    id_reason CHARACTER VARYING(36) DEFAULT NULL,
    messages TEXT DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_identities;
CREATE TABLE cbc_result_identities (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    date_loaded CHARACTER VARYING(36) DEFAULT NULL,
    id_type CHARACTER VARYING(36) DEFAULT NULL,
    id_no CHARACTER VARYING(36) DEFAULT NULL,
    id_expiry_date CHARACTER VARYING(36) DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_names;
CREATE TABLE cbc_result_names (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    date_loaded CHARACTER VARYING(36) DEFAULT NULL,
    names CHARACTER VARYING(36) DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_previous_enquires;
CREATE TABLE cbc_result_previous_enquires (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    date_of_enquires CHARACTER VARYING(36) DEFAULT NULL,
    id_enquiry_type CHARACTER VARYING(36) DEFAULT NULL,
    id_account_type CHARACTER VARYING(36) DEFAULT NULL,
    enquiry_reference CHARACTER VARYING(36) DEFAULT NULL,
    id_product_type CHARACTER VARYING(36) DEFAULT NULL,
    amount CHARACTER VARYING(36) DEFAULT NULL,
    id_application_type CHARACTER VARYING(36) DEFAULT NULL,
    names CHARACTER VARYING(36) DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_accounts;
CREATE TABLE cbc_result_accounts (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    creditor CHARACTER VARYING(36) DEFAULT NULL,
    issue_date CHARACTER VARYING(36) DEFAULT NULL,
    id_product_type CHARACTER VARYING(36) DEFAULT NULL,
    expiry_date CHARACTER VARYING(36) DEFAULT NULL,
    applicant_type CHARACTER VARYING(36) DEFAULT NULL,
    loan_term_type CHARACTER VARYING(36) DEFAULT NULL,
    account_number CHARACTER VARYING(36) DEFAULT NULL,
    closed_date CHARACTER VARYING(36) DEFAULT NULL,
    group_reference CHARACTER VARYING(36) DEFAULT NULL,
    status CHARACTER VARYING(36) DEFAULT NULL,
    currency CHARACTER VARYING(36) DEFAULT NULL,
    frequency CHARACTER VARYING(36) DEFAULT NULL,
    limits NUMERIC(25, 2) DEFAULT NULL,
    last_amount_paid NUMERIC(25, 2) DEFAULT NULL,
    restructured_loan CHARACTER VARYING(36) DEFAULT NULL,
    last_payment_date CHARACTER VARYING(36) DEFAULT NULL,
    tenure CHARACTER VARYING(36) DEFAULT NULL,
    past_due NUMERIC(25, 2) DEFAULT NULL,
    installment_amount NUMERIC(25, 2) DEFAULT NULL,
    next_payment_date CHARACTER VARYING(36) DEFAULT NULL,
    security_type CHARACTER VARYING(36) DEFAULT NULL,
    as_of_date CHARACTER VARYING(36) DEFAULT NULL,
    outstanding_balance NUMERIC(25, 2) DEFAULT NULL,
    last_24_cycles CHARACTER VARYING(36) DEFAULT NULL,
    advisory_message CHARACTER VARYING(36) DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_addresses;
CREATE TABLE cbc_result_addresses (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    date_loaded CHARACTER VARYING(36) DEFAULT NULL,
    id_address_type CHARACTER VARYING(36) DEFAULT NULL,
    id_country CHARACTER VARYING(36) DEFAULT NULL,
    id_province CHARACTER VARYING(36) DEFAULT NULL,
    id_district CHARACTER VARYING(36) DEFAULT NULL,
    id_commune CHARACTER VARYING(36) DEFAULT NULL,
    id_village CHARACTER VARYING(36) DEFAULT NULL,
    street CHARACTER VARYING(36) DEFAULT NULL,
    house CHARACTER VARYING(36) DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_occupations;
CREATE TABLE cbc_result_occupations (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    date_loaded CHARACTER VARYING(36) DEFAULT NULL,
    id_employment_status CHARACTER VARYING(36) DEFAULT NULL,
    id_employer CHARACTER VARYING(36) DEFAULT NULL,
    id_occupation CHARACTER VARYING(36) DEFAULT NULL,
    id_employment_type CHARACTER VARYING(36) DEFAULT NULL,
    length_of_service CHARACTER VARYING(36) DEFAULT NULL,
    total_monthly_salary_income NUMERIC(25, 2) DEFAULT NULL,
    currency CHARACTER VARYING(3) DEFAULT NULL,
    id_address_type CHARACTER VARYING(36) DEFAULT NULL,
    id_country CHARACTER VARYING(36) DEFAULT NULL,
    id_province CHARACTER VARYING(36) DEFAULT NULL,
    id_district CHARACTER VARYING(36) DEFAULT NULL,
    id_commune CHARACTER VARYING(36) DEFAULT NULL,
    id_village CHARACTER VARYING(36) DEFAULT NULL,
    street CHARACTER VARYING(36) DEFAULT NULL,
    house CHARACTER VARYING(36) DEFAULT NULL
);

DROP TABLE IF EXISTS cbc_result_advisory_message;
CREATE TABLE cbc_result_advisory_message (
    id_enquiry CHARACTER VARYING(36) PRIMARY KEY,
    id_message TEXT DEFAULT NULL
);




