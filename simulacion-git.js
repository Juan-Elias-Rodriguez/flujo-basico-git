/*
 * Simulación de flujo básico de Git en código.
 * Este ejercicio no ejecuta comandos Git reales,
 * pero simula la lógica para entender el flujo:
 * working directory -> staging -> commit -> push.
 *
 * Lee la entrada, procesa los comandos y muestra
 * el resultado esperado para cada paso.
 *
 * Entrada:
 * - Número de archivos modificados
 * - Lista de archivos modificados
 * - Mensaje de commit
 * - Estado inicial del repositorio remoto
 *
 * Salida:
 * - Estado después de add
 * - Mensaje de commit
 * - Resultado del push (éxito o error upstream)
 * - Estado final del repositorio remoto
 */

function solve() {
    const input = require('fs').readFileSync(0, 'utf-8').trim().split(/\r?\n/);

    // Leer número de archivos modificados
    const n = parseInt(input[0]);
    // Archivos modificados
    const modifiedFiles = input.slice(1, 1 + n);
    // Mensaje de commit
    const commitMessage = input[1 + n];
    // Estado inicial remoto (lista de archivos)
    const remoteFiles = input.slice(2 + n);

    // Simular git add: archivos en staging
    const stagingArea = [...modifiedFiles];

    // Mostrar estado después de git add
    console.log('Archivos en staging:');
    stagingArea.forEach(f => console.log(f));

    // Simular git commit
    console.log(`Commit realizado con mensaje: "${commitMessage}"`);

    // Simular git push
    // Si el repositorio remoto está vacío, simular error upstream
    if (remoteFiles.length === 0) {
        console.log('Error: No se ha configurado upstream para la rama actual.');
        console.log('Configurando upstream y haciendo push...');
        // Simular push exitoso tras configurar upstream
        const newRemoteFiles = [...remoteFiles, ...stagingArea];
        console.log('Push exitoso. Archivos en remoto:');
        newRemoteFiles.forEach(f => console.log(f));
    } else {
        // Push exitoso
        const newRemoteFiles = [...new Set([...remoteFiles, ...stagingArea])];
        console.log('Push exitoso. Archivos en remoto:');
        newRemoteFiles.forEach(f => console.log(f));
    }
}

if (require.main === module) {
    solve();
}
