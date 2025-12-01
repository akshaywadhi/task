create database ecommerce;


use ecommerce;


create table users (
  id int auto_increment primary key,
  name varchar(100) not null,
  email varchar(100) not null unique,
  password varchar(255) not null
);


create table products (
  id int auto_increment primary key,
  name varchar(150) not null,
  description varchar(255),
  price decimal(10,2) not null
);


create table cart_items (
  id int auto_increment primary key,
  user_id int not null,
  product_id int not null,
  quantity int not null default 1,
  foreign key (user_id) references users(id) on delete cascade,
  foreign key (product_id) references products(id) on delete cascade
);


create table orders (
  id int auto_increment primary key,
  user_id int not null,
  total decimal(10,2) not null,
  status varchar(20) not null default 'completed',
  foreign key (user_id) references users(id) on delete cascade
);

create table order_items (
  id int auto_increment primary key,
  order_id int not null,
  product_id int not null,
  quantity int not null,
  price decimal(10,2) not null,
  foreign key (order_id) references orders(id) on delete cascade,
  foreign key (product_id) references products(id) on delete cascade
);


