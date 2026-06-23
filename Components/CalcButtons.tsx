"use client"

import Button from "@/Components/Button";
import buttonFunctions from "@/Types/buttonFunctions";

interface Props {
    showScientific: boolean;
    handleButtons: buttonFunctions;
    isAC: boolean;
}

export default function CalcButtons ({showScientific, handleButtons, isAC }: Props) {

    const handleButton = () => {
        console.log("button pressed");
    }

    return (
        <div className="min-h-7/12 select-none">
            {
            (showScientific) ? 
            <div className="w-full place-items-center grid grid-cols-6 gap-[1.25vh] mb-4">
                <Button display="(" type="scientific" onclick={() => handleButtons.openBracket()} isScientific={showScientific}/>
                <Button display=")" type="scientific" onclick={() => handleButtons.closeBracket()} isScientific={showScientific}/>
                {/* <Button display="mc" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="m+" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="m-" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="mr" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="2ⁿᵈ" type="scientific" onclick={handleButton} isScientific={showScientific}/> */}
                <Button display="x²" type="scientific" onclick={() => handleButtons.operator("²")} isScientific={showScientific}/>
                <Button display="x³" type="scientific" onclick={() => handleButtons.operator("³")} isScientific={showScientific}/>
                {/* <Button display="xʸ" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="eˣ" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="10ˣ" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="x²" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="x²" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="x²" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="x²" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="x²" type="scientific" onclick={handleButton} isScientific={showScientific}/>
                <Button display="x²" type="scientific" onclick={handleButton} isScientific={showScientific}/> */}
                <Button display="!" type="scientific" onclick={() => handleButtons.operator("!")} isScientific={showScientific}/>
                <Button display="sin" type="scientific" onclick={() => handleButtons.trig("sin")} isScientific={showScientific}/>
                <Button display="cos" type="scientific" onclick={() => handleButtons.trig("cos")} isScientific={showScientific}/>
                <Button display="tan" type="scientific" onclick={() => handleButtons.trig("tan")} isScientific={showScientific}/>
                <Button display="e" type="scientific" onclick={() => handleButtons.specialVar("e")} isScientific={showScientific}/>
                {/* <Button display="x²" type="scientific" onclick={handleButton} isScientific={showScientific}/> */}
                <Button display="Rand" type="scientific" onclick={() => handleButtons.rand()} isScientific={showScientific}/>
                <Button display="sinh" type="scientific" onclick={() => handleButtons.trig("sinh")} isScientific={showScientific}/>
                <Button display="cosh" type="scientific" onclick={() => handleButtons.trig("cosh")} isScientific={showScientific}/>
                <Button display="tanh" type="scientific" onclick={() => handleButtons.trig("tanh")} isScientific={showScientific}/>
                <Button display="π" type="scientific" onclick={() => handleButtons.specialVar("π")} isScientific={showScientific}/>
                {/* <Button display="x²" type="scientific" onclick={handleButton} isScientific={showScientific}/> */}
            </div>
             : <></>
            }
            <div className={`${!showScientific ? "h-full" : ""} w-full place-items-center grid grid-cols-4 gap-[1.25vh] mb-4`}>
                <Button display="⌫" type="special" onclick={() => handleButtons.backspace()} isScientific={showScientific}/>
                <Button display={isAC ? "AC" : "C"} type="special" onclick={() => handleButtons.clear()} isScientific={showScientific}/>
                <Button display="%" type="special" onclick={() => handleButtons.operator("%")} isScientific={showScientific}/>
                <Button display="÷" type="operator" onclick={() => handleButtons.operator("÷")} isScientific={showScientific}/>
                <Button display="7" type="number" onclick={() => handleButtons.number(7)} isScientific={showScientific}/>
                <Button display="8" type="number" onclick={() => handleButtons.number(8)} isScientific={showScientific}/>
                <Button display="9" type="number" onclick={() => handleButtons.number(9)} isScientific={showScientific}/>
                <Button display="×" type="operator" onclick={() => handleButtons.operator("×")} isScientific={showScientific}/>
                <Button display="4" type="number" onclick={() => handleButtons.number(4)} isScientific={showScientific}/>
                <Button display="5" type="number" onclick={() => handleButtons.number(5)} isScientific={showScientific}/>
                <Button display="6" type="number" onclick={() => handleButtons.number(6)} isScientific={showScientific}/>
                <Button display="-" type="operator" onclick={() => handleButtons.operator("-")} isScientific={showScientific}/>
                <Button display="1" type="number" onclick={() => handleButtons.number(1)} isScientific={showScientific}/>
                <Button display="2" type="number" onclick={() => handleButtons.number(2)} isScientific={showScientific}/>
                <Button display="3" type="number" onclick={() => handleButtons.number(3)} isScientific={showScientific}/>
                <Button display="+" type="operator" onclick={() => handleButtons.operator("+")} isScientific={showScientific}/>
                <Button display="±" type="number" onclick={() => handleButtons.changeSign()} isScientific={showScientific}/>
                <Button display="0" type="number" onclick={() => handleButtons.number(0)} isScientific={showScientific}/>
                <Button display="." type="number" onclick={() => handleButtons.decimal()} isScientific={showScientific}/>
                <Button display="=" type="operator" onclick={() => handleButtons.equal()} isScientific={showScientific}/>
            </div>
        </div>
    );
}