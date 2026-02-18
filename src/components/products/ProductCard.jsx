export default function ProductCard({imagen, titulo, descrip, vistas}){
    return(
        <div>
            <img src={imagen} alt="" />
            <h3>{titulo}</h3>
            <p>{descrip}</p>
            <p>{vistas}</p>
        </div>




    );
}