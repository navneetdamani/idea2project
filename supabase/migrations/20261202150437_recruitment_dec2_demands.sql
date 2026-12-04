begin;
update public.published_jobs set is_open=false where id in ('I2P-20261118-01','I2P-20261118-02');
insert into public.published_jobs(id,title,is_open) values
('I2P-20261202-01','Moogsoft Monitoring & AIOps Consultant',true),
('I2P-20261202-02','WorkForce Software Time Consultant',true),
('I2P-20261202-03','OpenText Extended ECM for SAP SuccessFactors Senior Consultant',true),
('I2P-20261202-04','SAP HCM & SuccessFactors Senior Consultant',true),
('I2P-20261202-05','SAP SuccessFactors LMS Consultant',true),
('I2P-20261202-06','SAP SuccessFactors Performance & Goal Management Consultant',true),
('I2P-20261202-07','Asset Performance Management AMS Support Engineer',true),
('I2P-20261202-08','SAP Controlling Lead',true),
('I2P-20261202-09','SAP EWM Consultant',true),
('I2P-20261202-10','SAP Enterprise HANA OTC Reporting Lead',true),
('I2P-20261202-11','SAP BW & Enterprise HANA Technical Consultant',true),
('I2P-20261202-12','SAP MM & eSPP Functional Lead',true),
('I2P-20261202-13','Oracle FCCS AMS Support Consultant',true),
('I2P-20261203-01','Government Data Architect - Migration & Integration',true),
('I2P-20261203-02','Firewall Implementation Engineer',true),
('I2P-20261203-03','Route & Switch Implementation Engineer',true),
('I2P-20261203-04','Wireless Implementation Engineer',true)
on conflict(id) do update set title=excluded.title;
commit;
