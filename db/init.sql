CREATE TABLE IF NOT EXISTS wines (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  region VARCHAR(100) NOT NULL,
  price NUMERIC(10, 2) NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  wine_id INTEGER NOT NULL REFERENCES wines(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO wines (name, type, region, price) VALUES
('Saperavi Classic', 'Red', 'Kakheti', 28.00),
('Rkatsiteli Reserve', 'White', 'Kakheti', 24.00),
('Kindzmarauli Semi-Sweet', 'Red Semi-Sweet', 'Kvareli', 35.00),
('Tvishi Semi-Sweet', 'White Semi-Sweet', 'Lechkhumi', 31.00),
('Mukuzani Premium', 'Red Dry', 'Mukuzani', 42.00),
('Khvanchkara Special', 'Red Semi-Sweet', 'Racha', 55.00);
