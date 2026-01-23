export { getInsult };

async function getInsult() {
    const response = await fetch(`https://evilinsult.com/generate_insult.php?lang=en&type=json`);
    const obj = await response.json();
    const insult = extractInsult(obj);
    console.log(insult);
}

function extractInsult(object) {
    return {
        insult: object.insult,
    }
}