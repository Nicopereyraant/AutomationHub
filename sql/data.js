// Fictitious store. Values in monetary units. One product per order.
const tables={
  clientes:{
    columns:['id','nombre','ciudad','email'],
    rows:[
      [1,'Ana Ruiz','Córdoba','ana@example.com'],[2,'Mateo Silva','Rosario',null],
      [3,'Luis Díaz','Salta','luis@example.com'],[4,'Sofía Paz','Córdoba',null],
      [5,'Juan Costa','Mendoza','juan@example.com'],[6,'Luz Gil','Rosario','luz@example.com'],
      [7,'Eva Ríos','Salta',null],[8,'Pablo Vega','Córdoba','pablo@example.com']
    ]
  },
  productos:{
    columns:['id','nombre','categoria','precio','stock'],
    rows:[
      [1,'Teclado','Oficina',50,14],[2,'Mouse','Oficina',25,2],
      [3,'Monitor','Pantallas',200,3],[4,'Cable USB','Accesorios',10,10],
      [5,'Cable HDMI','Accesorios',15,0],[6,'Auriculares','Audio',75,19],
      [7,'Parlante','Audio',75,4],[8,'Adaptador','Accesorios',15,0],
      [9,'Base','Oficina',40,15]
    ]
  },
  ventas:{
    columns:['id','cliente_id','producto_id','fecha','canal','unidades','importe','estado'],
    rows:[
      [1,1,1,'2025-01-02','web',2,100,'pagada'],
      [2,2,3,'2025-01-05','local',1,200,'pagada'],
      [3,1,4,'2025-01-13','web',3,30,'pagada'],
      [4,4,7,'2025-01-15','web',1,75,'cancelada'],
      [5,3,6,'2025-01-31','local',2,150,'pagada'],
      [6,5,1,'2025-02-01','web',1,50,'pagada'],
      [7,1,5,'2025-02-08','local',2,30,'pagada'],
      [8,6,2,'2025-02-15','web',3,70,'pagada'],
      [9,2,7,'2025-02-25','web',1,75,'cancelada'],
      [10,2,3,'2025-02-28','local',2,380,'pagada'],
      [11,1,1,'2025-03-01','web',1,50,'pagada'],
      [12,2,5,'2025-03-01','local',4,60,'pagada'],
      [13,3,2,'2025-03-07','web',5,125,'pagada'],
      [14,4,4,'2025-03-09','web',1,10,'pendiente'],
      [15,5,6,'2025-03-10','local',1,75,'cancelada'],
      [16,1,3,'2025-03-12','web',1,200,'pendiente'],
      [17,1,2,'2025-03-15','mayorista',8,200,'pagada'],
      [18,3,6,'2025-03-20','local',1,75,'pagada'],
      [19,3,5,'2025-03-20','web',2,30,'pagada'],
      [20,5,3,'2025-03-31','web',1,190,'pagada']
    ]
  }
};
const schema=`PRAGMA foreign_keys = ON;
CREATE TABLE clientes(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, ciudad TEXT NOT NULL, email TEXT);
CREATE TABLE productos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, categoria TEXT NOT NULL, precio REAL NOT NULL, stock INTEGER NOT NULL CHECK(stock >= 0));
CREATE TABLE ventas(id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL REFERENCES clientes(id), producto_id INTEGER NOT NULL REFERENCES productos(id), fecha TEXT NOT NULL, canal TEXT NOT NULL, unidades INTEGER NOT NULL, importe REAL NOT NULL, estado TEXT NOT NULL);
`;
const literal=v=>typeof v==='string'?"'"+v.replaceAll("'","''")+"'":String(v);
const seed=schema+Object.entries(tables).map(([name,t])=>
  'INSERT INTO '+name+' VALUES\n'+t.rows.map(row=>'('+row.map(literal).join(',')+')').join(',\n')+';'
).join('\n');
// Extra cases check ties, duplicated names, boundary dates and conditional writes.
const variation=`
UPDATE productos SET stock = stock + 4 WHERE id IN (1,2,8);
INSERT INTO clientes VALUES (9,'Ana Ruiz','Córdoba',NULL),(10,'Tomás Sol','Mendoza','tom@example.com');
INSERT INTO productos VALUES (10,'Cable Pro','Audio',75,9),(11,'Pinza','Oficina',22.44,16);
INSERT INTO ventas VALUES
(21,9,1,'2024-02-03','web',1,50,'pagada'),
(22,9,2,'2025-02-01','local',1,25,'pendiente'),
(23,2,10,'2025-03-06','mayorista',3,225,'pagada'),
(24,2,11,'2025-03-18','mayorista',1,22.44,'pagada'),
(25,1,2,'2025-03-31','web',2,50,'cancelada'),
(26,9,9,'2025-04-02','local',2,80,'pagada');
`;
