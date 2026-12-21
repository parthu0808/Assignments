 
 create database mern_web_db;

 use database mern_web_db;
 
  create table departments(
    department_id int primary key auto_increment,
    department_name varchar(50) unique not null,
    location varchar(50) not null

  );

  create table users(
    id int primary key auto_increment,
    first_name varchar(50) not null,
    last_name varchar(50) not null,
    email varchar(100) unique not null,
    phone varchar(15) unique not null,
    city varchar(50) not null,
    role enum('admin','staff') default 'staff',
    is_active boolean default true,
    department_id int, 
    created_at timestamp default current_timestamp,
    foreign key(department_id) references departments(department_id)
  );
  
  insert into departments(department_name, location)values
  ('it','pune'),
  ('hr','mumbai'),
  ('finance', 'nashik'),
  ('marketing','nagpur'),       
  ('sales','kolhapur')
  

  insert into users(first_name, last_name, email, phone, city,  role , is_active, department_id)values
  ('Rahul','Patil','rahul.patil@example.com','9000000001','pune','admin',true,1),
  ('priya','Sharma','priya.sharma@example.com','9000000002','mumbai','staff',true,2),
  ('Amit','Deshmukh','amit.deshmukh@example.com','9000000003','pune','staff',true,1),
  ('Sneha','joshi','sneha.joshi@example.com','9000000004','Nashik','staff',true,3),
  ('Rohan','Shinde','rohan.shinde@example.com','9000000005','mumbai','admin',true,2),
  ('Neha','Pawar','neha.pawar@example.com','9000000006','pune','staff',true,1),
  ('Akash','Kadam','akash.kadam@example.com','9000000007','nagpur','staff',true,4),
  ('Pooja','Jadhav','pooja.jadhav@example.com','9000000008','kolhapur','staff',true,5),
  ('Aditya','More','aditya.more@example.com','9000000009','pune','staff',true,1),
  ('Sakshi','Kulkarni','sakshi.kulkarni@example.com','9000000010','mumbai','admin',true,3);
  
  --Q3

  select * from users;
  select * from departments;
--q5
  select * from users where city='pune';

  --q6
  select * from users where role='staff' and city='pune';

 q7
   select * from users where city="mumbai or city="Nashik";

   q8

   select 
