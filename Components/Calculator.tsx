"use client";

import CalcScreen from "@/Components/CalcScreen";
import CalcButtons from "@/Components/CalcButtons";
import { useState } from "react";
import buttonFunctions from "@/Types/buttonFunctions";

export default function Calculator () {

    const [showScientific, setShowScientific] = useState(false);

    const toggleScientific = () => setShowScientific(!showScientific);

    const [currentNum, setCurrentNum] = useState(0);

    const [exp, setExp] = useState<(string|number)[]>([]);
    const [isTypingNumber, setIsTypingNumber] = useState(false);
    const [isDecimal, setIsDecimal] = useState(false);
    const [decNum, setDecNum] = useState("");
    const [isAC, setIsAC] = useState(true);

    const [openBrackets, setOpenBrackets] = useState(0);

    const operators: Record<string, {pre: number, eval: (rnp: number[]) => void, isUnary?: boolean, isSpecialVar?: boolean, val?: number}> = {
        "+": {pre: 1, eval: (rnp) => rnp.splice(rnp.length - 2, 2, rnp[rnp.length - 2] + rnp[rnp.length - 1])},
        "-": {pre: 1, eval: (rnp) => rnp.splice(rnp.length - 2, 2, rnp[rnp.length - 2] - rnp[rnp.length - 1])},
        "×": {pre: 2, eval: (rnp) => rnp.splice(rnp.length - 2, 2, rnp[rnp.length - 2] * rnp[rnp.length - 1])},
        "÷": {pre: 2, eval: (rnp) => rnp.splice(rnp.length - 2, 2, rnp[rnp.length - 2] / rnp[rnp.length - 1])},
        "%": {pre: 3, eval: (rnp) => rnp.splice(rnp.length - 1, 1, (rnp[rnp.length - 1]) * ((typeof rnp[rnp.length - 2] === "number") ? rnp[rnp.length - 2] : 1) / 100), isUnary: true},
        "b%": {pre: 2, eval: (rnp) => rnp.splice(rnp.length - 2, 2, (rnp[rnp.length - 2]) % (rnp[rnp.length - 1]))},
        "u-": {pre: 3, eval: (rnp) => rnp.splice(rnp.length - 1, 1, -(rnp[rnp.length - 1])), isUnary: true},
        "!": {pre: 3, eval: (rnp) => rnp.splice(rnp.length - 1, 1, factorial(rnp[rnp.length - 1] as number)), isUnary: true},
        "²": {pre: 3, eval: (rnp) => rnp.splice(rnp.length - 1, 1, Math.pow(rnp[rnp.length - 1], 2)), isUnary: true},
        "³": {pre: 3, eval: (rnp) => rnp.splice(rnp.length - 1, 1, Math.pow(rnp[rnp.length - 1], 3)), isUnary: true},
        "π": {pre: 3, eval: (rnp) => rnp.splice(rnp.length - 1, (typeof rnp[rnp.length - 1] === "number" ? 2 : 1), Math.PI * (typeof rnp[rnp.length - 1] === "number" ? rnp[rnp.length - 1] : 1)), isUnary: true, isSpecialVar: true, val: Math.PI},
        "e": {pre: 3, eval: (rnp) => rnp.splice(rnp.length - 1, (typeof rnp[rnp.length - 1] === "number" ? 2 : 1), Math.E * (typeof rnp[rnp.length - 1] === "number" ? rnp[rnp.length - 1] : 1)), isUnary: true, isSpecialVar: true, val: Math.E},
        "(": {pre: -100, eval: () => {}, isUnary: true},
        ")": {pre: 100, eval: () => {}, isUnary: true},
        "sin": {pre: 4, eval: (rnp) => rnp.splice(rnp.length - 1, 1, Math.sin(rnp[rnp.length - 1])), isUnary: true},
        "cos": {pre: 4, eval: (rnp) => rnp.splice(rnp.length - 1, 1, Math.cos(rnp[rnp.length - 1])), isUnary: true},
        "tan": {pre: 4  , eval: (rnp) => rnp.splice(rnp.length - 1, 1, Math.tan(rnp[rnp.length - 1])), isUnary: true},
        "sinh": {pre: 4, eval: (rnp) => rnp.splice(rnp.length - 1, 1, Math.sinh(rnp[rnp.length - 1])), isUnary: true},
        "cosh": {pre: 4, eval: (rnp) => rnp.splice(rnp.length - 1, 1, Math.cosh(rnp[rnp.length - 1])), isUnary: true},
        "tanh": {pre: 4, eval: (rnp) => rnp.splice(rnp.length - 1, 1, Math.tanh(rnp[rnp.length - 1])), isUnary: true},
    };

    const handleButtons: buttonFunctions = {
        number:
            (val: 0|1|2|3|4|5|6|7|8|9) => {
                if(!isTypingNumber && exp.length > 0 && exp[exp.length - 1] === ")") {
                    setExp((prev) => [...prev, "×"]);
                    setCurrentNum(val);
                    
                }
                else if(!isDecimal) setCurrentNum((prev) => (prev == 0) ? val : prev * 10 + val);
                else setDecNum((prev) => prev + val.toString());
                setIsTypingNumber(true);
                setIsAC(false);
            },
        backspace:
            () => {
                console.log("Backspace pressed before", exp, currentNum, isTypingNumber);
                if (isTypingNumber && currentNum < 10 && !isDecimal) { setCurrentNum(0); setIsTypingNumber(false); }
                else if (isTypingNumber && !isDecimal) setCurrentNum((prev) => Math.floor(prev / 10));
                else if (isTypingNumber && isDecimal && decNum.length > 0) setDecNum((prev) => prev.slice(0, -1));
                else if (isTypingNumber && isDecimal && decNum.length == 0) setIsDecimal(false);
                else {
                    if (exp.length > 0 && typeof exp[exp.length - 1] === "number"){
                        if(exp[exp.length - 1] as number % 1 != 0) { // it is decimal
                            setIsDecimal(true);
                            setDecNum(exp[exp.length - 1].toString().split('.')[1].slice(0, -1));
                            setCurrentNum(Number(exp[exp.length - 1].toString().split('.')[0]));
                            setIsTypingNumber(true);
                        } else {
                            setCurrentNum(Math.floor(exp[exp.length - 1] as number / 10));
                            setIsDecimal(false);
                            if(exp[exp.length - 1] as number >= 10) setIsTypingNumber(true);
                            
                        }
                        console.log("Backspace on number in exp:", exp[exp.length - 1], "CurrentNum after backspace:", currentNum)
                    }
                    setExp((prev) => prev.slice(0, -1));
                }
                setIsAC(exp.length == 0 && currentNum < 10);
                console.log("Backspace pressed after", exp, currentNum, isTypingNumber);
            },
        operator:
            (val: string) => {
                if(isTypingNumber) {
                    if(val === "(") {
                        setExp((prev) => [...prev, currentNum + (isDecimal ? (Number(decNum) / Math.pow(10, decNum.length)) : 0), "×", val]);
                    } else
                        setExp((prev) => [...prev, currentNum + (isDecimal ? (Number(decNum) / Math.pow(10, decNum.length)) : 0), val]);
                }
                else if (exp.length > 0){
                    if (typeof exp[exp.length - 1] === "string" && !operators[exp[exp.length - 1]].isUnary && val !=="(") setExp((prev) => [...prev.slice(0, -1), val]);
                    else setExp((prev) => [...prev, val]);
                } else if(val === "(")
                    setExp(([val]));
                else setExp(([0, val]));
                setCurrentNum(0);
                setDecNum("");
                setIsDecimal(false);
                setIsTypingNumber(false);
                setIsAC(false);
            },
        decimal:
            () => {
                 setIsDecimal(true);
                 setIsTypingNumber(true);
                 setIsAC(false);
            },
        changeSign:
            () => {
                console.log(exp)
                setIsAC(false);
                if (isTypingNumber) {
                    if (exp.length === 1 && exp[0] === "u-") setExp((prev) => [...prev.slice(0, -1)]); // when exp only typing number   
                    else if (exp.length >= 2 && exp[exp.length - 1] === "u-") setExp((prev) => [...prev.slice(0, -1)]);
                    else if (exp[exp.length - 1] === "-") setExp((prev) => [...prev.slice(0, -1), "+"]);
                    else setExp((prev) => [...prev, "u-"]);
                }
            },
        clear:
            () => {
                if (isAC) {
                    setExp([]);
                    setCurrentNum(0);
                    setIsTypingNumber(false);
                    setIsDecimal(false);
                    setDecNum("");
                } else {
                    setCurrentNum(0);
                    setIsDecimal(false);
                    setDecNum("");
                    setIsTypingNumber(false);
                    setIsAC(true);
                }
            },
        equal:
            () => {
                calcExp();
            },
        rand:
            () => {
                if(isTypingNumber) setExp((prev) => [...prev, currentNum + (isDecimal ? (Number(decNum) / Math.pow(10, decNum.length)) : 0), "×"]);
                const random = Math.random();
                setCurrentNum(0);
                setIsTypingNumber(true);
                setIsDecimal(true);
                setDecNum(random.toString().split('.')[1]);
                setIsAC(false);
            },
        openBracket: 
            () => {
                setOpenBrackets((prev) => prev + 1);
                handleButtons.operator("(");
            },
        closeBracket:
            () => {
                setOpenBrackets((prev) => (prev > 0) ? prev - 1 : 0);
                if(openBrackets > 0) handleButtons.operator(")");
            },
        specialVar:
            (val: string) => {
                if(isTypingNumber) setExp((prev) => [...prev, currentNum + (isDecimal ? (Number(decNum) / Math.pow(10, decNum.length)) : 0), val]);
                else if (exp.length == 0) setExp([val]);
                else if (exp[exp.length - 1] === "(") setExp((prev) => [...prev, val]);
                else if (typeof exp[exp.length - 1] === "string" && !operators[exp[exp.length - 1]].isUnary) setExp((prev) => [...prev, val]);
                else setExp((prev) => [...prev, '×' ,val]);
                setCurrentNum(0);
                    setIsDecimal(false);
                    setDecNum("");
                    setIsTypingNumber(false);
            },
        trig:
            (val: "sin"|"cos"|"tan"|"sinh"|"cosh"|"tanh") => {
                if(isTypingNumber) setExp((prev) => [...prev, currentNum + (isDecimal ? (Number(decNum) / Math.pow(10, decNum.length)) : 0), "×", val, "("]);
                else if (exp.length == 0) { setExp([val, "("]); }
                else if (exp[exp.length - 1] === "(") setExp((prev) => [...prev, val, "("]);
                else if (typeof exp[exp.length - 1] === "string" && !operators[exp[exp.length - 1]].isUnary) setExp((prev) => [...prev, val, "("]);
                else setExp((prev) => [...prev, '×' ,val, "("]);
                setCurrentNum(0);
                    setIsDecimal(false);
                    setDecNum("");
                    setIsTypingNumber(false);
                setOpenBrackets((prev) => prev + 1);
            }
    };

    const calcExp = () => {
        console.log("Calculating expression...", (exp.join("") + (isTypingNumber ? currentNum : "")));
        console.log("Calculating expression:", exp);
        if(exp.length == 0) return;
        const sol = [...exp, ...(isTypingNumber ? [currentNum + (isDecimal ? (Number(decNum) / Math.pow(10, decNum.length)) : 0)] : [])];
        if(typeof sol[sol.length - 1] === "string" && !operators[sol[sol.length - 1]].isUnary) sol.pop();
        const opStack: string[] = [];
        const rnp: number[] = [];
        sol.forEach((token, index) => {
            if(operators[token]?.isSpecialVar && (index === 0 || (typeof sol[index - 1] === "string")) && (index === sol.length - 1 || (typeof sol[index + 1] === "string"))) token = operators[token].val!;
            if (typeof token === "number") {
                rnp.push(token);
            } else {

                if(token === ")"){
                    while (opStack.length > 0 && opStack[opStack.length - 1] !== "("){
                        console.log("Token:", token, "RNP:", rnp, "OpStack:", opStack);
                        operators[opStack.pop()!].eval(rnp);
                    }
                    opStack.pop(); // pop the "("
                }


                if(token === "%" && typeof sol[index + 1] === "number")
                    token = "b%";
                while (opStack.length > 0 && (operators[opStack[opStack.length - 1]].pre >= operators[token].pre) && token !== "("){
                    console.log("Eval:", token, "RNP:", rnp, "OpStack:", opStack);
                    operators[opStack.pop()!].eval(rnp);
                }
                opStack.push(token);
            }
            console.log("Token:", token, "RNP:", rnp, "OpStack:", opStack);
        });
        while (opStack.length > 0){
            console.log("RNP:", rnp, "OpStack:", opStack);
            operators[opStack.pop()!].eval(rnp);
        }
        console.log("Result:", rnp.join(" "));
        const result = Number((rnp[0]).toFixed(12));
        setExp((result < 0) ? ["u-"] : []);
        setCurrentNum(Math.floor((result < 0) ? result * -1 : result));
        setDecNum(result.toString().split('.')[1] || "");
        setIsDecimal(result % 1 != 0);
        setIsTypingNumber(true);
        setIsAC(true);
    }

    // exponent text fix and show greyed out close brackets

    const text = exp.map((x) => {
        if (x === "u-") return "-";
        return x;
    }).join("") + (isTypingNumber ? currentNum + (isDecimal ? "." + decNum : "") : "");

    return (
        <div className="h-dvh p-3 flex flex-col justify-end overflow-hidden">
            <CalcScreen isScientific={showScientific} text={text == "" ? "0" : text} toggleScientific={toggleScientific} />
            <CalcButtons isAC={isAC} handleButtons={handleButtons} showScientific={showScientific} />
        </div>
    );
}

function factorial(num: number): number { // implement gamma function for non-integer values
    if (num === 0 || num === 1) return 1;
    let result = 1;
    for (let i = 2; i <= num; i++) {
        result *= i;
    }
    return result;
}
