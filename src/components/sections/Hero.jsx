import { useState } from "react";

export default function Hero ({title, subtitle}){
    const [counter, setCounter] = useState(0);
    return(
        <section>
            <h1>{title}</h1>
            <p>{subtitle}</p>
            <div>
                <p>Contador: {counter}</p>
                <button
                    onClick={() => setCounter(counter + 1)}
                >
                    Aumentar
                </button>
            </div>
        </section>
    );
}


