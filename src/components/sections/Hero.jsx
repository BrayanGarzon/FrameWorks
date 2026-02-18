
/*
    title -> Mensaje principal 
    subtitle -> Explicacion secundaria
    Componente -> No contiene lógica
    Solo estructura + datos dinamicos
*/
export default function Hero ({title, subtitle}){
    return(
        <section>
            <h1>{title}</h1>
            <p>{subtitle}</p>
        </section>
    );
}



