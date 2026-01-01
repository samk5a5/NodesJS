import { readFile, writeFile } from 'node:fs/promises';

async function updateFile(testvar) {
    try {
        const data = await readFile('Sampletext.txt', 'utf8');
        const modified = data.replace('Node', 'Node (Updated)');
        await writeFile('Sampletext.txt', modified);
        return "changed";
    } catch (e) {
        console.log("Make sure test.txt exists first!");
        return "error";
    }
}

async function main() {
    console.log("Start");
    let testvar = 'Main';
    testvar = await updateFile(testvar); 
    console.log(testvar);
    console.log("This will now only show AFTER the file is done.");
}

main();
