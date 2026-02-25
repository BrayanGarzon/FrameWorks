import { useState } from "react";

export default function ProductCard({name, price}){
    const [added, setAssed] = useState(false);
    return(
        <div>
            <h3>{name}</h3>
            <p>{price}</p>

            <button
                onClick={() => setAssed(!added)}
                className={`mt-4 px-2 rounded text-white ${added ? "bg-green-600" : "bg-blue-600"}`
            }
            >
                {added ? "Agregado ⏬" : "Agregado al carrito"}
            </button>
        </div>

    );
}

/*
- cada producto tiene su propia tarjeda - independiente
- este se le llama de forma local
- la tarjeta sabe si el producto se agrego o no 
- actualiza su apariencia segun su estado

*/