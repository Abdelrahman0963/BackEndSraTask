export function isPrefix(word, prefix) {
    return word.startsWith(prefix.slice(0, -1));
}

export function isSuffix(word, suffix) {
    return word.endsWith(suffix.slice(1));
}