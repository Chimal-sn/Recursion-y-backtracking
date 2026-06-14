function encontrarRegalo(regalos, regaloBuscar, index = 0){

    if (regalos[index] === regaloBuscar){
        return `Se encontro el regalo ${regaloBuscar}`;
    }

    if (index == regalos.length){
        return `No se encontro el regalo ${regaloBuscar}`;
    }

    return encontrarRegalo(regalos, regaloBuscar, index + 1);
}


const regalos = ['bicicleta', 'telefono', 'computadora', 'balon', 'libro', 'mouse', 'teclado'];

console.log(encontrarRegalo(regalos, 'computadora'));
console.log(encontrarRegalo(regalos, 'libro'));
console.log(encontrarRegalo(regalos, 'pelota'));