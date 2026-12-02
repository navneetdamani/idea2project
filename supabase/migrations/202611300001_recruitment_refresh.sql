begin;
update public.published_jobs set is_open=false where id in ('I2P-20261117-01','I2P-20261113-01','I2P-20261113-02','I2P-20261112-01','I2P-20261112-02','I2P-20261112-04','I2P-20261112-05','I2P-20261111-01');
insert into public.published_jobs(id,title,is_open) values
('I2P-20261130-01','SAP Cash & Banking Consultant',true),
('I2P-20261130-02','Ataccama ONE Data Quality Consultant',true),
('I2P-20261130-03','SAP ABAP HR Consultant',true),
('I2P-20261125-01','SAP TRM Senior Consultant - FX & Hedge Management',true),
('I2P-20261125-02','SAP Treasury Senior Consultant - TRM & In-House Cash',true)
on conflict(id) do update set title=excluded.title;
commit;
