const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';

const client = new MongoClient(uri);

async function crearBD() {

    try {

        await client.connect();

        console.log("Conectado a MongoDB");

        const db = client.db('banco_nexus');

        const clientes = db.collection('clientes');
        const cuentas = db.collection('cuentas');
        const transacciones = db.collection('transacciones');

        // Limpiar colecciones
        await clientes.deleteMany({});
        await cuentas.deleteMany({});
        await transacciones.deleteMany({});

        // CLIENTES
        await clientes.insertMany([
            {
                nombre: "Ana Ruiz",
                curp: "RUAA900101MDFXXX01",
                telefono: "6121112233",
                direccion: "La Paz"
            },
            {
                nombre: "Luis Pérez",
                curp: "PELU850203HDFXXX02",
                telefono: "6124445566",
                direccion: "CDMX"
            },
            {
                nombre: "María López",
                curp: "LOMM920304MDFXXX03",
                telefono: "6127778899",
                direccion: "Guadalajara"
            }
        ]);

        // CUENTAS
        await cuentas.insertMany([
            {
                numeroCuenta: "1001",
                clienteCURP: "RUAA900101MDFXXX01",
                tipo: "debito",
                saldo: 5000
            },
            {
                numeroCuenta: "1002",
                clienteCURP: "PELU850203HDFXXX02",
                tipo: "ahorro",
                saldo: 8000
            },
            {
                numeroCuenta: "1003",
                clienteCURP: "LOMM920304MDFXXX03",
                tipo: "debito",
                saldo: 12000
            }
        ]);

        // TRANSACCIONES
        await transacciones.insertMany([
            {
                numeroCuenta: "1001",
                tipo: "deposito",
                monto: 1000,
                fecha: new Date()
            },
            {
                numeroCuenta: "1002",
                tipo: "retiro",
                monto: 500,
                fecha: new Date()
            },
            {
                numeroCuenta: "1003",
                tipo: "transferencia",
                monto: 2000,
                fecha: new Date()
            }
        ]);

        console.log("Base de datos creada correctamente");

    } catch (error) {

        console.log(error);

    } finally {

        await client.close();

    }

}

crearBD();