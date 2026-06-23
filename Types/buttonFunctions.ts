export default interface buttonFunctions {
    number: (val: 0|1|2|3|4|5|6|7|8|9) => void;
    backspace: () => void;
    operator: (val: string) => void;
    decimal: () => void;
    changeSign: () => void;
    clear: () => void;
    equal: () => void;
    rand: () => void;
    openBracket: () => void;
    closeBracket: () => void;
    specialVar: (val: string) => void;
    trig: (val: "sin"|"cos"|"tan"|"sinh"|"cosh"|"tanh") => void;
}