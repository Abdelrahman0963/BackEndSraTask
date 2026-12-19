export function findNemo(sentence) {
    const index = sentence.split(" ").indexOf("Nemo");

    return index !== -1
        ? `I found Nemo at ${index + 1}!`
        : "I can't find Nemo :(";
}