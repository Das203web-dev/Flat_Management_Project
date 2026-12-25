export const splitText = (text) => {
    return text.split('').map((char, index) => (
        <span className="char" key={index}>{char}</span>
    ));
}